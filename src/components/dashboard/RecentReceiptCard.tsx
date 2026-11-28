'use client';

import { Receipt, ChevronRight } from 'lucide-react';
import { formatCurrency, convertCurrency } from '@/lib/currency';

interface ReceiptItem {
  id: string;
  store_name: string;
  category?: string | null;
  purchase_date?: string;
  created_at?: string;
  total_amount: number;
  currency?: string;
}

interface RecentReceiptCardProps {
  receipt: ReceiptItem;
  displayCurrency: string;
  onClick: () => void;
}

export function RecentReceiptCard({ receipt, displayCurrency, onClick }: RecentReceiptCardProps) {
  const convertedAmount = convertCurrency(
    receipt.total_amount,
    receipt.currency || 'USD',
    displayCurrency
  );

  return (
    <button
      onClick={onClick}
      className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-all group w-full text-left"
    >
      {/* Icon */}
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-900/30 group-hover:scale-110 transition-transform">
        <Receipt className="h-6 w-6 text-blue-600 dark:text-blue-400" />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
          {receipt.store_name || 'Receipt'}
        </p>
        <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 mt-0.5">
          <span className="capitalize">{receipt.category || 'General'}</span>
          <span>•</span>
          <span>{new Date(receipt.purchase_date || receipt.created_at || '').toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric' 
          })}</span>
        </div>
      </div>

      {/* Amount */}
      <div className="flex items-center gap-2">
        <span className="text-sm font-bold text-gray-900 dark:text-white">
          {formatCurrency(convertedAmount, displayCurrency)}
        </span>
        <ChevronRight className="h-4 w-4 text-gray-400 group-hover:text-[#FF3B30] group-hover:translate-x-1 transition-all" />
      </div>
    </button>
  );
}

