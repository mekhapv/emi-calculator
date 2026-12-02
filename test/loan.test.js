import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateLoan, validateLoan } from '../src/loan.js';

test('standard reducing-balance EMI matches a known example', () => {
  const result = calculateLoan({ amount: 500000, rate: 8.5, tenure: 5, unit: 'years' });
  assert.ok(Math.abs(result.emi - 10258.26567) < 0.00001);
  assert.ok(Math.abs(result.interest - 115495.9402) < 0.01);
  assert.equal(result.months, 60);
});
test('zero interest divides principal equally without interest', () => {
  const result = calculateLoan({ amount: 120000, rate: 0, tenure: 12, unit: 'months' });
  assert.equal(result.emi, 10000);
  assert.equal(result.interest, 0);
});
test('months and years give identical results', () => {
  assert.deepEqual(calculateLoan({ amount: 100000, rate: 12, tenure: 2, unit: 'years' }), calculateLoan({ amount: 100000, rate: 12, tenure: 24, unit: 'months' }));
});
test('invalid and empty inputs are rejected', () => {
  const valid = { amount: 100000, rate: 8, tenure: 12, unit: 'months' };
  for (const [key, entries] of Object.entries({ amount: ['', -1, 0, Infinity, 1000000001], rate: ['', -1, 101, NaN], tenure: ['', 0, 601, 1.5] })) {
    for (const value of entries) assert.ok(validateLoan({ ...valid, [key]: value })[key], `${key}: ${value}`);
  }
  assert.throws(() => calculateLoan({ ...valid, amount: '' }), RangeError);
});
test('tiny rates and maximum supported inputs remain finite', () => {
  for (const rate of [1e-12, 100]) {
    const result = calculateLoan({ amount: 1000000000, rate, tenure: 50, unit: 'years' });
    assert.ok(Number.isFinite(result.emi));
    assert.ok(result.interest >= 0);
  }
});
