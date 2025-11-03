export type Expense = {
  id: string;
  date: string; // ISO date string
  category: string;
  amount: number;
  note?: string;
};

export const DEFAULT_CATEGORIES = [
  "Groceries",
  "Dining",
  "Transport",
  "Housing",
  "Utilities",
  "Health",
  "Entertainment",
  "Shopping",
  "Travel",
  "Other"
];
