"use client";

import { useState } from "react";
import { inrFull } from "@/lib/format";

interface Result { emi: number; totalPayment: number; totalInterest: number }

export default function EmiCalculator({ price }: { price: number }) {
  const [principal, setPrincipal] = useState(Math.round(price * 0.8));
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(20);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");

  async function calculate(e: React.FormEvent) {
    e.preventDefault();
    const r = await fetch("/api/emi", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ principal, annualRatePct: rate, years }),
    });
    const json = await r.json();
    if (!r.ok) { setError(json.error); setResult(null); return; }
    setError(""); setResult(json);
  }

  return (
    <form className="form" onSubmit={calculate}>
      <h3>Home-loan EMI</h3>
      <div className="row">
        <div><label>Loan amount (₹)</label><input type="number" value={principal} onChange={(e) => setPrincipal(Number(e.target.value))} /></div>
        <div><label>Interest % p.a.</label><input type="number" step="0.05" value={rate} onChange={(e) => setRate(Number(e.target.value))} /></div>
        <div><label>Tenure (years)</label><input type="number" value={years} onChange={(e) => setYears(Number(e.target.value))} /></div>
      </div>
      <button type="submit">Calculate EMI</button>
      {error && <p className="error">{error}</p>}
      {result && (
        <div className="result">
          <div className="price">{inrFull(result.emi)} / month</div>
          <div className="muted">Principal {inrFull(principal)}, interest {inrFull(result.totalInterest)}</div>
          <div className="split" aria-hidden="true"><span style={{ width: `${(principal / result.totalPayment) * 100}%` }} /></div>
        </div>
      )}
      <span className="muted">The loan amount starts at 80% of the price, a typical loan-to-value ratio.</span>
    </form>
  );
}
