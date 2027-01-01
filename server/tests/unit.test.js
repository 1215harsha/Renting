const test = require('node:test');
const assert = require('node:assert/strict');
const validateProperty = require('../validation');

const sample = { name: 'Demo PG', type: 'PG', city: 'Bengaluru', area: 'BTM', rent: 8000, food: 1500, utilities: 500, deposit: 5000, status: 'Shortlisted', notes: '' };

test('valid listing passes validation', () => assert.equal(validateProperty(sample), ''));
test('rejects a blank property name', () => assert.match(validateProperty({ ...sample, name: ' ' }), /name/));
test('rejects negative rent', () => assert.match(validateProperty({ ...sample, rent: -100 }), /rent/));
test('rejects a string instead of a cost number', () => assert.match(validateProperty({ ...sample, food: '100' }), /food/));
test('rejects an unknown status', () => assert.match(validateProperty({ ...sample, status: 'Other' }), /status/));
test('calculates monthly and first month totals separately', async () => {
  const { monthlyTotal, firstMonthTotal } = await import('../../client/src/budget.mjs');
  assert.equal(monthlyTotal(sample), 10000);
  assert.equal(firstMonthTotal(sample), 15000);
});
test('filters by location, budget and status', async () => {
  const { filterProperties } = await import('../../client/src/budget.mjs');
  const other = { ...sample, city: 'Hyderabad', area: 'Madhapur', rent: 12000, status: 'Considering' };
  assert.deepEqual(filterProperties([sample, other], 'bengaluru', '10000', 'Shortlisted'), [sample]);
  assert.deepEqual(filterProperties([sample, other], '', '9999', 'All'), []);
});
