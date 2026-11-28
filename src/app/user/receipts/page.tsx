'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useUser } from '@/hooks/useAuth';
import {
  Search,
  Upload,
  Download,
  Trash2,
  ArrowUpDown,
  Receipt,
  CheckCircle2,
} from 'lucide-react';
import { formatCurrency } from '@/lib/utils';
import { listReceipts } from '@/lib/api/receipts';
import { createClient } from '@/lib/supabase/client';

// Interface updated to match Supabase data structure
interface ReceiptItem {
  id: string;
  store_name: string;
  total_amount: number;
  purchase_date: string;
  category?: string;
  warranty_period?: string;
  receipt_image_url?: string;
  items: Array<{
    name: string;
    price: number;
    quantity?: number;
    gst?: number;
  }>;
}

const categories = [
  'All Categories',
  'Electronics',
  'Clothing',
  'Food & Dining',
  'Groceries',
  'Travel',
  'Entertainment',
  'Others',
];



export default function ReceiptsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [sortBy, setSortBy] = useState<'date' | 'amount'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [selectedReceipts, setSelectedReceipts] = useState<string[]>([]);
  const { user } = useUser();
  
  // State for receipts data
  const [receiptsData, setReceiptsData] = useState<ReceiptItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch receipts
  useEffect(() => {
    async function fetchReceipts() {
      if (!user?.id) return;
      
      setIsLoading(true);
      try {
        const data = await listReceipts(user.id, 100);
        setReceiptsData(data as any);
      } catch (error) {
        console.error('Error fetching receipts:', error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchReceipts();
  }, [user]);

  const filteredReceipts = receiptsData
    .filter(receipt => {
      const matchesSearch = receipt.store_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (receipt.category || '').toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All Categories' || receipt.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      const order = sortOrder === 'asc' ? 1 : -1;
      if (sortBy === 'date') {
        return (new Date(b.purchase_date).getTime() - new Date(a.purchase_date).getTime()) * order;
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
      prev.includes(id)
        ? prev.filter(receiptId => receiptId !== id)
        : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    setSelectedReceipts(
      selectedReceipts.length === filteredReceipts.length
        ? []
        : filteredReceipts.map(r => r.id)
    );
  };

  const [showUploadToast, setShowUploadToast] = useState(false);

  const handleUpload = () => {
    setShowUploadToast(true);
    setTimeout(() => setShowUploadToast(false), 3000);
  };

  const handleDownload = async () => {
    if (selectedReceipts.length === 0) return;
    
    try {
      const receiptsToDownload = filteredReceipts.filter(r => 
        selectedReceipts.includes(r.id)
      );
      
      // Create CSV content
      const csvContent = [
        ['Store', 'Amount', 'Date', 'Category'].join(','),
        ...receiptsToDownload.map(r => 
          [r.store_name, r.total_amount, r.purchase_date, r.category || ''].join(',')
        )
      ].join('\n');
      
      // Download CSV
      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `receipts_${new Date().toISOString().split('T')[0]}.csv`;
      a.click();
      window.URL.revokeObjectURL(url);
      
      setSelectedReceipts([]);
    } catch (e) {
      console.error('Failed to download receipts', e);
    }
  };

  const handleDelete = async () => {
    if (selectedReceipts.length === 0) return;
    
    if (!confirm(`Are you sure you want to delete ${selectedReceipts.length} receipt(s)? This cannot be undone.`)) {
      return;
    }
    
    try {
      const supabase = createClient();
      
      // Delete selected receipts
      const { error } = await supabase
        .from('receipts')
        .delete()
        .in('id', selectedReceipts);
      
      if (error) throw error;
      
      // Refresh data
      const data = await listReceipts(user?.id || '', 100);
      setReceiptsData(data as any);
      setSelectedReceipts([]);
    } catch (e) {
      console.error('Failed to delete receipts', e);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900" style={{ marginLeft: '180px' }}>
      {/* Upload Toast */}
      {showUploadToast && (
        <div className="fixed top-4 right-4 z-50 bg-amber-50 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-800 rounded-lg p-4 shadow-lg max-w-sm animate-in slide-in-from-top">
          <div className="flex items-start gap-3">
            <Upload className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-amber-800 dark:text-amber-200">Receipt Upload</p>
              <p className="text-xs text-amber-700 dark:text-amber-300 mt-1">AI-powered receipt scanning is coming soon. You can manually add receipts via the Supabase dashboard for now.</p>
            </div>
          </div>
        </div>
      )}
      <div className="p-6 max-w-[1400px] mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">My Receipts</h1>
              <p className="text-sm text-gray-500">Manage and organize your receipts</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleUpload}
                className="flex items-center gap-1.5 px-4 py-2 bg-[#FF3B30] text-white rounded-lg text-sm hover:bg-[#FF3B30]/90 transition-colors"
              >
                <Upload className="w-4 h-4" />
            Upload Receipt
          </button>
              {selectedReceipts.length > 0 && (
                <>
                  <button
                    onClick={handleDownload}
                    className="flex items-center gap-1.5 px-3 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg text-sm"
                  >
                    <Download className="w-4 h-4" />
                    Download
                  </button>
                  <button
                    onClick={handleDelete}
                    className="flex items-center gap-1.5 px-3 py-2 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 rounded-lg text-sm"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
                placeholder="Search receipts by store or category..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-[#FF3B30]/20"
          />
        </div>
            <div className="flex gap-2">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-3 py-2 text-sm font-medium rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300"
          >
                {categories.map(category => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
            </div>
          </div>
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
                      checked={selectedReceipts.length === filteredReceipts.length}
                      onChange={handleSelectAll}
                      className="rounded border-gray-300 dark:border-gray-600 text-[#FF3B30] focus:ring-[#FF3B30]"
                    />
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Store
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <button
                      onClick={() => handleSort('amount')}
                      className="flex items-center gap-1"
                    >
                      Amount
                      <ArrowUpDown className="w-4 h-4" />
                    </button>
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <button
                      onClick={() => handleSort('date')}
                      className="flex items-center gap-1"
                    >
                      Date
                      <ArrowUpDown className="w-4 h-4" />
                    </button>
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Category
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {isLoading ? (
                  // Loading skeleton
                  Array.from({ length: 5 }).map((_, index) => (
                    <tr key={index} className="animate-pulse">
                      <td className="px-4 py-3"><div className="h-4 w-4 bg-gray-200 rounded"></div></td>
                      <td className="px-4 py-3"><div className="h-4 bg-gray-200 rounded w-32"></div></td>
                      <td className="px-4 py-3"><div className="h-4 bg-gray-200 rounded w-20"></div></td>
                      <td className="px-4 py-3"><div className="h-4 bg-gray-200 rounded w-24"></div></td>
                      <td className="px-4 py-3"><div className="h-4 bg-gray-200 rounded w-16"></div></td>
                      <td className="px-4 py-3"><div className="h-4 bg-gray-200 rounded w-20"></div></td>
                      <td className="px-4 py-3"><div className="h-4 w-4 bg-gray-200 rounded"></div></td>
                    </tr>
                  ))
                ) : filteredReceipts.length > 0 ? (
                  filteredReceipts.map((receipt) => (
                    <motion.tr
                      key={receipt.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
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
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
                            <Receipt className="h-6 w-6 text-gray-600" />
                          </div>
                          <div>
                            <div className="font-medium text-gray-900 dark:text-white">
                              {receipt.store_name}
                            </div>
                            {receipt.warranty_period && (
                              <div className="text-xs text-[#FF3B30]">
                                Warranty Included
                              </div>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 font-medium text-gray-900 dark:text-white">
                        {formatCurrency(receipt.total_amount)}
                      </td>
                      <td className="px-4 py-3 text-gray-500 dark:text-gray-400">
                        {new Date(receipt.purchase_date).toLocaleDateString('en-IN', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200">
                          {receipt.category || 'General'}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400">
                          <CheckCircle2 className="w-3 h-3" />
                          Completed
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={async () => {
                            if (!confirm('Delete this receipt?')) return;
                            try {
                              const sb = createClient();
                              await sb.from('receipts').delete().eq('id', receipt.id);
                              const data = await listReceipts(user?.id || '', 100);
                              setReceiptsData(data as any);
                            } catch (e) { console.error(e) }
                          }}
                          className="text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors"
                          title="Delete receipt"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </motion.tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="px-4 py-12 text-center">
                      <div className="flex flex-col items-center justify-center">
                        <Receipt className="h-12 w-12 text-gray-400 mb-4" />
                        <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-2">No receipts found</h3>
                        <p className="text-sm text-gray-500">Upload your first receipt to get started</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
              </div>
        </div>
      </div>
    </div>
  );
} 