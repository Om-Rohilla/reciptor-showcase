import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import type { Metric } from '@/types/analytics';

interface MetricsGridProps {
  metrics: Metric[];
}

export const MetricsGrid = ({ metrics }: MetricsGridProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {metrics.map((metric, index) => (
        <motion.div
          key={metric.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm"
        >
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                {metric.label}
              </p>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
                {metric.value}
              </h3>
            </div>
            <div className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg">
              <metric.icon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </div>
          </div>

          <div className="flex items-center mt-4">
            {metric.change >= 0 ? (
              <ArrowUpRight className="w-4 h-4 text-green-500" />
            ) : (
              <ArrowDownRight className="w-4 h-4 text-red-500" />
            )}
            <span
              className={`text-sm font-medium ml-1 ${
                metric.change >= 0 ? 'text-green-500' : 'text-red-500'
              }`}
            >
              {Math.abs(metric.change)}%
            </span>
            <span className="text-sm text-gray-600 dark:text-gray-400 ml-2">
              vs last period
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}; 