'use client';

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  DollarSign, 
  TrendingUp, 
  Receipt, 
  Calendar,
  Download,
  Printer,
  RefreshCw,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import { SpendingChart } from '@/components/analytics/SpendingChart';
import { CategoryPie } from '@/components/analytics/CategoryPie';
import { SavingsLine } from '@/components/analytics/SavingsLine';
import type { TimePeriod } from '@/types/analytics';
import { useSidebar } from '@/components/providers/SidebarProvider';
import { useUser } from '@/hooks/useAuth';
import { useReceipts } from '@/hooks/useReceipts';
import { useCurrency } from '@/hooks/useCurrency';
import { formatCurrency, convertCurrency } from '@/lib/currency';

const periodMonths: Record<TimePeriod, number> = {
  '1M': 1, '3M': 3, '6M': 6, '1Y': 12, 'All': 120,
};

export default function AnalyticsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState<TimePeriod>('6M');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const { width: sidebarWidth } = useSidebar();
  const { user } = useUser();
  const { data: allReceipts = [], isLoading, refetch } = useReceipts(user?.id || '', 500);
  const { currency } = useCurrency();

  const mainContentStyle = {
    marginLeft: `${sidebarWidth}px`,
    width: `calc(100% - ${sidebarWidth}px)`,
  };

  const filteredReceipts = useMemo(() => {
    const months = periodMonths[selectedPeriod];
    const cutoff = new Date();
    cutoff.setMonth(cutoff.getMonth() - months);
    return allReceipts.filter(r => new Date(r.purchase_date || r.created_at) >= cutoff);
  }, [allReceipts, selectedPeriod]);

  const totalSpending = useMemo(() => 
    filteredReceipts.reduce((sum, r) => sum + convertCurrency(r.total_amount || 0, r.currency || 'USD', currency), 0),
    [filteredReceipts, currency]
  );

  const now = useMemo(() => new Date(), []);

  const thisMonthSpending = useMemo(() => {
    const start = new Date(now.getFullYear(), now.getMonth(), 1);
    return allReceipts
      .filter(r => new Date(r.purchase_date || r.created_at) >= start)
      .reduce((sum, r) => sum + convertCurrency(r.total_amount || 0, r.currency || 'USD', currency), 0);
  }, [allReceipts, currency, now]);

  const lastMonthSpending = useMemo(() => {
    const start = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const end = new Date(now.getFullYear(), now.getMonth(), 0);
    return allReceipts
      .filter(r => { const d = new Date(r.purchase_date || r.created_at); return d >= start && d <= end; })
      .reduce((sum, r) => sum + convertCurrency(r.total_amount || 0, r.currency || 'USD', currency), 0);
  }, [allReceipts, currency, now]);

  const spendingChange = lastMonthSpending > 0
    ? Math.round((thisMonthSpending - lastMonthSpending) / lastMonthSpending * 100)
    : 0;

  const avgPerMonth = useMemo(() => {
    const months = periodMonths[selectedPeriod];
    return months > 0 ? totalSpending / Math.min(months, allReceipts.length > 0 ? months : 1) : 0;
  }, [totalSpending, selectedPeriod, allReceipts.length]);

  const monthlySpending = useMemo(() => {
    const months = periodMonths[selectedPeriod];
    const result: { month: string; amount: number; transactions: number }[] = [];
    for (let i = months - 1; i >= 0; i--) {
      const d = new Date();
      d.setMonth(d.getMonth() - i);
      const start = new Date(d.getFullYear(), d.getMonth(), 1);
      const end = new Date(d.getFullYear(), d.getMonth() + 1, 0);
      const monthReceipts = allReceipts.filter(r => {
        const rd = new Date(r.purchase_date || r.created_at);
        return rd >= start && rd <= end;
      });
      result.push({
        month: start.toLocaleDateString('en-US', { month: 'short' }),
        amount: monthReceipts.reduce((sum, r) => sum + convertCurrency(r.total_amount || 0, r.currency || 'USD', currency), 0),
        transactions: monthReceipts.length,
      });
    }
    return result;
  }, [allReceipts, selectedPeriod, currency]);

  const categorySpending = useMemo(() => {
    const COLORS = ['#FF3B30', '#34C759', '#FF9500', '#007AFF', '#AF52DE', '#FF2D55', '#5856D6'];
    const breakdown: Record<string, number> = {};
    filteredReceipts.forEach(r => {
      const cat = r.category || 'Other';
      breakdown[cat] = (breakdown[cat] || 0) + convertCurrency(r.total_amount || 0, r.currency || 'USD', currency);
    });
    const total = Object.values(breakdown).reduce((s, v) => s + v, 0) || 1;
    return Object.entries(breakdown)
      .map(([category, amount], i) => ({
        category,
        amount: Math.round(amount),
        color: COLORS[i % COLORS.length],
        percentage: Math.round((amount / total) * 100),
      }))
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 6);
  }, [filteredReceipts, currency]);

  const monthlySavings = useMemo(() => {
    const months = periodMonths[selectedPeriod];
    const result: { month: string; amount: number; target: number }[] = [];
    const avgTarget = avgPerMonth * 0.8;
    for (let i = months - 1; i >= 0; i--) {
      const d = new Date();
      d.setMonth(d.getMonth() - i);
      const start = new Date(d.getFullYear(), d.getMonth(), 1);
      const end = new Date(d.getFullYear(), d.getMonth() + 1, 0);
      const spent = allReceipts
        .filter(r => { const rd = new Date(r.purchase_date || r.created_at); return rd >= start && rd <= end; })
        .reduce((sum, r) => sum + convertCurrency(r.total_amount || 0, r.currency || 'USD', currency), 0);
      result.push({
        month: start.toLocaleDateString('en-US', { month: 'short' }),
        amount: Math.max(0, Math.round(avgTarget - spent)),
        target: Math.round(avgTarget),
      });
    }
    return result;
  }, [allReceipts, selectedPeriod, currency, avgPerMonth]);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await refetch();
    setIsRefreshing(false);
  };

  const handleExport = () => {
    const csvContent = [
      'Month,Amount,Transactions',
      ...monthlySpending.map(row => `${row.month},${row.amount},${row.transactions}`)
    ].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `analytics_${selectedPeriod}_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const metrics = [
    {
      label: 'Total Spend',
      value: formatCurrency(totalSpending, currency),
      change: spendingChange,
      trend: spendingChange >= 0 ? 'up' as const : 'down' as const,
      icon: DollarSign,
      description: 'vs last month',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
    },
    {
      label: 'This Month',
      value: formatCurrency(thisMonthSpending, currency),
      change: spendingChange,
      trend: spendingChange >= 0 ? 'up' as const : 'down' as const,
      icon: TrendingUp,
      description: 'current month total',
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
    },
    {
      label: 'Receipts',
      value: filteredReceipts.length.toString(),
      change: 0,
      trend: 'up' as const,
      icon: Receipt,
      description: `in last ${selectedPeriod}`,
      color: 'text-amber-600',
      bgColor: 'bg-amber-50 dark:bg-amber-900/20',
    },
    {
      label: 'Avg per Month',
      value: formatCurrency(avgPerMonth, currency),
      change: 0,
      trend: 'up' as const,
      icon: Calendar,
      description: 'monthly average',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
    },
  ];

  if (isLoading) return null;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900" style={mainContentStyle}>
      <div className="p-6 max-w-[1400px] mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">Analytics Dashboard</h1>
              <p className="text-sm text-gray-500">Track your spending patterns and financial insights</p>
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={handleRefresh}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg text-sm transition-all"
                disabled={isRefreshing}
              >
                <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                Refresh
              </button>
              <button 
                onClick={() => window.print()}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg text-sm"
              >
                <Printer className="w-4 h-4" />
                Print
              </button>
              <button 
                onClick={handleExport}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-[#FF3B30] text-white rounded-lg text-sm hover:bg-[#FF3B30]/90 transition-colors"
              >
                <Download className="w-4 h-4" />
                Export
              </button>
            </div>
          </div>

          {/* Time Period Selector */}
          <div className="flex gap-2 bg-white dark:bg-gray-800 p-1 rounded-lg shadow-sm w-fit">
            {(['1M', '3M', '6M', '1Y', 'All'] as TimePeriod[]).map((period) => (
              <button
                key={period}
                onClick={() => setSelectedPeriod(period)}
                className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${
                  selectedPeriod === period
                    ? 'bg-[#FF3B30] text-white'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                {period}
              </button>
            ))}
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`${metric.bgColor} rounded-xl p-4 border border-gray-100 dark:border-gray-800`}
            >
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm text-gray-500">{metric.label}</p>
                  <div className="flex items-baseline gap-2">
                    <p className="text-2xl font-semibold text-gray-900 dark:text-white">{metric.value}</p>
                    {metric.change !== 0 && (
                      <span className={`text-sm font-medium ${metric.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                        {metric.trend === 'up' ? <ArrowUpRight className="w-4 h-4 inline" /> : <ArrowDownRight className="w-4 h-4 inline" />}
                        {Math.abs(metric.change)}%
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-500">{metric.description}</p>
                </div>
                <div className={`p-3 rounded-full ${metric.color} bg-white/80 dark:bg-gray-800/80`}>
                  <metric.icon className="w-5 h-5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-sm"
          >
            <div className="p-4 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-lg font-medium text-gray-900 dark:text-white">Monthly Spending</h2>
              <p className="text-sm text-gray-500">Track your monthly expenses in {currency}</p>
            </div>
            <div className="p-4 h-[300px]">
              <SpendingChart
                data={monthlySpending}
                period={selectedPeriod}
                isLoading={false}
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-sm"
          >
            <div className="p-4 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-lg font-medium text-gray-900 dark:text-white">Spending by Category</h2>
              <p className="text-sm text-gray-500">Your expense distribution</p>
            </div>
            <div className="p-4 h-[300px]">
              <CategoryPie
                data={categorySpending}
                isLoading={false}
              />
            </div>
            <div className="px-4 pb-4">
              <div className="space-y-2">
                {categorySpending.map((category) => (
                  <div key={category.category} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: category.color }} />
                      <span className="text-sm text-gray-600 dark:text-gray-400">{category.category}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(category.amount, currency)}</span>
                      <span className="text-xs text-gray-500">{category.percentage}%</span>
                    </div>
                  </div>
                ))}
                {categorySpending.length === 0 && (
                  <p className="text-sm text-gray-500 text-center py-4">No spending data for this period</p>
                )}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Savings Trend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-sm"
        >
          <div className="p-4 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-medium text-gray-900 dark:text-white">Spending vs Average</h2>
            <p className="text-sm text-gray-500">Your savings compared to your average spending</p>
          </div>
          <div className="p-4 h-[300px]">
            <SavingsLine
              data={monthlySavings}
              period={selectedPeriod}
              isLoading={false}
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
