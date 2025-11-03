"use client";
import { Expense } from "../lib/types";

function formatCurrency(n: number) {
  return n.toLocaleString(undefined, { style: "currency", currency: "USD" });
}

export default function ExpenseList({
  expenses,
  onDelete
}: {
  expenses: Expense[];
  onDelete: (id: string) => void;
}) {
  if (expenses.length === 0) {
    return <div className="card small">No expenses yet.</div>;
  }

  return (
    <div className="card">
      <div className="tr header" style={{marginBottom:8}}>
        <div>Date</div>
        <div>Note</div>
        <div>Category</div>
        <div>Amount</div>
        <div></div>
      </div>
      <div className="table">
        {expenses.map((e) => {
          const date = new Date(e.date);
          return (
            <div key={e.id} className="tr">
              <div className="small">{date.toLocaleDateString()}</div>
              <div>{e.note || <span className="small">?</span>}</div>
              <div><span className="badge">{e.category}</span></div>
              <div className="total">{formatCurrency(e.amount)}</div>
              <div>
                <button className="danger" onClick={() => onDelete(e.id)} title="Delete">?</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
