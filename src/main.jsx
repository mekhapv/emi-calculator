import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { calculateLoan, validateLoan } from './loan.js';
import './styles.css';

const defaults = { amount: '500000', rate: '8.5', tenure: '5', unit: 'years' };
const currency = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 });
const money = value => currency.format(value);

function App() {
  const [values, setValues] = useState(defaults);
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(() => calculateLoan(defaults));
  const [dirty, setDirty] = useState(false);
  function update(key, value) {
    setValues(previous => ({ ...previous, [key]: value }));
    setErrors(previous => ({ ...previous, [key]: undefined }));
    setDirty(true);
  }
  function submit(event) {
    event.preventDefault();
    const nextErrors = validateLoan(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      document.getElementById(Object.keys(nextErrors)[0])?.focus();
      return;
    }
    setResult(calculateLoan(values));
    setDirty(false);
  }
  function reset() {
    setValues(defaults);
    setErrors({});
    setResult(calculateLoan(defaults));
    setDirty(false);
  }
  const principalPercent = result.principal / result.total * 100;
  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="brand" href="./" aria-label="Loanwise home"><span className="brand-icon" aria-hidden="true">▥</span>loanwise<span className="brand-period">.</span></a>
        <span className="header-note">A little clarity. A better plan.</span>
      </header>
      <main>
        <section className="intro">
          <div className="eyebrow"><span aria-hidden="true" />YOUR NEXT CHAPTER, CALCULATED</div>
          <h1>Big plans.<br /><span>Clear numbers.</span></h1>
          <p>Know your monthly commitment before you commit.<br className="desktop-break" /> Explore your loan, one number at a time.</p>
        </section>
        <section className="calculator" aria-label="Loan EMI calculator">
          <form className="loan-form" onSubmit={submit} noValidate>
            <div className="panel-heading"><div><span className="small-label">LET’S WORK IT OUT</span><h2>Your loan details</h2></div><span className="step-mark" aria-hidden="true">01 / 02</span></div>
            <div className="field">
              <label htmlFor="amount">Loan amount</label>
              <div className={`input-wrap ${errors.amount ? 'invalid' : ''}`}><span aria-hidden="true">₹</span><input id="amount" type="number" min="0.01" max="1000000000" step="0.01" value={values.amount} onChange={e => update('amount', e.target.value)} aria-invalid={!!errors.amount} aria-describedby="amount-help" /></div>
              <p className={errors.amount ? 'error' : 'field-help'} id="amount-help">{errors.amount || 'The amount you’re planning to borrow'}</p>
            </div>
            <div className="field">
              <label htmlFor="rate">Annual interest rate</label>
              <div className={`input-wrap ${errors.rate ? 'invalid' : ''}`}><input id="rate" type="number" min="0" max="100" step="any" value={values.rate} onChange={e => update('rate', e.target.value)} aria-invalid={!!errors.rate} aria-describedby="rate-help" /><span aria-hidden="true">% p.a.</span></div>
              <p className={errors.rate ? 'error' : 'field-help'} id="rate-help">{errors.rate || 'Your lender’s yearly interest rate'}</p>
            </div>
            <div className="field">
              <div className="label-row"><label htmlFor="tenure">Loan tenure</label><div className="unit-toggle" role="group" aria-label="Tenure unit">{['years', 'months'].map(unit => <button type="button" key={unit} aria-pressed={values.unit === unit} className={values.unit === unit ? 'active' : ''} onClick={() => {
                if (unit === values.unit) return;
                setValues(previous => ({ ...previous, unit, tenure: previous.tenure.trim() === '' ? '' : String(Number((Number(previous.tenure) * (unit === 'months' ? 12 : 1 / 12)).toFixed(10))) }));
                setErrors(previous => ({ ...previous, tenure: undefined }));
                setDirty(true);
              }}>{unit === 'years' ? 'Years' : 'Months'}</button>)}</div></div>
              <div className={`input-wrap ${errors.tenure ? 'invalid' : ''}`}><input id="tenure" type="number" min={values.unit === 'years' ? 1 / 12 : 1} max={values.unit === 'years' ? 50 : 600} step="any" value={values.tenure} onChange={e => update('tenure', e.target.value)} aria-invalid={!!errors.tenure} aria-describedby="tenure-help" /><span>{values.unit}</span></div>
              <p className={errors.tenure ? 'error' : 'field-help'} id="tenure-help">{errors.tenure || 'How long you’ll take to repay'}</p>
            </div>
            <button className="calculate" type="submit">Calculate EMI <span aria-hidden="true">＋</span></button>
            <button className="reset" type="button" onClick={reset}>Reset to example</button>
          </form>
          <div className="result-panel" aria-live="polite" aria-atomic="true">
            <span className="small-label">YOUR REPAYMENT SNAPSHOT</span>
            <h2>Monthly EMI</h2>
            <div className="emi">{money(result.emi)}</div>
            <p className="emi-caption">every month for {result.months} months</p>
            <div className="chart-container"><div className="donut" role="img" aria-label={`Principal ${principalPercent.toFixed(1)} percent; interest ${(100 - principalPercent).toFixed(1)} percent`} style={{ '--principal': `${principalPercent}%` }}><div><span>TOTAL REPAYMENT</span><strong>{money(result.total)}</strong></div></div></div>
            <div className="breakdown"><div><span><i className="legend principal" />Principal amount</span><strong>{money(result.principal)}</strong></div><div><span><i className="legend interest" />Total interest</span><strong>{money(result.interest)}</strong></div><div className="total-row"><span>Total repayment</span><strong>{money(result.total)}</strong></div></div>
            <p className={`result-note ${dirty ? 'pending' : ''}`}>{dirty ? 'Details changed. Calculate EMI to update your results.' : 'A clearer picture of what’s ahead.'}</p>
          </div>
        </section>
        <section className="explanation"><div className="info-icon" aria-hidden="true">i</div><div><h2>A small note on the numbers</h2><p>This estimate uses a fixed interest rate on a reducing balance. Actual payments may vary with lender fees, rounding, or rate changes.</p></div></section>
      </main>
      <footer><span>Made for your next move.</span><span>Simple math. Smarter planning.</span></footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
