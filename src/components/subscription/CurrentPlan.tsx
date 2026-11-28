import { motion } from 'framer-motion';
import type { Plan, UsageMetrics } from '@/types/subscription';

interface CurrentPlanProps {
  plan: Plan;
  usage: UsageMetrics;
}

export const CurrentPlan = ({ plan, usage }: CurrentPlanProps) => {
  const formatUsage = (used: number, total: number) => {
    return `${used}/${total}`;
  };

  const calculatePercentage = (used: number, total: number) => {
    return Math.min((used / total) * 100, 100);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-r from-[#FF3B30] to-[#FF6B5B] text-white rounded-2xl p-8"
    >
      <div className="flex justify-between items-start mb-8">
        <div>
          <h2 className="text-2xl font-bold mb-2">{plan.name}</h2>
          <div className="flex items-baseline">
            <span className="text-4xl font-bold">
              {plan.currency === 'USD' ? '₹' : ''}
              {plan.price}
            </span>
            <span className="ml-2 text-white/80">/{plan.interval}</span>
          </div>
        </div>
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-4 py-2 bg-white/20 rounded-lg cursor-pointer hover:bg-white/30 transition-colors"
        >
          Manage Plan
        </motion.div>
      </div>

      <div className="space-y-6">
        <div>
          <div className="flex justify-between mb-2">
            <span className="text-sm text-white/80">Receipts Used</span>
            <span className="text-sm font-medium">
              {formatUsage(usage.receipts.used, usage.receipts.total)}
            </span>
          </div>
          <div className="bg-white/20 rounded-full h-2 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${calculatePercentage(usage.receipts.used, usage.receipts.total)}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="bg-white rounded-full h-full"
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between mb-2">
            <span className="text-sm text-white/80">Storage Used</span>
            <span className="text-sm font-medium">
              {formatUsage(usage.storage.used, usage.storage.total)} GB
            </span>
          </div>
          <div className="bg-white/20 rounded-full h-2 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${calculatePercentage(usage.storage.used, usage.storage.total)}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className={`h-full rounded-full ${
                usage.storage.used > usage.storage.total ? 'bg-yellow-300' : 'bg-white'
              }`}
            />
          </div>
          {usage.storage.used > usage.storage.total && (
            <p className="text-sm text-yellow-300 mt-2">
              Storage limit exceeded. Consider upgrading your plan.
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}; 
 