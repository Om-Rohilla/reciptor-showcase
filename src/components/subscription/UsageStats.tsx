import { motion } from 'framer-motion';
import { Receipt, Shield, Bot } from 'lucide-react';
import type { MonthlyUsage } from '@/types/subscription';

interface UsageStatsProps {
  monthlyStats: MonthlyUsage;
}

const StatCard = ({ 
  icon: Icon, 
  label, 
  value, 
  bgColor, 
  textColor 
}: { 
  icon: any; 
  label: string; 
  value: number | undefined; 
  bgColor: string; 
  textColor: string; 
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    whileHover={{ scale: 1.02 }}
    className={`${bgColor} rounded-xl p-6 flex items-center justify-between`}
  >
    <div>
      <p className={`text-sm font-medium ${textColor}`}>{label}</p>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className={`text-2xl font-bold ${textColor} mt-1`}
      >
        {value}
      </motion.p>
    </div>
    <div className={`p-3 rounded-lg ${textColor} bg-opacity-10`}>
      <Icon className="w-6 h-6" />
    </div>
  </motion.div>
);

export const UsageStats = ({ monthlyStats }: UsageStatsProps) => {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        Usage This Month
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          icon={Receipt}
          label="Receipts Processed"
          value={monthlyStats.receiptsProcessed}
          bgColor="bg-blue-50 dark:bg-blue-900/20"
          textColor="text-blue-700 dark:text-blue-300"
        />
        <StatCard
          icon={Shield}
          label="Warranties Added"
          value={monthlyStats.warrantiesAdded}
          bgColor="bg-green-50 dark:bg-green-900/20"
          textColor="text-green-700 dark:text-green-300"
        />
        <StatCard
          icon={Bot}
          label="AI Assists"
          value={monthlyStats.aiAssists}
          bgColor="bg-purple-50 dark:bg-purple-900/20"
          textColor="text-purple-700 dark:text-purple-300"
        />
      </div>
    </div>
  );
}; 
