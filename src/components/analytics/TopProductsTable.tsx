'use client';

import { TopProduct } from '@/types/analytics';
import { ArrowUpRight } from 'lucide-react';

interface TopProductsTableProps {
  products: TopProduct[];
}

export function TopProductsTable({ products }: TopProductsTableProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
      <div className="mb-6">
        <h3 className="text-base font-medium text-gray-900 dark:text-gray-100">Top Selling Products</h3>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Products with highest sales volume</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[500px] border-collapse">
          <thead>
            <tr className="border-b border-gray-100 dark:border-gray-800">
              <th className="pb-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Product</th>
              <th className="pb-3 text-right text-sm font-medium text-gray-500 dark:text-gray-400">Times Sold</th>
              <th className="pb-3 text-right text-sm font-medium text-gray-500 dark:text-gray-400">Revenue</th>
              <th className="pb-3 text-right text-sm font-medium text-gray-500 dark:text-gray-400">Trend</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {products.map((product) => (
              <tr key={product.id} className="group">
                <td className="py-3">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-gray-100">{product.name}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">#{product.id}</p>
                  </div>
                </td>
                <td className="py-3 text-right font-medium text-gray-900 dark:text-gray-100">
                  {product.timesSold}
                </td>
                <td className="py-3 text-right font-medium text-gray-900 dark:text-gray-100">
                  {formatCurrency(product.totalRevenue)}
                </td>
                <td className="py-3 text-right">
                  <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2 py-1 text-xs font-medium text-green-700 dark:bg-green-900/20 dark:text-green-400">
                    <ArrowUpRight className="h-3 w-3" />
                    12%
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
} 