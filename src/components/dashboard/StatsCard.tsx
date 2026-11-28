'use client';

import { LucideIcon, TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface StatsCardProps {
  label: string;
  value: string | number;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
  icon: LucideIcon;
  color: string;
  iconBgColor: string;
  onClick?: () => void;
}

export function StatsCard({
  label,
  value,
  change,
  trend = 'neutral',
  icon: Icon,
  color,
  iconBgColor,
  onClick,
}: StatsCardProps) {
  return (
    <button
      onClick={onClick}
      className="relative overflow-hidden rounded-xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm transition-all hover:shadow-md hover:scale-[1.02] active:scale-[0.98] text-left w-full"
    >
      {/* Icon and Trend Indicator */}
      <div className="flex items-center justify-between mb-4">
        <div className={`rounded-lg ${iconBgColor} p-3`}>
          <Icon className={`h-6 w-6 ${color}`} />
        </div>
        {trend !== 'neutral' && (
          <div className={`flex items-center gap-1 ${
            trend === 'up' 
              ? 'text-green-600 dark:text-green-400' 
              : 'text-red-600 dark:text-red-400'
          }`}>
            {trend === 'up' ? (
              <TrendingUp className="h-5 w-5" />
            ) : (
              <TrendingDown className="h-5 w-5" />
            )}
          </div>
        )}
        {trend === 'neutral' && (
          <Minus className="h-5 w-5 text-gray-400" />
        )}
      </div>

      {/* Label */}
      <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
        {label}
      </h3>

      {/* Value */}
      <div className="flex items-baseline gap-2 mb-2">
        <span className="text-3xl font-bold text-gray-900 dark:text-white">
          {value}
        </span>
      </div>

      {/* Change Text */}
      {change && (
        <p className={`text-xs font-medium ${
          trend === 'up' 
            ? 'text-green-600 dark:text-green-400' 
            : trend === 'down'
            ? 'text-red-600 dark:text-red-400'
            : 'text-gray-500 dark:text-gray-400'
        }`}>
          {change}
        </p>
      )}

      {/* Hover Effect Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent to-transparent hover:from-gray-50/50 hover:to-transparent dark:hover:from-gray-800/50 pointer-events-none transition-all" />
    </button>
  );
}

