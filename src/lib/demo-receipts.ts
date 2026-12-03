import { z } from 'zod';

function validDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export const receiptSchema = z.object({
  id: z.string().min(1).max(80),
  item: z.string().trim().min(1, 'Enter an item name.').max(100),
  merchant: z.string().trim().min(1, 'Enter a merchant name.').max(80),
  amount: z.number().positive('Enter an amount greater than zero.').max(1_000_000),
  purchase: z.string().refine(validDate, 'Enter a valid purchase date.'),
  warranty: z.string().refine((value) => !value || validDate(value), 'Enter a valid warranty date.'),
}).refine(({ purchase, warranty }) => !warranty || warranty >= purchase, {
  message: 'Warranty end date must be on or after the purchase date.',
  path: ['warranty'],
});

export const receiptListSchema = z.array(receiptSchema).max(250);
export type DemoReceipt = z.infer<typeof receiptSchema>;

export function dateFromToday(days = 0) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map((part) => String(part).padStart(2, '0')).join('-');
}

export function warrantyStatus(end: string, today: string) {
  if (!end) return 'No warranty';
  return end < today ? 'Expired' : 'Active';
}

function csvCell(value: string | number) {
  const text = String(value);
  const escaped = /^[\s]*[=+@-]/.test(text) || /^[\t\r\n]/.test(text) ? `'${text}` : text;
  return `"${escaped.replaceAll('"', '""')}"`;
}

export function toReceiptCsv(receipts: DemoReceipt[]) {
  const rows = receipts.map(({ item, merchant, amount, purchase, warranty }) =>
    [item, merchant, amount.toFixed(2), purchase, warranty].map(csvCell).join(','));
  return ['Item,Merchant,Amount USD,Purchase date,Warranty end', ...rows].join('\r\n') + '\r\n';
}
