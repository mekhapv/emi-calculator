# Loanwise — Loan EMI Calculator

A small, responsive React component for calculating a loan's monthly EMI, total interest, and total repayment. Built with React and Vite, with no backend or account required.

## Run locally

Requires Node.js 22.12+ (or a compatible newer release) and npm.

```sh
npm install
npm run dev
```

Open the local URL printed in the terminal. In Windows PowerShell, use `npm.cmd` if script execution policy blocks `npm`.

```sh
npm test          # Calculation and validation tests
npm run build    # Production files in dist/
npm run preview  # Preview the production build
```

## Features

- Loan amount in Indian rupees, annual interest rate, and tenure in years or months.
- Calculate button, example reset, inline validation, and keyboard-accessible controls.
- Monthly EMI, total interest, total repayment, and principal/interest chart.
- Handles 0% interest and very small interest rates.
- Responsive layout and announced result updates for assistive technology.
- Shows a reminder to recalculate when inputs change, so previous results are not mistaken for updated values.

## Calculation

For principal P, monthly interest r = annual percentage / 1200, and n monthly installments:

EMI = P × r / (1 − (1 + r)^−n)

For a 0% interest rate, EMI = P / n. Total repayment = EMI × n; total interest = total repayment − P. Calculations retain full precision; displayed currency is rounded to two decimal places. The implementation uses log1p/expm1 for stability with very small rates.

The default example of ₹5,00,000 at 8.5% for 5 years gives a monthly EMI of ₹10,258.27 and total interest of ₹1,15,495.94.

Validation accepts a principal from ₹0.01 to ₹100 crore, annual rates from 0% to 100%, and a tenure equivalent to 1–600 whole months. This is a fixed-rate, reducing-balance estimate and excludes fees, taxes, and lender-specific rounding or rate changes.

## Project structure

- `src/main.jsx`: React calculator and form interactions.
- `src/loan.js`: Pure calculation and validation functions.
- `src/styles.css`: Responsive styles.
- `test/loan.test.js`: Numerical and boundary checks.

Google Fonts is used for typography; system fonts are used if it is unavailable. No loan details are sent to a server or stored.

## Submission

Upload the source to a GitHub repository and share its URL. Keep `node_modules/` and `dist/` excluded; include `package-lock.json` for reproducible installs. A public repository can be imported into CodeSandbox, or `dist/` can be deployed to static hosting. Review the code and be ready to explain the EMI formula, validation, and zero-interest case.
