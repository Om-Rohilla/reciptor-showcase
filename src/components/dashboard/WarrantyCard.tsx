'use client';

import { ShieldCheck, AlertTriangle, ChevronRight } from 'lucide-react';

interface WarrantyItem {
  id: string;
  product_name: string;
  status: string;
  expiry_date: string;
}

interface WarrantyCardProps {
  warranty: WarrantyItem;
  onClick: () => void;
}

export function WarrantyCard({ warranty, onClick }: WarrantyCardProps) {
  const warrantyExpiryDate = new Date(warranty.expiry_date).getTime();
  const daysUntilExpiry = Math.ceil((warrantyExpiryDate - Date.now()) / (1000 * 60 * 60 * 24));
  
  const isExpired = daysUntilExpiry < 0;
  const isVeryUrgent = daysUntilExpiry > 0 && daysUntilExpiry <= 7;
  const isUrgent = daysUntilExpiry > 7 && daysUntilExpiry <= 30;

  const getBgColor = () => {
    if (isExpired) return 'bg-gray-50 dark:bg-gray-800/50';
    if (isVeryUrgent) return 'bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-900/30';
    if (isUrgent) return 'bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-900/20 dark:to-amber-900/30';
    return 'bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-900/30';
  };

  const getIconColor = () => {
    if (isExpired) return 'text-gray-400';
    if (isVeryUrgent) return 'text-red-600 dark:text-red-400';
    if (isUrgent) return 'text-amber-600 dark:text-amber-400';
    return 'text-green-600 dark:text-green-400';
  };

  const getTextColor = () => {
    if (isExpired) return 'text-gray-500 dark:text-gray-400';
    if (isVeryUrgent) return 'text-red-600 dark:text-red-400';
    if (isUrgent) return 'text-amber-600 dark:text-amber-400';
    return 'text-green-600 dark:text-green-400';
  };

  const getDaysText = () => {
    if (isExpired) return 'Expired';
    if (daysUntilExpiry === 0) return 'Expires today!';
    if (daysUntilExpiry === 1) return '1 day left';
    return `${daysUntilExpiry} days left`;
  };

  return (
    <button
      onClick={onClick}
      className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-all group w-full text-left"
    >
      {/* Icon */}
      <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${getBgColor()} group-hover:scale-110 transition-transform`}>
        <ShieldCheck className={`h-6 w-6 ${getIconColor()}`} />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
          {warranty.product_name || 'Warranty'}
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-400 capitalize mt-0.5">
          {warranty.status || 'active'}
        </p>
      </div>

      {/* Days Remaining */}
      <div className="flex items-center gap-2">
        {(isUrgent || isVeryUrgent) && !isExpired && (
          <AlertTriangle className={`h-4 w-4 ${getIconColor()}`} />
        )}
        <span className={`text-xs font-bold ${getTextColor()}`}>
          {getDaysText()}
        </span>
        <ChevronRight className="h-4 w-4 text-gray-400 group-hover:text-[#FF3B30] group-hover:translate-x-1 transition-all" />
      </div>
    </button>
  );
}

