'use client';

import { Product } from '@/types/product';
import { format } from 'date-fns';
import { Edit2, Star, Trash2 } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

interface ProductTableProps {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (productId: string) => void;
}

export function ProductTable({ products, onEdit, onDelete }: ProductTableProps) {
  const formatWarrantyPeriod = (period: Product['warrantyPeriod'], customMonths?: number) => {
    switch (period) {
      case '6M':
        return '6 Months';
      case '1Y':
        return '1 Year';
      case '2Y':
        return '2 Years';
      case 'custom':
        return `${customMonths} Months`;
    }
  };

  // Using global formatCurrency utility

  return (
    <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-gray-100 dark:border-gray-800">
              <th className="whitespace-nowrap px-4 py-3 text-sm font-medium text-gray-900 dark:text-gray-100">
                Product Name
              </th>
              <th className="whitespace-nowrap px-4 py-3 text-sm font-medium text-gray-900 dark:text-gray-100">
                Category
              </th>
              <th className="whitespace-nowrap px-4 py-3 text-sm font-medium text-gray-900 dark:text-gray-100">
                Default Price
              </th>
              <th className="whitespace-nowrap px-4 py-3 text-sm font-medium text-gray-900 dark:text-gray-100">
                GST
              </th>
              <th className="whitespace-nowrap px-4 py-3 text-sm font-medium text-gray-900 dark:text-gray-100">
                Warranty
              </th>
              <th className="whitespace-nowrap px-4 py-3 text-sm font-medium text-gray-900 dark:text-gray-100">
                Date Added
              </th>
              <th className="whitespace-nowrap px-4 py-3 text-sm font-medium text-gray-900 dark:text-gray-100">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {products.map((product) => (
              <tr
                key={product.id}
                className="group transition-colors hover:bg-gray-50 dark:hover:bg-gray-800/50"
              >
                <td className="whitespace-nowrap px-4 py-3">
                  <div className="flex items-center gap-2">
                    {product.isFrequentlyUsed && (
                      <Star className="h-4 w-4 text-amber-400" fill="currentColor" />
                    )}
                    <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                      {product.name}
                    </span>
                  </div>
                </td>
                <td className="whitespace-nowrap px-4 py-3">
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {product.category}
                  </span>
                </td>
                <td className="whitespace-nowrap px-4 py-3">
                  <span className="text-sm text-gray-900 dark:text-gray-100">
                    {formatCurrency(product.defaultPrice)}
                  </span>
                </td>
                <td className="whitespace-nowrap px-4 py-3">
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {product.gst ? `${product.gst}%` : '-'}
                  </span>
                </td>
                <td className="whitespace-nowrap px-4 py-3">
                  <span className="inline-flex rounded-full bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700 dark:bg-blue-900/20 dark:text-blue-400">
                    {formatWarrantyPeriod(product.warrantyPeriod, product.customWarrantyMonths)}
                  </span>
                </td>
                <td className="whitespace-nowrap px-4 py-3">
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {format(product.dateAdded, 'dd MMM yyyy')}
                  </span>
                </td>
                <td className="whitespace-nowrap px-4 py-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onEdit(product)}
                      className="rounded-lg p-1 text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-300"
                    >
                      <Edit2 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => onDelete(product.id)}
                      className="rounded-lg p-1 text-gray-500 hover:bg-gray-100 hover:text-red-600 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-red-500"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {products.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center">
                  <p className="text-sm text-gray-500 dark:text-gray-400">No products found</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
} 