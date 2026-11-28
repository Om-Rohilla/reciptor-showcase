'use client';

import { formatCurrency } from '@/lib/currency';

interface CategoryData {
  name: string;
  value: number;
  color: string;
}

interface CategoryBreakdownProps {
  categories: CategoryData[];
  totalSpending: number;
  currency: string;
}

const CATEGORY_COLORS = [
  '#FF3B30', // Red
  '#007AFF', // Blue
  '#34C759', // Green
  '#FF9500', // Orange
  '#AF52DE', // Purple
  '#FF2D55', // Pink
  '#5856D6', // Indigo
  '#00C7BE', // Teal
];

export function CategoryBreakdown({ categories, totalSpending, currency }: CategoryBreakdownProps) {
  return (
    <div className="space-y-4">
      {categories.map((category, index) => {
        const percentage = totalSpending > 0 
          ? ((category.value / totalSpending) * 100).toFixed(1) 
          : '0';
        const color = CATEGORY_COLORS[index % CATEGORY_COLORS.length];

        return (
          <div key={category.name} className="space-y-2">
            {/* Category Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: color }}
                />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {category.name}
                </span>
              </div>
              <span className="text-sm font-semibold text-gray-900 dark:text-white">
                {percentage}%
              </span>
            </div>

            {/* Progress Bar and Amount */}
            <div className="flex items-center gap-2">
              <div className="flex-1 h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500 ease-out"
                  style={{
                    width: `${percentage}%`,
                    backgroundColor: color,
                  }}
                />
              </div>
              <span className="text-xs text-gray-500 dark:text-gray-400 min-w-[70px] text-right font-medium">
                {formatCurrency(category.value, currency)}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

