'use client';

import { WarrantyClaim, WarrantyClaimStatus } from '@/types/warranty';
import { format } from 'date-fns';
import { CheckCircle, Clock, Eye, MessageCircle, XCircle } from 'lucide-react';

interface WarrantyClaimCardProps {
  claim: WarrantyClaim;
  onViewDetails: () => void;
  onStatusChange: (claimId: string, newStatus: WarrantyClaimStatus) => void;
}

export function WarrantyClaimCard({ claim, onViewDetails, onStatusChange }: WarrantyClaimCardProps) {
  const getStatusColor = (status: WarrantyClaimStatus) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-50 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'approved':
        return 'bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400';
      case 'rejected':
        return 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400';
    }
  };

  const getStatusIcon = (status: WarrantyClaimStatus) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-4 w-4" />;
      case 'approved':
        return <CheckCircle className="h-4 w-4" />;
      case 'rejected':
        return <XCircle className="h-4 w-4" />;
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-all hover:shadow-md dark:border-gray-800 dark:bg-gray-900">
      {/* Card Header */}
      <div className="border-b border-gray-100 p-4 dark:border-gray-800">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">
              {claim.receipt.customer.phone}
            </h3>
            {claim.receipt.customer.email && (
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {claim.receipt.customer.email}
              </p>
            )}
          </div>
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusColor(
              claim.status
            )}`}
          >
            {getStatusIcon(claim.status)}
            <span>{claim.status.charAt(0).toUpperCase() + claim.status.slice(1)}</span>
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className="space-y-4 p-4">
        <div>
          <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100">Product</h4>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {claim.receipt.items[0].name}
          </p>
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100">Issue Reported</h4>
          <p className="text-sm text-gray-500 dark:text-gray-400">{claim.issueDescription}</p>
        </div>

        <div className="flex justify-between text-sm">
          <div>
            <h4 className="font-medium text-gray-900 dark:text-gray-100">Purchase Date</h4>
            <p className="text-gray-500 dark:text-gray-400">
              {format(claim.receipt.billInfo.date, 'dd MMM yyyy')}
            </p>
          </div>
          <div className="text-right">
            <h4 className="font-medium text-gray-900 dark:text-gray-100">Warranty</h4>
            <p className="text-gray-500 dark:text-gray-400">
              {claim.receipt.warranty.period === '6M'
                ? '6 Months'
                : claim.receipt.warranty.period === '1Y'
                ? '1 Year'
                : '2 Years'}
            </p>
          </div>
        </div>
      </div>

      {/* Card Actions */}
      <div className="flex items-center justify-between border-t border-gray-100 p-4 dark:border-gray-800">
        <div className="flex items-center gap-2">
          <button
            onClick={onViewDetails}
            className="flex items-center gap-1 rounded-lg px-2 py-1 text-sm text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-300"
          >
            <Eye className="h-4 w-4" />
            <span>View</span>
          </button>
          <button className="flex items-center gap-1 rounded-lg px-2 py-1 text-sm text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-300">
            <MessageCircle className="h-4 w-4" />
            <span>Chat</span>
          </button>
        </div>

        {claim.status === 'pending' && (
          <div className="flex items-center gap-2">
            <button
              onClick={() => onStatusChange(claim.id, 'rejected')}
              className="rounded-lg border border-red-200 px-3 py-1 text-sm font-medium text-red-700 hover:bg-red-50 dark:border-red-900/50 dark:text-red-400 dark:hover:bg-red-900/20"
            >
              Reject
            </button>
            <button
              onClick={() => onStatusChange(claim.id, 'approved')}
              className="rounded-lg bg-[#FF3B30] px-3 py-1 text-sm font-medium text-white hover:bg-[#FF6B5B]"
            >
              Approve
            </button>
          </div>
        )}
      </div>
    </div>
  );
} 