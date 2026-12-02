export function validateLoan({ amount, rate, tenure, unit }) {
  const errors = {};
  if (String(amount).trim() === '' || !Number.isFinite(Number(amount)) || Number(amount) <= 0 || Number(amount) > 1000000000) {
    errors.amount = 'Enter a loan amount between ₹0.01 and ₹100 crore.';
  }
  if (String(rate).trim() === '' || !Number.isFinite(Number(rate)) || Number(rate) < 0 || Number(rate) > 100) {
    errors.rate = 'Enter an annual interest rate from 0% to 100%.';
  }
  const months = Number(tenure) * (unit === 'years' ? 12 : 1);
  if (String(tenure).trim() === '' || !Number.isFinite(months) || months < 1 || months > 600 || Math.abs(months - Math.round(months)) > 1e-8) {
    errors.tenure = 'Enter a tenure of 1–600 whole months (up to 50 years).';
  }
  return errors;
}

export function calculateLoan(values) {
  const errors = validateLoan(values);
  if (Object.keys(errors).length) throw new RangeError(Object.values(errors).join(' '));
  const principal = Number(values.amount);
  const months = Math.round(Number(values.tenure) * (values.unit === 'years' ? 12 : 1));
  const monthlyRate = Number(values.rate) / 1200;
  // log1p/expm1 keep very small, non-zero interest rates numerically stable.
  const emi = monthlyRate === 0 ? principal / months : principal * monthlyRate / -Math.expm1(-months * Math.log1p(monthlyRate));
  const total = emi * months;
  return { principal, months, emi, total, interest: Math.max(0, total - principal) };
}
