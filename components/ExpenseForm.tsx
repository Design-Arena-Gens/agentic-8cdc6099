"use client";
import { useMemo, useState } from "react";
import { DEFAULT_CATEGORIES, type Expense } from "../lib/types";

export default function ExpenseForm({ onAdd }: { onAdd: (e: Expense) => void }) {
  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);
  const [date, setDate] = useState(today);
  const [category, setCategory] = useState(DEFAULT_CATEGORIES[0]);
  const [amount, setAmount] = useState(0);
  const [note, setNote] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!amount || amount <= 0) return;
    const exp: Expense = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      date: new Date(date).toISOString(),
      category,
      amount: Number(amount),
      note: note.trim() || undefined
    };
    onAdd(exp);
    setAmount(0);
    setNote("");
    setCategory(DEFAULT_CATEGORIES[0]);
    setDate(today);
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <div className="row">
        <div className="col">
          <label className="label">Date</label>
          <input className="input" type="date" value={date} onChange={(e)=>setDate(e.target.value)} required />
        </div>
        <div className="col">
          <label className="label">Category</label>
          <select value={category} onChange={(e)=>setCategory(e.target.value)}>
            {DEFAULT_CATEGORIES.map((c)=> (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="col">
          <label className="label">Amount</label>
          <input className="input" type="number" min={0} step="0.01" value={amount} onChange={(e)=>setAmount(Number(e.target.value))} required />
        </div>
        <div className="col">
          <label className="label">Note</label>
          <input className="input" type="text" placeholder="Optional" value={note} onChange={(e)=>setNote(e.target.value)} />
        </div>
        <div className="col" style={{alignSelf:'end'}}>
          <button type="submit">Add</button>
        </div>
      </div>
    </form>
  );
}
