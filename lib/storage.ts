import { Expense } from "./types";

const STORAGE_KEY = "expenses.v1";

export function loadExpenses(): Expense[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Expense[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveExpenses(expenses: Expense[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
}

export function upsertExpense(expenses: Expense[], exp: Expense): Expense[] {
  const idx = expenses.findIndex((e) => e.id === exp.id);
  if (idx === -1) return [exp, ...expenses];
  const copy = expenses.slice();
  copy[idx] = exp;
  return copy;
}

export function deleteExpense(expenses: Expense[], id: string): Expense[] {
  return expenses.filter((e) => e.id !== id);
}
