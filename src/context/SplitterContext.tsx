import React, { createContext, useContext, ReactNode } from 'react';
import type { Group, Expense } from '../types/splitter';
import { usePersistedReducer } from '../hooks/usePersistedReducer';

const STORAGE_KEY = '@splitsmart_splitter_data';

interface SplitterState {
  groups: Group[];
  expenses: Expense[];
}

type Action =
  | { type: 'ADD_GROUP'; payload: Group }
  | { type: 'DELETE_GROUP'; payload: string }
  | { type: 'ADD_EXPENSE'; payload: Expense }
  | { type: 'DELETE_EXPENSE'; payload: string };

type ReducerAction = Action | { type: '__HYDRATE__'; payload: SplitterState };

const initialState: SplitterState = { groups: [], expenses: [] };

function parseSplitterState(raw: unknown): SplitterState | null {
  if (!raw || typeof raw !== 'object') return null;
  const data = raw as Partial<SplitterState>;
  return {
    groups: Array.isArray(data.groups) ? data.groups : [],
    expenses: Array.isArray(data.expenses) ? data.expenses : [],
  };
}

function splitterReducer(state: SplitterState, action: ReducerAction): SplitterState {
  switch (action.type) {
    case '__HYDRATE__':
      return action.payload;
    case 'ADD_GROUP':
      return { ...state, groups: [...state.groups, action.payload] };
    case 'DELETE_GROUP':
      return {
        ...state,
        groups: state.groups.filter((g) => g.id !== action.payload),
        expenses: state.expenses.filter((e) => e.groupId !== action.payload),
      };
    case 'ADD_EXPENSE':
      return { ...state, expenses: [...state.expenses, action.payload] };
    case 'DELETE_EXPENSE':
      return { ...state, expenses: state.expenses.filter((e) => e.id !== action.payload) };
    default:
      return state;
  }
}

interface SplitterContextValue extends SplitterState {
  dispatch: React.Dispatch<Action>;
  isHydrated: boolean;
}

const SplitterContext = createContext<SplitterContextValue | undefined>(undefined);

export function SplitterProvider({ children }: { children: ReactNode }) {
  const [state, dispatch, isHydrated] = usePersistedReducer<SplitterState, Action>(
    STORAGE_KEY,
    splitterReducer,
    initialState,
    parseSplitterState,
  );
  return (
    <SplitterContext.Provider value={{ ...state, dispatch, isHydrated }}>
      {children}
    </SplitterContext.Provider>
  );
}

export function useSplitter() {
  const ctx = useContext(SplitterContext);
  if (!ctx) throw new Error('useSplitter must be used within SplitterProvider');
  return ctx;
}
