'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useUser } from '@/hooks/useAuth';
import { listWarranties } from '@/lib/api/warranties';
import { createClient } from '@/lib/supabase/client';
import {
  Search,
  Shield,
  AlertCircle,
  ArrowUpDown,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  FileText,
  Trash2,
} from 'lucide-react';

interface WarrantyItem {
  id: string;
  product_name: string;
  status: 'active' | 'expiring' | 'expired' | 'claimed' | 'pending' | 'approved' | 'rejected';
  purchase_date: string;
  expiry_date: string;
  receipt_id: string;
}

const statusColors = {
  'active': 'bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400',
  'expiring': 'bg-yellow-50 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400',
  'expired': 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400',
  'claimed': 'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400',
  'pending': 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400',
  'approved': 'bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400',
  'rejected': 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400',
};

const statusIcons = {
  'active': CheckCircle2,
  'expiring': AlertTriangle,
  'expired': XCircle,
  'claimed': FileText,
  'pending': AlertCircle,
  'approved': CheckCircle2,
  'rejected': XCircle,
};

export default function WarrantiesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'expiry_date' | 'purchase_date'>('expiry_date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const { user } = useUser();
  
  const [warrantiesData, setWarrantiesData] = useState<WarrantyItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch warranties
  useEffect(() => {
    async function fetchWarranties() {
      if (!user?.id) return;
      
      setIsLoading(true);
      try {
        const data = await listWarranties(user.id);
        setWarrantiesData(data as any);
      } catch (error) {
        console.error('Error fetching warranties:', error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchWarranties();
  }, [user]);

  const filteredWarranties = warrantiesData
    .filter(warranty => {
      const matchesSearch = warranty.product_name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesSearch;
    })
    .sort((a, b) => {
      const order = sortOrder === 'asc' ? 1 : -1;
      if (sortBy === 'expiry_date') {
        return (new Date(a.expiry_date).getTime() - new Date(b.expiry_date).getTime()) * order;
      }
      return (new Date(a.purchase_date).getTime() - new Date(b.purchase_date).getTime()) * order;
    });

  const handleSort = (type: 'expiry_date' | 'purchase_date') => {
    if (sortBy === type) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(type);
      setSortOrder('asc');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this warranty?')) return;
    
    try {
      const supabase = createClient();
      await supabase.from('warranties').delete().eq('id', id);
      
      // Refresh data
      const data = await listWarranties(user?.id || '');
      setWarrantiesData(data as any);
    } catch (e) {
      console.error(e);
      alert('Failed to delete warranty');
    }
  };

  // Calculate stats
  const activeCount = warrantiesData.filter(w => w.status === 'active').length;
  const expiringCount = warrantiesData.filter(w => w.status === 'expiring').length;
  const expiredCount = warrantiesData.filter(w => w.status === 'expired').length;

  const getDaysRemaining = (expiryDate: string) => {
    const expiry = new Date(expiryDate).getTime();
    const now = Date.now();
    const daysRemaining = Math.ceil((expiry - now) / (1000 * 60 * 60 * 24));
    return daysRemaining;
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900" style={{ marginLeft: '180px' }}>
      <div className="p-6 max-w-[1400px] mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">Warranty Manager</h1>
              <p className="text-sm text-gray-500">Track and manage your product warranties</p>
            </div>
          </div>

          {/* Search */}
          <div className="flex-1 relative max-w-xl">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search warranties by product..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-[#FF3B30]/20"
            />
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label: 'Active Warranties', value: activeCount.toString(), color: 'bg-green-50 dark:bg-green-900/20', textColor: 'text-green-700 dark:text-green-400', icon: Shield },
            { label: 'Expiring Soon', value: expiringCount.toString(), color: 'bg-yellow-50 dark:bg-yellow-900/20', textColor: 'text-yellow-700 dark:text-yellow-400', icon: AlertCircle },
            { label: 'Expired', value: expiredCount.toString(), color: 'bg-red-50 dark:bg-red-900/20', textColor: 'text-red-700 dark:text-red-400', icon: XCircle },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`${stat.color} rounded-xl p-6 border border-gray-100 dark:border-gray-800`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</p>
                  <p className={`text-3xl font-bold ${stat.textColor} mt-1`}>{stat.value}</p>
                </div>
                <div className={`p-3 rounded-full bg-white/80 dark:bg-gray-800/80`}>
                  <stat.icon className={`w-6 h-6 ${stat.textColor}`} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Warranties Table */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Product
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <button
                      onClick={() => handleSort('purchase_date')}
                      className="flex items-center gap-1 hover:text-gray-700"
                    >
                      Purchase Date
                      <ArrowUpDown className="w-4 h-4" />
                    </button>
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <button
                      onClick={() => handleSort('expiry_date')}
                      className="flex items-center gap-1 hover:text-gray-700"
                    >
                      Expiry Date
                      <ArrowUpDown className="w-4 h-4" />
                    </button>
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
                  Array.from({ length: 5 }).map((_, index) => (
                    <tr key={index} className="animate-pulse">
                      <td className="px-4 py-3"><div className="h-4 bg-gray-200 rounded w-32"></div></td>
                      <td className="px-4 py-3"><div className="h-4 bg-gray-200 rounded w-24"></div></td>
                      <td className="px-4 py-3"><div className="h-4 bg-gray-200 rounded w-24"></div></td>
                      <td className="px-4 py-3"><div className="h-4 bg-gray-200 rounded w-20"></div></td>
                      <td className="px-4 py-3"><div className="h-4 bg-gray-200 rounded w-16"></div></td>
                    </tr>
                  ))
                ) : filteredWarranties.length > 0 ? (
                  filteredWarranties.map((warranty) => {
                    const StatusIcon = statusIcons[warranty.status];
                    const daysRemaining = getDaysRemaining(warranty.expiry_date);
                    
                    return (
                      <motion.tr
                        key={warranty.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                      >
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
                              <Shield className="h-5 w-5 text-gray-600" />
                            </div>
                            <div className="font-medium text-gray-900 dark:text-white">
                              {warranty.product_name}
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-gray-500 dark:text-gray-400">
                          {new Date(warranty.purchase_date).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                          })}
                        </td>
                        <td className="px-4 py-3">
                          <div>
                            <div className="text-gray-900 dark:text-white">
                              {new Date(warranty.expiry_date).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric',
                              })}
                            </div>
                            {daysRemaining > 0 && (
                              <div className="text-xs text-gray-500">
                                {daysRemaining} days remaining
                              </div>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[warranty.status]}`}>
                            <StatusIcon className="w-3 h-3" />
                            {warranty.status.charAt(0).toUpperCase() + warranty.status.slice(1)}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <button
                            onClick={() => handleDelete(warranty.id)}
                            className="text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </motion.tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={5} className="px-4 py-12 text-center">
                      <div className="flex flex-col items-center justify-center">
                        <Shield className="h-12 w-12 text-gray-400 mb-4" />
                        <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-2">No warranties found</h3>
                        <p className="text-sm text-gray-500">Add receipts with warranty information to track them here</p>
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
