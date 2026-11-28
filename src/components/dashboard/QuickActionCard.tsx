'use client';

import { LucideIcon, ArrowUpRight } from 'lucide-react';

interface QuickActionCardProps {
  label: string;
  description: string;
  icon: LucideIcon;
  color: string;
  onClick: () => void;
}

export function QuickActionCard({
  label,
  description,
  icon: Icon,
  color,
  onClick,
}: QuickActionCardProps) {
  return (
    <button
      onClick={onClick}
      className="group relative overflow-hidden rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm transition-all hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] text-left w-full"
    >
      <div className="flex items-start gap-4">
        {/* Icon */}
        <div className={`rounded-lg bg-gradient-to-r ${color} p-3 text-white shadow-lg`}>
          <Icon className="h-6 w-6" />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
            {label}
          </h3>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {description}
          </p>
        </div>

        {/* Arrow */}
        <ArrowUpRight className="h-5 w-5 text-gray-400 group-hover:text-[#FF3B30] transition-colors flex-shrink-0" />
      </div>

      {/* Hover Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent to-transparent group-hover:from-gray-50/50 group-hover:to-transparent dark:group-hover:from-gray-800/50 pointer-events-none transition-all" />
    </button>
  );
}

