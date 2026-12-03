import assert from 'node:assert/strict';
import test from 'node:test';
import { receiptSchema, toReceiptCsv, warrantyStatus } from '../src/lib/demo-receipts.ts';

const receipt = { id: 'sample', item: 'Kettle', merchant: 'Example', amount: 30, purchase: '2026-11-01', warranty: '2027-11-01' };

test('rejects invalid dates and warranty dates before purchase', () => {
  assert.equal(receiptSchema.safeParse(receipt).success, true);
  assert.equal(receiptSchema.safeParse({ ...receipt, purchase: '2026-02-31' }).success, false);
  assert.equal(receiptSchema.safeParse({ ...receipt, warranty: '2026-10-31' }).success, false);
  assert.equal(receiptSchema.safeParse({ ...receipt, merchant: '  ' }).success, false);
});

test('keeps the warranty valid on its expiry date', () => {
  assert.equal(warrantyStatus(receipt.warranty, receipt.warranty), 'Active');
  assert.equal(warrantyStatus(receipt.warranty, '2027-11-02'), 'Expired');
  assert.equal(warrantyStatus('', '2027-11-02'), 'No warranty');
});

test('neutralizes spreadsheet formulas and quotes embedded punctuation', () => {
  const csv = toReceiptCsv([{ ...receipt, item: '=1+1', merchant: '"South", Inc.' }]);
  assert.match(csv, /"'=1\+1","""South"", Inc\.","30\.00"/u);
});
