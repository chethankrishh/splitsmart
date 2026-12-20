import React, { createContext, useContext, ReactNode } from 'react';
import type { Category, BudgetExpense } from '../types/budget';
import { usePersistedReducer } from '../hooks/usePersistedReducer';

const STORAGE_KEY = '@splitsmart_budget_data';

interface BudgetState {
  categories: Category[];
  expenses: BudgetExpense[];
}

type Action =
  | { type: 'ADD_CATEGORY'; payload: Category }
  | { type: 'UPDATE_CATEGORY'; payload: Category }
  | { type: 'DELETE_CATEGORY'; payload: string }
  | { type: 'ADD_EXPENSE'; payload: BudgetExpense }
  | { type: 'DELETE_EXPENSE'; payload: string };

type ReducerAction = Action | { type: '__HYDRATE__'; payload: BudgetState };

const initialState: BudgetState = { categories: [], expenses: [] };

function parseBudgetState(raw: unknown): BudgetState | null {
  if (!raw || typeof raw !== 'object') return null;
  const data = raw as Partial<BudgetState>;
  return {
    categories: Array.isArray(data.categories) ? data.categories : [],
    expenses: Array.isArray(data.expenses) ? data.expenses : [],
  };
}

function budgetReducer(state: BudgetState, action: ReducerAction): BudgetState {
  switch (action.type) {
    case '__HYDRATE__':
      return action.payload;
    case 'ADD_CATEGORY':
      return { ...state, categories: [...state.categories, action.payload] };
    case 'UPDATE_CATEGORY':
      return {
        ...state,
        categories: state.categories.map((c) =>
          c.id === action.payload.id ? action.payload : c,
        ),
      };
    case 'DELETE_CATEGORY':
      return {
        ...state,
        categories: state.categories.filter((c) => c.id !== action.payload),
        expenses: state.expenses.filter((e) => e.categoryId !== action.payload),
      };
    case 'ADD_EXPENSE':
      return { ...state, expenses: [...state.expenses, action.payload] };
    case 'DELETE_EXPENSE':
      return { ...state, expenses: state.expenses.filter((e) => e.id !== action.payload) };
    default:
      return state;
  }
}

interface BudgetContextValue extends BudgetState {
  dispatch: React.Dispatch<Action>;
  isHydrated: boolean;
}

const BudgetContext = createContext<BudgetContextValue | undefined>(undefined);

export function BudgetProvider({ children }: { children: ReactNode }) {
  const [state, dispatch, isHydrated] = usePersistedReducer<BudgetState, Action>(
    STORAGE_KEY,
    budgetReducer,
    initialState,
    parseBudgetState,
  );
  return (
    <BudgetContext.Provider value={{ ...state, dispatch, isHydrated }}>
      {children}
    </BudgetContext.Provider>
  );
}

export function useBudget() {
  const ctx = useContext(BudgetContext);
  if (!ctx) throw new Error('useBudget must be used within BudgetProvider');
  return ctx;
}
