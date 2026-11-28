'use client';

import { useState } from 'react';
import { useUser } from '@/hooks/useAuth';
import { useReceipts } from '@/hooks/useReceipts';
import { createClient } from '@/lib/supabase/client';
import {
  Search,
  Download,
  Trash2,
  MoreVertical,
  Receipt as ReceiptIcon,
  ArrowUpDown,
  Shield,
} from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

export default function ReceiptsPage() {
  const { user } = useUser();
  const { data: receipts = [], isLoading } = useReceipts(user?.id || '', 1000);
  const supabase = createClient();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'date' | 'amount'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [selectedReceipts, setSelectedReceipts] = useState<string[]>([]);

  // Filter and sort receipts
  const filteredReceipts = receipts
    .filter((receipt: any) => {
      const searchLower = searchQuery.toLowerCase();
      return (
        !searchQuery ||
        receipt.store_name?.toLowerCase().includes(searchLower) ||
        receipt.category?.toLowerCase().includes(searchLower) ||
        receipt.id?.toLowerCase().includes(searchLower)
      );
    })
    .sort((a: any, b: any) => {
      const order = sortOrder === 'asc' ? 1 : -1;
      if (sortBy === 'date') {
        return (
          new Date(b.purchase_date || b.created_at).getTime() -
          new Date(a.purchase_date || a.created_at).getTime()
        ) * order;
      }
      return (b.total_amount - a.total_amount) * order;
    });

  const handleSort = (type: 'date' | 'amount') => {
    if (sortBy === type) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(type);
      setSortOrder('desc');
    }
  };

  const handleSelectReceipt = (id: string) => {
    setSelectedReceipts(prev =>
      prev.includes(id) ? prev.filter(receiptId => receiptId !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    setSelectedReceipts(
      selectedReceipts.length === filteredReceipts.length
        ? []
        : filteredReceipts.map((r: any) => r.id)
    );
  };

  const handleDownload = () => {
    if (selectedReceipts.length === 0) return;

    try {
      const receiptsToDownload = filteredReceipts.filter((r: any) =>
        selectedReceipts.includes(r.id)
      );

      const csvContent = [
        ['Receipt ID', 'Store', 'Amount', 'Date', 'Category'].join(','),
        ...receiptsToDownload.map((r: any) =>
          [
            r.id,
            r.store_name,
            r.total_amount,
            new Date(r.purchase_date || r.created_at).toLocaleDateString(),
            r.category || '',
          ].join(',')
        ),
      ].join('\n');

      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `receipts_${new Date().toISOString().split('T')[0]}.csv`;
      a.click();
      window.URL.revokeObjectURL(url);

      alert(`Downloaded ${selectedReceipts.length} receipts!`);
    } catch (e) {
      console.error(e);
      alert('Failed to download receipts');
    }
  };

  const handleDelete = async () => {
    if (selectedReceipts.length === 0) return;

    if (
      !confirm(
        `Are you sure you want to delete ${selectedReceipts.length} receipt(s)? This cannot be undone.`
      )
    ) {
      return;
    }

    try {
      const { error } = await supabase
        .from('receipts')
        .delete()
        .in('id', selectedReceipts);

      if (error) throw error;

      setSelectedReceipts([]);
      alert('Receipts deleted successfully!');
      window.location.reload();
    } catch (e) {
      console.error(e);
      alert('Failed to delete receipts');
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl dark:text-gray-100">
          Receipts
        </h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          View and manage all your issued receipts
        </p>
      </div>

      {/* Search and Actions Bar */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search receipts by store, category..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-[#FF3B30]/20"
          />
        </div>

        {selectedReceipts.length > 0 && (
          <div className="flex gap-2">
            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors"
            >
              <Download className="w-4 h-4" />
              Download ({selectedReceipts.length})
            </button>
            <button
              onClick={handleDelete}
              className="flex items-center gap-1.5 px-4 py-2 bg-red-600 text-white rounded-lg text-sm hover:bg-red-700 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              Delete ({selectedReceipts.length})
            </button>
          </div>
        )}
      </div>

      {/* Receipts Table */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="px-4 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={selectedReceipts.length === filteredReceipts.length && filteredReceipts.length > 0}
                    onChange={handleSelectAll}
                    className="rounded border-gray-300 dark:border-gray-600 text-[#FF3B30] focus:ring-[#FF3B30]"
                  />
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Receipt ID
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Store
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <button
                    onClick={() => handleSort('amount')}
                    className="flex items-center gap-1 hover:text-gray-700"
                  >
                    Amount
                    <ArrowUpDown className="w-4 h-4" />
                  </button>
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <button
                    onClick={() => handleSort('date')}
                    className="flex items-center gap-1 hover:text-gray-700"
                  >
                    Date
                    <ArrowUpDown className="w-4 h-4" />
                  </button>
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Warranty
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {isLoading ? (
                Array.from({ length: 5 }).map((_, index) => (
                  <tr key={index} className="animate-pulse">
                    <td className="px-4 py-3">
                      <div className="h-4 w-4 bg-gray-200 rounded"></div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="h-4 bg-gray-200 rounded w-24"></div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="h-4 bg-gray-200 rounded w-32"></div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="h-4 bg-gray-200 rounded w-20"></div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="h-4 bg-gray-200 rounded w-24"></div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="h-4 bg-gray-200 rounded w-16"></div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="h-4 bg-gray-200 rounded w-12"></div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="h-4 w-4 bg-gray-200 rounded"></div>
                    </td>
                  </tr>
                ))
              ) : filteredReceipts.length > 0 ? (
                filteredReceipts.map((receipt: any) => (
                  <tr
                    key={receipt.id}
                    className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                  >
                    <td className="px-4 py-3">
                      <input
                        type="checkbox"
                        checked={selectedReceipts.includes(receipt.id)}
                        onChange={() => handleSelectReceipt(receipt.id)}
                        className="rounded border-gray-300 dark:border-gray-600 text-[#FF3B30] focus:ring-[#FF3B30]"
                      />
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-gray-600 dark:text-gray-400">
                      {receipt.id.substring(0, 8)}...
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
                          <ReceiptIcon className="h-4 w-4 text-gray-600" />
                        </div>
                        <span className="font-medium text-gray-900 dark:text-white">
                          {receipt.store_name}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-semibold text-gray-900 dark:text-white">
                      {formatCurrency(receipt.total_amount)}
                    </td>
                    <td className="px-4 py-3 text-gray-500 dark:text-gray-400">
                      {new Date(receipt.purchase_date || receipt.created_at).toLocaleDateString(
                        'en-US',
                        { year: 'numeric', month: 'short', day: 'numeric' }
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200">
                        {receipt.category || 'General'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {receipt.warranty_period ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400">
                          <Shield className="w-3 h-3" />
                          {receipt.warranty_period}
                        </span>
                      ) : (
                        <span className="text-xs text-gray-400">No warranty</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <button className="text-gray-400 hover:text-gray-500 dark:hover:text-gray-300">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="px-4 py-12 text-center">
                    <div className="flex flex-col items-center justify-center">
                      <ReceiptIcon className="h-12 w-12 text-gray-400 mb-4" />
                      <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
                        No receipts found
                      </h3>
                      <p className="text-sm text-gray-500">
                        {searchQuery
                          ? 'Try adjusting your search'
                          : 'Send your first receipt to get started'}
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Summary */}
      {!isLoading && filteredReceipts.length > 0 && (
        <div className="mt-4 text-sm text-gray-500 dark:text-gray-400">
          Showing {filteredReceipts.length} receipt{filteredReceipts.length !== 1 ? 's' : ''}
          {selectedReceipts.length > 0 && ` · ${selectedReceipts.length} selected`}
        </div>
      )}
    </div>
  );
}
