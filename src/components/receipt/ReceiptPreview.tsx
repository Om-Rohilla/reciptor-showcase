'use client';

import { Receipt } from '@/types/receipt';
import { format } from 'date-fns';
import { formatCurrency } from '@/lib/utils';

interface ReceiptPreviewProps {
  receipt: Receipt;
}

export function ReceiptPreview({ receipt }: ReceiptPreviewProps) {
  // Calculate totals
  const subtotal = receipt.items.reduce((sum, item) => sum + item.price, 0);
  const gstTotal = receipt.items.reduce((sum, item) => sum + (item.price * item.gst) / 100, 0);
  const total = subtotal + gstTotal;

  return (
    <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
      {/* Receipt Header */}
      <div className="bg-gradient-to-r from-[#FF3B30] to-[#FF6B5B] p-6 text-white">
        <div className="text-center">
          <h3 className="font-vt323 text-2xl font-bold">Reciptor</h3>
          <p className="mt-1 text-sm text-white/80">Digital Receipt</p>
        </div>
      </div>

      {/* Receipt Content */}
      <div className="space-y-6 p-6">
        {/* Store Info */}
        <div className="text-center">
          <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{receipt.store.name}</h4>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{receipt.store.address}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">{receipt.store.phone}</p>
        </div>

        {/* Bill Info */}
        <div className="flex items-center justify-between border-b border-dashed border-gray-200 pb-4 dark:border-gray-700">
          <div>
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Date</p>
            <p className="text-sm text-gray-900 dark:text-gray-100">
              {format(receipt.billInfo.date, 'dd MMM yyyy')}
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Bill #</p>
            <p className="text-sm text-gray-900 dark:text-gray-100">{receipt.billInfo.number}</p>
          </div>
        </div>

        {/* Items List */}
        <div className="space-y-4">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 text-sm dark:border-gray-700">
                <th className="pb-2 text-left font-medium text-gray-500 dark:text-gray-400">Item</th>
                <th className="pb-2 text-right font-medium text-gray-500 dark:text-gray-400">Price</th>
                <th className="pb-2 text-right font-medium text-gray-500 dark:text-gray-400">GST</th>
                <th className="pb-2 text-right font-medium text-gray-500 dark:text-gray-400">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {receipt.items.map((item, index) => {
                const itemTotal = item.price + (item.price * item.gst) / 100;
                return (
                  <tr key={index} className="text-sm">
                    <td className="py-2 text-gray-900 dark:text-gray-100">{item.name || '---'}</td>
                    <td className="py-2 text-right text-gray-900 dark:text-gray-100">
                      {formatCurrency(item.price)}
                    </td>
                    <td className="py-2 text-right text-gray-500 dark:text-gray-400">
                      {item.gst}% ({formatCurrency((item.price * item.gst) / 100)})
                    </td>
                    <td className="py-2 text-right text-gray-900 dark:text-gray-100">
                      {formatCurrency(itemTotal)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {/* Totals */}
          <div className="space-y-2 border-t border-gray-200 pt-4 dark:border-gray-700">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500 dark:text-gray-400">Subtotal</span>
              <span className="text-gray-900 dark:text-gray-100">{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500 dark:text-gray-400">GST Total</span>
              <span className="text-gray-900 dark:text-gray-100">{formatCurrency(gstTotal)}</span>
            </div>
            <div className="flex justify-between border-t border-gray-200 pt-2 dark:border-gray-700">
              <span className="text-base font-semibold text-gray-900 dark:text-gray-100">Total</span>
              <span className="text-base font-semibold text-[#FF3B30]">{formatCurrency(total)}</span>
            </div>
          </div>
        </div>

        {/* Warranty & Return Policy */}
        <div className="space-y-4 border-t border-gray-200 pt-6 text-center dark:border-gray-700">
          <div>
            <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Warranty Period</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {receipt.warranty.period === '6M'
                ? '6 Months'
                : receipt.warranty.period === '1Y'
                ? '1 Year'
                : receipt.warranty.period === '2Y'
                ? '2 Years'
                : 'Custom'}
            </p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Return Policy</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">{receipt.returnPolicy}</p>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Never lose a receipt again with Reciptor.
          </p>
        </div>
      </div>
    </div>
  );
} 