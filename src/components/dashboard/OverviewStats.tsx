'use client';

import { Receipt, Shield, AlertCircle, Package, TrendingUp, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color: string;
  iconBgColor: string;
  iconColor: string;
  subtext?: string;
  subtextIcon?: React.ReactNode;
  index: number;
}

export const StatCard = ({ 
  title, 
  value, 
  icon, 
  color, 
  iconBgColor, 
  iconColor, 
  subtext, 
  subtextIcon,
  index
}: StatCardProps) => {
  return (
    <motion.div 
      className={`bg-white rounded-xl border border-gray-100 hover:border-gray-200 shadow-sm hover:shadow transition-all duration-300`}
      whileHover={{ y: -5, scale: 1.02 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
    >
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-base font-medium text-gray-600">{title}</h3>
          <div className={`p-2 rounded-lg ${iconBgColor}`}>
            {icon}
          </div>
        </div>
        
        <div className="flex items-baseline">
          <h2 className={`text-2xl font-bold ${color}`}>{value}</h2>
        </div>
        
        {subtext && (
          <div className="mt-2 flex items-center text-xs font-medium">
            {subtextIcon}
            <span className="text-gray-500 ml-1">{subtext}</span>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export const OverviewStats = () => {
  // In a real app, this data would come from an API
  const stats = [
    {
      title: "Total Receipts",
      value: 24,
      icon: <Receipt size={20} className="text-[#FF3B30]" />,
      color: "text-gray-800",
      iconBgColor: "bg-red-50",
      iconColor: "text-[#FF3B30]",
      subtext: "Updated today",
      subtextIcon: <Clock size={12} className="text-gray-400" />
    },
    {
      title: "Active Warranties",
      value: 12,
      icon: <Shield size={20} className="text-teal-600" />,
      color: "text-gray-800",
      iconBgColor: "bg-teal-50",
      iconColor: "text-teal-600",
      subtext: "From 5 retailers",
      subtextIcon: <TrendingUp size={12} className="text-teal-500" />
    },
    {
      title: "Warranties Expiring Soon",
      value: 3,
      icon: <AlertCircle size={20} className="text-amber-600" />,
      color: "text-gray-800",
      iconBgColor: "bg-amber-50",
      iconColor: "text-amber-600",
      subtext: "Within 30 days",
      subtextIcon: <Clock size={12} className="text-amber-500" />
    },
    {
      title: "Registered Products",
      value: 18,
      icon: <Package size={20} className="text-blue-600" />,
      color: "text-gray-800",
      iconBgColor: "bg-blue-50",
      iconColor: "text-blue-600",
      subtext: "Across 6 categories",
      subtextIcon: <TrendingUp size={12} className="text-blue-500" />
    }
  ];

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl font-semibold text-gray-800">Overview</h2>
        <div className="text-xs bg-gray-100 px-3 py-1.5 rounded-full text-gray-500 font-medium">
          Last 30 days
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((stat, index) => (
          <StatCard
            key={index}
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
            color={stat.color}
            iconBgColor={stat.iconBgColor}
            iconColor={stat.iconColor}
            subtext={stat.subtext}
            subtextIcon={stat.subtextIcon}
            index={index}
          />
        ))}
      </div>
    </div>
  );
};

export default OverviewStats; 