import React, { useReducer, useEffect, useState, useRef } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Wraps `useReducer` with automatic AsyncStorage hydration and persistence.
 * Skips writing back to storage until initial hydration completes so
 * existing saved data is never overwritten with `initialState`.
 */
export function usePersistedReducer<S, A extends { type: string }>(
  storageKey: string,
  reducer: (state: S, action: A | { type: '__HYDRATE__'; payload: S }) => S,
  initialState: S,
  parseStored?: (raw: unknown) => S | null,
): [S, React.Dispatch<A>, boolean] {
  const [state, rawDispatch] = useReducer(reducer, initialState);
  const [isHydrated, setIsHydrated] = useState(false);
  const skipNextSave = useRef(true);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const raw = await AsyncStorage.getItem(storageKey);
        if (!cancelled && raw) {
          const parsed: unknown = JSON.parse(raw);
          const validated = parseStored ? parseStored(parsed) : (parsed as S);
          if (validated) {
            skipNextSave.current = true;
            rawDispatch({ type: '__HYDRATE__', payload: validated });
          }
        }
      } catch {
        // Ignore corrupt or unreadable storage and fall back to initialState
      } finally {
        if (!cancelled) {
          setIsHydrated(true);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [storageKey]);

  useEffect(() => {
    if (!isHydrated) return;
    if (skipNextSave.current) {
      skipNextSave.current = false;
      return;
    }
    AsyncStorage.setItem(storageKey, JSON.stringify(state)).catch(() => {
      // Ignore storage write errors
    });
  }, [storageKey, state, isHydrated]);

  const dispatch = rawDispatch as React.Dispatch<A>;
  return [state, dispatch, isHydrated];
}
