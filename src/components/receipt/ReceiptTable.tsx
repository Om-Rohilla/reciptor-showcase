'use client';

import { Receipt } from '@/types/receipt';
import { Download, Eye, Send } from 'lucide-react';
import { format } from 'date-fns';
import { formatCurrency } from '@/lib/utils';

interface ReceiptTableProps {
  receipts: Receipt[];
  onViewReceipt: (receipt: Receipt) => void;
}

export function ReceiptTable({ receipts, onViewReceipt }: ReceiptTableProps) {
  const calculateTotal = (receipt: Receipt) => {
    return receipt.items.reduce((sum, item) => sum + item.price + (item.price * item.gst) / 100, 0);
  };

  const getWarrantyStatus = (receipt: Receipt) => {
    const warrantyExpiry = new Date(receipt.billInfo.date);
    switch (receipt.warranty.period) {
      case '6M':
        warrantyExpiry.setMonth(warrantyExpiry.getMonth() + 6);
        break;
      case '1Y':
        warrantyExpiry.setFullYear(warrantyExpiry.getFullYear() + 1);
        break;
      case '2Y':
        warrantyExpiry.setFullYear(warrantyExpiry.getFullYear() + 2);
        break;
    }
    return warrantyExpiry > new Date() ? 'active' : 'expired';
  };

  return (
    <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
      <div className="overflow-x-auto">
        <table className="w-full divide-y divide-gray-200 dark:divide-gray-800">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-800/50">
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Customer
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Bill Number
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Date
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Total Amount
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Warranty
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
            {receipts.map((receipt, index) => {
              const total = calculateTotal(receipt);
              const warrantyStatus = getWarrantyStatus(receipt);
              return (
                <tr
                  key={receipt.billInfo.number}
                  className={index % 2 === 0 ? 'bg-white dark:bg-gray-900' : 'bg-gray-50/50 dark:bg-gray-800/50'}
                >
                  <td className="whitespace-nowrap px-6 py-4">
                    <div>
                      <div className="font-medium text-gray-900 dark:text-gray-100">
                        {receipt.customer.phone}
                      </div>
                      {receipt.customer.email && (
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          {receipt.customer.email}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-900 dark:text-gray-100">
                    {receipt.billInfo.number}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-900 dark:text-gray-100">
                    {format(receipt.billInfo.date, 'dd MMM yyyy')}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-right text-sm">
                    <span className="font-medium text-gray-900 dark:text-gray-100">{formatCurrency(total)}</span>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <span
                      className={`inline-flex rounded-full px-2 py-1 text-xs font-medium ${
                        warrantyStatus === 'active'
                          ? 'bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400'
                          : 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400'
                      }`}
                    >
                      {warrantyStatus === 'active' ? 'Active' : 'Expired'}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-right text-sm">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => onViewReceipt(receipt)}
                        className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-300"
                        title="View Receipt"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-300"
                        title="Send Receipt"
                      >
                        <Send className="h-4 w-4" />
                      </button>
                      <button
                        className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-300"
                        title="Download Receipt"
                      >
                        <Download className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {receipts.length === 0 && (
        <div className="py-12 text-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">No receipts found</p>
        </div>
      )}
    </div>
  );
} 