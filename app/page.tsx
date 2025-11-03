"use client";
import { useEffect, useMemo, useState } from "react";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import Summary from "../components/Summary";
import { loadExpenses, saveExpenses, deleteExpense } from "../lib/storage";
import type { Expense } from "../lib/types";

function monthKey(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

const unique = <T,>(arr: T[]) => Array.from(new Set(arr));

export default function Page() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [selectedMonth, setSelectedMonth] = useState<string>(monthKey(new Date()));
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  useEffect(() => {
    setExpenses(loadExpenses());
  }, []);

  useEffect(() => {
    saveExpenses(expenses);
  }, [expenses]);

  const months = useMemo(() => {
    const keys = expenses.map((e) => monthKey(new Date(e.date)));
    const list = unique([monthKey(new Date()), ...keys]).sort();
    return list;
  }, [expenses]);

  const categories = useMemo(() => {
    const cats = unique(expenses.map((e) => e.category));
    return ["All", ...cats];
  }, [expenses]);

  const filtered = useMemo(() => {
    return expenses
      .filter((e) => monthKey(new Date(e.date)) === selectedMonth)
      .filter((e) => (selectedCategory === "All" ? true : e.category === selectedCategory))
      .sort((a, b) => +new Date(b.date) - +new Date(a.date));
  }, [expenses, selectedMonth, selectedCategory]);

  function handleAdd(exp: Expense) {
    setExpenses((prev) => [exp, ...prev]);
  }

  function handleDelete(id: string) {
    setExpenses((prev) => deleteExpense(prev, id));
  }

  const monthTotal = filtered.reduce((s, e) => s + e.amount, 0);

  return (
    <main style={{marginTop: 16}}>
      <ExpenseForm onAdd={handleAdd} />

      <div className="row" style={{margin: '12px 0'}}>
        <div className="card col">
          <div className="label">Month</div>
          <select value={selectedMonth} onChange={(e)=>setSelectedMonth(e.target.value)}>
            {months.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>
        <div className="card col">
          <div className="label">Category</div>
          <select value={selectedCategory} onChange={(e)=>setSelectedCategory(e.target.value)}>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="card col">
          <div className="label">This Month</div>
          <div className="total">{monthTotal.toLocaleString(undefined, { style: "currency", currency: "USD" })}</div>
        </div>
      </div>

      <Summary expenses={filtered} />

      <div style={{marginTop:12}}>
        <ExpenseList expenses={filtered} onDelete={handleDelete} />
      </div>
    </main>
  );
}
