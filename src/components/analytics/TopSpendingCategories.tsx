'use client';

import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface TopSpendingCategoriesProps {
  categories: Array<{
    category: string;
    amount: number;
    color: string;
    icon: LucideIcon;
    percentage: number;
  }>;
}

export function TopSpendingCategories({ categories }: TopSpendingCategoriesProps) {
  return (
    <div className="space-y-4">
      {categories.map((category, index) => (
        <motion.div
          key={category.category}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          className="relative"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <div 
                className="p-2 rounded-lg"
                style={{ backgroundColor: `${category.color}20` }}
              >
                <category.icon 
                  className="w-5 h-5"
                  style={{ color: category.color }}
                />
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-900 dark:text-white">
                  {category.category}
                </h3>
                <p className="text-xs text-gray-500">
                  {category.percentage}% of total spending
                </p>
              </div>
            </div>
            <span className="text-sm font-medium text-gray-900 dark:text-white">
              ₹{category.amount.toLocaleString()}
            </span>
          </div>
          <div className="h-2 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${category.percentage}%` }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="h-full rounded-full"
              style={{ backgroundColor: category.color }}
            />
          </div>
        </motion.div>
      ))}
    </div>
  );
} 