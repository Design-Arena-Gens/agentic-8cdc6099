"use client";
import { Expense } from "../lib/types";

function byMonthKey(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

function formatCurrency(n: number) {
  return n.toLocaleString(undefined, { style: "currency", currency: "USD" });
}

export default function Summary({ expenses }: { expenses: Expense[] }) {
  const total = expenses.reduce((s, e) => s + e.amount, 0);

  const perCategory = expenses.reduce<Record<string, number>>((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount;
    return acc;
  }, {});

  const perMonth = expenses.reduce<Record<string, number>>((acc, e) => {
    const k = byMonthKey(new Date(e.date));
    acc[k] = (acc[k] || 0) + e.amount;
    return acc;
  }, {});

  const monthKeys = Object.keys(perMonth).sort();
  const maxVal = Math.max(1, ...Object.values(perMonth));

  return (
    <div className="kpis">
      <div className="card kpi">
        <div className="small">Total Spent</div>
        <div className="total">{formatCurrency(total)}</div>
      </div>
      <div className="card kpi">
        <div className="small" style={{marginBottom:8}}>By Category</div>
        <div className="small">
          {Object.entries(perCategory).sort((a,b)=>b[1]-a[1]).map(([c, v]) => (
            <div key={c} style={{display:'flex',justifyContent:'space-between',marginBottom:4}}>
              <span className="badge">{c}</span>
              <span>{formatCurrency(v)}</span>
            </div>
          ))}
          {Object.keys(perCategory).length === 0 && <span>?</span>}
        </div>
      </div>
      <div className="card kpi" style={{flex: '2 1 300px'}}>
        <div className="small" style={{marginBottom:8}}>Monthly</div>
        <div className="chart">
          {monthKeys.map((k) => (
            <div key={k} style={{flex:1,textAlign:'center'}}>
              <div className="bar" style={{height: `${(perMonth[k] / maxVal) * 100}%`}} />
              <div className="small" style={{marginTop:4}}>{k}</div>
            </div>
          ))}
          {monthKeys.length === 0 && <div className="small">No data</div>}
        </div>
      </div>
    </div>
  );
}
