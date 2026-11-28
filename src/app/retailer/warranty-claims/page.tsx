'use client';

import { useState } from 'react';
import { useUser } from '@/hooks/useAuth';
import { useWarranties } from '@/hooks/useWarranties';
import { createClient } from '@/lib/supabase/client';
import {
  ShieldCheck,
  Search,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
} from 'lucide-react';

const statusColors = {
  pending: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400',
  claimed: 'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400',
  approved: 'bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400',
  rejected: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400',
  active: 'bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400',
  expiring: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400',
  expired: 'bg-gray-50 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400',
};

const statusIcons = {
  pending: Clock,
  claimed: AlertCircle,
  approved: CheckCircle,
  rejected: XCircle,
  active: CheckCircle,
  expiring: AlertCircle,
  expired: XCircle,
};

export default function WarrantyClaimsPage() {
  const { user } = useUser();
  const { data: warranties = [], isLoading } = useWarranties(user?.id || '');
  const supabase = createClient();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // Filter warranties that have claim status
  const claims = warranties.filter((w: any) => 
    w.status === 'pending' || 
    w.status === 'claimed' || 
    w.status === 'approved' || 
    w.status === 'rejected'
  );

  // Filter claims
  const filteredClaims = claims.filter((claim: any) => {
    const searchLower = searchQuery.toLowerCase();
    const matchesSearch =
      !searchQuery ||
      claim.product_name?.toLowerCase().includes(searchLower) ||
      claim.id?.toLowerCase().includes(searchLower);

    const matchesStatus = statusFilter === 'all' || claim.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const handleStatusChange = async (claimId: string, newStatus: string) => {
    if (!confirm(`Are you sure you want to ${newStatus} this claim?`)) {
      return;
    }

    try {
      const { error } = await (supabase
        .from('warranties') as any)
        .update({
          status: newStatus,
          updated_at: new Date().toISOString(),
        })
        .eq('id', claimId);

      if (error) throw error;

      alert(`Claim ${newStatus} successfully!`);
      window.location.reload();
    } catch (e) {
      console.error(e);
      alert('Failed to update claim status');
    }
  };

  // Calculate stats
  const pendingCount = claims.filter((c: any) => c.status === 'pending' || c.status === 'claimed').length;
  const approvedCount = claims.filter((c: any) => c.status === 'approved').length;
  const rejectedCount = claims.filter((c: any) => c.status === 'rejected').length;

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white sm:text-3xl">
          Warranty Claims
        </h1>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          Manage and respond to customer warranty requests
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 mb-6">
        {[
          { label: 'Pending', value: pendingCount, color: 'text-amber-600', bgColor: 'bg-amber-50 dark:bg-amber-900/20', icon: Clock },
          { label: 'Approved', value: approvedCount, color: 'text-green-600', bgColor: 'bg-green-50 dark:bg-green-900/20', icon: CheckCircle },
          { label: 'Rejected', value: rejectedCount, color: 'text-red-600', bgColor: 'bg-red-50 dark:bg-red-900/20', icon: XCircle },
        ].map((stat, _index) => (
          <div
            key={stat.label}
            className={`${stat.bgColor} rounded-xl p-6 border border-gray-100 dark:border-gray-800`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</p>
                <p className={`text-3xl font-bold ${stat.color} mt-1`}>{stat.value}</p>
              </div>
              <div className={`p-3 rounded-full bg-white/80 dark:bg-gray-800/80`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Search and Filters */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search claims by product name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-[#FF3B30]/20"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 text-sm font-medium rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300"
        >
          <option value="all">All Status</option>
          <option value="pending">Pending</option>
          <option value="claimed">Claimed</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      {/* Claims Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {isLoading ? (
          Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 animate-pulse">
              <div className="h-6 w-32 bg-gray-200 rounded mb-4"></div>
              <div className="h-4 w-full bg-gray-200 rounded mb-2"></div>
              <div className="h-4 w-24 bg-gray-200 rounded"></div>
            </div>
          ))
        ) : filteredClaims.length > 0 ? (
          filteredClaims.map((claim: any) => {
            const StatusIcon = statusIcons[claim.status as keyof typeof statusIcons];
            
            return (
              <div
                key={claim.id}
                className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm transition-all hover:shadow-lg dark:border-gray-800 dark:bg-gray-900"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-gradient-to-r from-[#FF3B30] to-[#FF6B5B] flex items-center justify-center">
                      <ShieldCheck className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">
                        {claim.product_name}
                      </h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {claim.id.substring(0, 12)}...
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">Status</span>
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[claim.status as keyof typeof statusColors] || 'bg-gray-100 text-gray-700'}`}>
                      {StatusIcon && <StatusIcon className="w-3 h-3" />}
                      {claim.status.charAt(0).toUpperCase() + claim.status.slice(1)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">Purchase Date</span>
                    <span className="text-xs font-medium text-gray-900 dark:text-white">
                      {new Date(claim.purchase_date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">Expiry Date</span>
                    <span className="text-xs font-medium text-gray-900 dark:text-white">
                      {new Date(claim.expiry_date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                {(claim.status === 'pending' || claim.status === 'claimed') && (
                  <div className="mt-4 flex gap-2">
                    <button
                      onClick={() => handleStatusChange(claim.id, 'approved')}
                      className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-green-600 text-white rounded-lg text-xs hover:bg-green-700 transition-colors"
                    >
                      <CheckCircle className="w-3 h-3" />
                      Approve
                    </button>
                    <button
                      onClick={() => handleStatusChange(claim.id, 'rejected')}
                      className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-red-600 text-white rounded-lg text-xs hover:bg-red-700 transition-colors"
                    >
                      <XCircle className="w-3 h-3" />
                      Reject
                    </button>
                  </div>
                )}
              </div>
            );
          })
        ) : (
          <div className="col-span-full py-12 text-center">
            <ShieldCheck className="h-12 w-12 mx-auto text-gray-400 mb-4" />
            <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
              No warranty claims found
            </h3>
            <p className="text-sm text-gray-500">
              {searchQuery || statusFilter !== 'all'
                ? 'Try adjusting your search or filters'
                : 'Claims will appear here when customers submit warranty requests'}
            </p>
          </div>
        )}
      </div>

      {/* Summary */}
      {!isLoading && filteredClaims.length > 0 && (
        <div className="mt-4 text-sm text-gray-500 dark:text-gray-400">
          Showing {filteredClaims.length} claim{filteredClaims.length !== 1 ? 's' : ''}
        </div>
      )}
    </div>
  );
}
