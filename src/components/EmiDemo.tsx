import { useState } from 'react';

export function emi(principal: number, annualRate: number, months: number) {
  const r = annualRate / 12 / 100;
  if (r === 0) return principal / months;
  const f = Math.pow(1 + r, months);
  return (principal * r * f) / (f - 1);
}

const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');

export default function EmiDemo() {
  const [amount, setAmount] = useState(500000);
  const [rate, setRate] = useState(10.5);
  const [months, setMonths] = useState(36);
  const monthly = emi(amount, rate, months);

  const slider = (id: string, label: string, value: number, set: (n: number) => void, min: number, max: number, step: number, shown: string) => (
    <label htmlFor={id} className="slider">
      <span>
        {label} <b>{shown}</b>
      </span>
      <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(Number(e.target.value))} />
    </label>
  );

  return (
    <div className="demo">
      <h4>Try it: EMI calculator</h4>
      {slider('amount', 'Loan', amount, setAmount, 50000, 2000000, 10000, inr(amount))}
      {slider('rate', 'Yearly rate', rate, setRate, 6, 20, 0.25, `${rate}%`)}
      {slider('months', 'Tenure', months, setMonths, 6, 84, 6, `${months} months`)}
      <p className="result" aria-live="polite">
        {inr(monthly)} <span>per month</span>
      </p>
      <small>Total repayment {inr(monthly * months)}. A sample built for this page.</small>
    </div>
  );
}
