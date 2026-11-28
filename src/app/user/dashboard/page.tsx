'use client';

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import { useUser } from '@/hooks/useAuth';
import { useCurrency } from '@/hooks/useCurrency';
import {
  BarChart3,
  DollarSign,
  Download,
  Receipt,
  Upload,
  AlertTriangle,
  ShieldCheck,
  Zap,
  CheckCircle,
  PieChart,
  Bell,
  Search,
  TrendingUp,
  Calendar,
  FileText,
  Target,
} from 'lucide-react';
import { useProfile } from '@/hooks/useProfile';
import { useReceipts } from '@/hooks/useReceipts';
import { useWarranties, useExpiringWarranties } from '@/hooks/useWarranties';
import { UserMenu } from '@/components/dashboard/UserMenu';
import { CurrencySelector } from '@/components/dashboard/CurrencySelector';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { QuickActionCard } from '@/components/dashboard/QuickActionCard';
import { CategoryBreakdown } from '@/components/dashboard/CategoryBreakdown';
import { RecentReceiptCard } from '@/components/dashboard/RecentReceiptCard';
import { WarrantyCard } from '@/components/dashboard/WarrantyCard';
import { formatCurrency, convertCurrency } from '@/lib/currency';

const SpendingChart = dynamic(
  () => import('@/components/dashboard/SpendingChart').then(mod => ({ default: mod.SpendingChart })),
  { ssr: false, loading: () => <div className="h-64 animate-pulse bg-gray-100 dark:bg-gray-800 rounded-lg" /> }
);

export default function UserDashboardPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();
  const { user } = useUser();
  const { currency, changeCurrency } = useCurrency();

  const { data: profile, isLoading: profileLoading } = useProfile(user?.id || '');
  const { data: allReceipts = [], isLoading: allReceiptsLoading } = useReceipts(user?.id || '', 500);
  const { data: allWarranties = [], isLoading: warrantiesLoading } = useWarranties(user?.id || '');
  const { data: expiringWarranties = [], isLoading: expiringLoading } = useExpiringWarranties(user?.id || '');

  const recentReceipts = useMemo(() => allReceipts.slice(0, 5), [allReceipts]);
  const isLoading = profileLoading || allReceiptsLoading || warrantiesLoading || expiringLoading;

  // ==================== DATA CALCULATIONS ====================
  
  // Convert all receipt amounts to selected currency and calculate totals
  const totalSpending = useMemo(() => {
    return allReceipts.reduce((sum, receipt) => {
      const converted = convertCurrency(
        receipt.total_amount || 0,
        receipt.currency || 'USD',
        currency
      );
      return sum + converted;
    }, 0);
  }, [allReceipts, currency]);

  const activeWarranties = allWarranties.filter(w => w.status === 'active').length;

  const now = useMemo(() => new Date(), []);
  const { thisMonthStart, lastMonthStart, lastMonthEnd } = useMemo(() => ({
    thisMonthStart: new Date(now.getFullYear(), now.getMonth(), 1),
    lastMonthStart: new Date(now.getFullYear(), now.getMonth() - 1, 1),
    lastMonthEnd: new Date(now.getFullYear(), now.getMonth(), 0),
  }), [now]);

  const thisMonthSpending = useMemo(() => {
    return allReceipts
      .filter(r => new Date(r.purchase_date || r.created_at) >= thisMonthStart)
      .reduce((sum, r) => sum + convertCurrency(r.total_amount || 0, r.currency || 'USD', currency), 0);
  }, [allReceipts, currency, thisMonthStart]);

  const lastMonthSpending = useMemo(() => {
    return allReceipts
      .filter(r => {
        const date = new Date(r.purchase_date || r.created_at);
        return date >= lastMonthStart && date <= lastMonthEnd;
      })
      .reduce((sum, r) => sum + convertCurrency(r.total_amount || 0, r.currency || 'USD', currency), 0);
  }, [allReceipts, currency, lastMonthStart, lastMonthEnd]);

  const spendingGrowth = lastMonthSpending > 0 
    ? ((thisMonthSpending - lastMonthSpending) / lastMonthSpending * 100).toFixed(1)
    : '0';

  // Generate spending data for last 7 days
  const spendingData = useMemo(() => {
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - (6 - i));
      return date;
    });

    return last7Days.map(date => {
      const dayReceipts = allReceipts.filter(r => {
        const receiptDate = new Date(r.purchase_date || r.created_at);
        return receiptDate.toDateString() === date.toDateString();
      });

      const daySpending = dayReceipts.reduce((sum, r) => {
        return sum + convertCurrency(r.total_amount || 0, r.currency || 'USD', currency);
      }, 0);

      return {
        day: date.toLocaleDateString('en-US', { weekday: 'short' }),
        spending: daySpending,
      };
    });
  }, [allReceipts, currency]);

  // Calculate category breakdown with currency conversion
  const categoryData = useMemo(() => {
    const categoryBreakdown = allReceipts.reduce((acc: any, receipt) => {
      const category = receipt.category || 'Other';
      const converted = convertCurrency(
        receipt.total_amount || 0,
        receipt.currency || 'USD',
        currency
      );
      
      if (!acc[category]) {
        acc[category] = 0;
      }
      acc[category] += converted;
      return acc;
    }, {});

    const CATEGORY_COLORS = ['#FF3B30', '#007AFF', '#34C759', '#FF9500', '#AF52DE', '#FF2D55', '#5856D6', '#00C7BE'];

    return Object.entries(categoryBreakdown)
      .map(([name, value], index) => ({
        name,
        value: value as number,
        color: CATEGORY_COLORS[index % CATEGORY_COLORS.length],
      }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 5);
  }, [allReceipts, currency]);

  const avgTransaction = allReceipts.length > 0 ? totalSpending / allReceipts.length : 0;

  const { receiptsGrowth } = useMemo(() => {
    const thisMonth = allReceipts.filter(r => new Date(r.purchase_date || r.created_at) >= thisMonthStart).length;
    const lastMonth = allReceipts.filter(r => {
      const date = new Date(r.purchase_date || r.created_at);
      return date >= lastMonthStart && date <= lastMonthEnd;
    }).length;
    return {
      thisMonthReceipts: thisMonth,
      lastMonthReceipts: lastMonth,
      receiptsGrowth: lastMonth > 0 ? ((thisMonth - lastMonth) / lastMonth * 100).toFixed(1) : '0',
    };
  }, [allReceipts, thisMonthStart, lastMonthStart, lastMonthEnd]);

  // ==================== STATS DATA ====================

  const statsData = [
    {
      label: 'Total Spending',
      value: formatCurrency(totalSpending, currency),
      change: `${Number(spendingGrowth) >= 0 ? '+' : ''}${spendingGrowth}% vs last month`,
      trend: Number(spendingGrowth) >= 0 ? 'up' as const : 'down' as const,
      icon: DollarSign,
      color: 'text-[#FF3B30]',
      iconBgColor: 'bg-red-50 dark:bg-red-900/20',
      onClick: () => router.push('/user/analytics'),
    },
    {
      label: 'Total Receipts',
      value: allReceipts.length.toString(),
      change: `${Number(receiptsGrowth) >= 0 ? '+' : ''}${receiptsGrowth}% from last month`,
      trend: Number(receiptsGrowth) >= 0 ? 'up' as const : 'down' as const,
      icon: Receipt,
      color: 'text-blue-600',
      iconBgColor: 'bg-blue-50 dark:bg-blue-900/30',
      onClick: () => router.push('/user/receipts'),
    },
    {
      label: 'Active Warranties',
      value: activeWarranties.toString(),
      change: `${allWarranties.length} total warranties`,
      trend: 'neutral' as const,
      icon: ShieldCheck,
      color: 'text-green-600',
      iconBgColor: 'bg-green-50 dark:bg-green-900/30',
      onClick: () => router.push('/user/warranties'),
    },
    {
      label: 'Expiring Soon',
      value: expiringWarranties.length.toString(),
      change: expiringWarranties.length > 0 ? 'Action required!' : 'All warranties valid',
      trend: expiringWarranties.length > 0 ? 'down' as const : 'up' as const,
      icon: AlertTriangle,
      color: 'text-amber-600',
      iconBgColor: 'bg-amber-50 dark:bg-amber-900/30',
      onClick: () => router.push('/user/warranties'),
    },
  ];

  // ==================== QUICK ACTIONS ====================

  const quickActions = [
    {
      label: 'Upload Receipt',
      icon: Upload,
      href: '/user/receipts',
      description: 'Scan or add new receipt',
      color: 'from-[#FF3B30] to-[#FF6B5B]',
    },
    {
      label: 'View Analytics',
      icon: BarChart3,
      href: '/user/analytics',
      description: 'Track spending insights',
      color: 'from-blue-500 to-blue-600',
    },
    {
      label: 'Manage Warranties',
      icon: ShieldCheck,
      href: '/user/warranties',
      description: 'View all warranties',
      color: 'from-green-500 to-green-600',
    },
    {
      label: 'Export Data',
      icon: Download,
      href: 'EXPORT',
      description: 'Download your data',
      color: 'from-purple-500 to-purple-600',
    },
  ];

  // Show loading.tsx while loading
  if (isLoading) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900" style={{ marginLeft: '180px' }}>
      <div className="p-6 max-w-[1400px] mx-auto space-y-6">
        {/* ==================== HEADER ==================== */}
        <div className="flex items-center justify-between">
          {/* Search Bar */}
          <div className="flex-1 max-w-xl">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search receipts, warranties, categories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF3B30]/20 focus:border-[#FF3B30]/30 transition-all"
              />
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* Currency Selector */}
            <CurrencySelector value={currency} onChange={changeCurrency} />

            {/* Notifications */}
            <button
              onClick={() => router.push('/user/warranties')}
              className="relative p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
              title={expiringWarranties.length > 0 ? `${expiringWarranties.length} warranties expiring soon` : 'No notifications'}
            >
              <Bell className="h-5 w-5" />
              {expiringWarranties && expiringWarranties.length > 0 && (
                <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-[#FF3B30] animate-pulse"></span>
              )}
            </button>

            {/* User Menu */}
            <UserMenu />
          </div>
        </div>

        {/* ==================== WELCOME HEADER ==================== */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Welcome back, {profile?.name || 'User'}! 👋
            </h1>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              {now.toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </div>
          <button
            onClick={() => router.push('/user/receipts')}
            className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#FF3B30] to-[#FF6B5B] px-6 py-3 text-white font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <Upload className="h-5 w-5" />
            Upload Receipt
          </button>
        </div>

        {/* ==================== STATS GRID ==================== */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {statsData.map((stat, _index) => (
            <StatsCard
              key={stat.label}
              label={stat.label}
              value={stat.value}
              change={stat.change}
              trend={stat.trend}
              icon={stat.icon}
              color={stat.color}
              iconBgColor={stat.iconBgColor}
              onClick={stat.onClick}
            />
          ))}
        </div>

        {/* ==================== QUICK ACTIONS ==================== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action) => (
            <QuickActionCard
              key={action.label}
              label={action.label}
              description={action.description}
              icon={action.icon}
              color={action.color}
              onClick={() => {
                if (action.href === 'EXPORT') {
                  const csvContent = [
                    ['Store', 'Amount', 'Currency', 'Date', 'Category'].join(','),
                    ...allReceipts.map(r =>
                      [r.store_name, r.total_amount, r.currency || 'USD', r.purchase_date, r.category || ''].join(',')
                    )
                  ].join('\n');
                  const blob = new Blob([csvContent], { type: 'text/csv' });
                  const url = window.URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `reciptor_export_${new Date().toISOString().split('T')[0]}.csv`;
                  a.click();
                  window.URL.revokeObjectURL(url);
                } else {
                  router.push(action.href);
                }
              }}
            />
          ))}
        </div>

        {/* ==================== SPENDING CHART & CATEGORY BREAKDOWN ==================== */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Spending Overview Chart */}
          <div className="lg:col-span-2 rounded-xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Spending Trend
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Last 7 days spending in {currency}
                </p>
              </div>
              <button
                onClick={() => router.push('/user/analytics')}
                className="text-sm font-medium text-[#FF3B30] hover:underline flex items-center gap-1 transition-all hover:gap-2"
              >
                View Analytics
                <TrendingUp className="h-4 w-4" />
              </button>
            </div>
            <SpendingChart data={spendingData} currency={currency} />
          </div>

          {/* Category Breakdown */}
          <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Top Categories
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Spending breakdown
                </p>
              </div>
              <PieChart className="h-5 w-5 text-gray-400" />
            </div>
            {categoryData.length > 0 ? (
              <CategoryBreakdown
                categories={categoryData}
                totalSpending={totalSpending}
                currency={currency}
              />
            ) : (
              <div className="text-center py-12">
                <PieChart className="h-12 w-12 mx-auto text-gray-400 mb-3 opacity-50" />
                <p className="text-sm text-gray-500 dark:text-gray-400">No category data yet</p>
                <p className="text-xs text-gray-400 mt-1">Start uploading receipts</p>
              </div>
            )}
          </div>
        </div>

        {/* ==================== RECENT ACTIVITY ==================== */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Receipts */}
          <div className="rounded-xl border border-gray-100 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
              <div>
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Recent Receipts
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Latest {recentReceipts.length} transactions
                </p>
              </div>
              <button
                onClick={() => router.push('/user/receipts')}
                className="text-sm font-medium text-[#FF3B30] hover:underline flex items-center gap-1"
              >
                View All
                <TrendingUp className="h-4 w-4" />
              </button>
            </div>
            <div className="p-4 space-y-2">
              {recentReceipts && recentReceipts.length > 0 ? (
                recentReceipts.map((receipt) => (
                  <RecentReceiptCard
                    key={receipt.id}
                    receipt={receipt}
                    displayCurrency={currency}
                    onClick={() => router.push(`/user/receipts`)}
                  />
                ))
              ) : (
                <div className="text-center py-12">
                  <Receipt className="h-12 w-12 mx-auto text-gray-400 mb-3 opacity-50" />
                  <p className="text-gray-500 dark:text-gray-400 text-sm mb-2">No receipts yet</p>
                  <button
                    onClick={() => router.push('/user/receipts')}
                    className="text-sm text-[#FF3B30] hover:underline font-medium"
                  >
                    Upload your first receipt →
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Expiring Warranties */}
          <div className="rounded-xl border border-gray-100 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
              <div>
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Expiring Warranties
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Requires attention
                </p>
              </div>
              <button
                onClick={() => router.push('/user/warranties')}
                className="text-sm font-medium text-[#FF3B30] hover:underline flex items-center gap-1"
              >
                View All
                <TrendingUp className="h-4 w-4" />
              </button>
            </div>
            <div className="p-4 space-y-2">
              {expiringWarranties && expiringWarranties.length > 0 ? (
                expiringWarranties.slice(0, 5).map((warranty) => (
                  <WarrantyCard
                    key={warranty.id}
                    warranty={warranty}
                    onClick={() => router.push('/user/warranties')}
                  />
                ))
              ) : (
                <div className="text-center py-12">
                  <CheckCircle className="h-12 w-12 mx-auto text-green-400 mb-3" />
                  <p className="text-gray-500 dark:text-gray-400 text-sm mb-1 font-medium">
                    All warranties valid! ✨
                  </p>
                  <p className="text-xs text-gray-400">No action needed right now</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ==================== QUICK INSIGHTS ==================== */}
        {allReceipts && allReceipts.length > 0 && (
          <div className="rounded-xl border border-gray-100 bg-gradient-to-br from-[#FF3B30]/5 via-transparent to-blue-500/5 p-6 shadow-sm dark:border-gray-800">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF3B30] to-[#FF6B5B] shadow-lg">
                <Zap className="h-7 w-7 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3 text-lg">
                  Quick Insights
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-start gap-2">
                    <div className="text-2xl">💰</div>
                    <div>
                      <div className="text-gray-600 dark:text-gray-400">This Month</div>
                      <div className="font-bold text-gray-900 dark:text-white">
                        {formatCurrency(thisMonthSpending, currency)}
                      </div>
                      {lastMonthSpending > 0 && (
                        <div className={`text-xs font-medium ${Number(spendingGrowth) >= 0 ? 'text-red-600' : 'text-green-600'}`}>
                          {Number(spendingGrowth) >= 0 ? '+' : ''}{spendingGrowth}% vs last month
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="text-2xl">📊</div>
                    <div>
                      <div className="text-gray-600 dark:text-gray-400">Average Purchase</div>
                      <div className="font-bold text-gray-900 dark:text-white">
                        {formatCurrency(avgTransaction, currency)}
                      </div>
                      <div className="text-xs text-gray-500">
                        Across {allReceipts.length} receipts
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="text-2xl">
                      {expiringWarranties && expiringWarranties.length > 0 ? '⚠️' : '✅'}
                    </div>
                    <div>
                      <div className="text-gray-600 dark:text-gray-400">Warranty Status</div>
                      {expiringWarranties && expiringWarranties.length > 0 ? (
                        <>
                          <div className="font-bold text-amber-600 dark:text-amber-400">
                            {expiringWarranties.length} expiring soon
                          </div>
                          <button
                            onClick={() => router.push('/user/warranties')}
                            className="text-xs text-[#FF3B30] hover:underline font-medium"
                          >
                            Check warranties →
                          </button>
                        </>
                      ) : (
                        <>
                          <div className="font-bold text-green-600 dark:text-green-400">
                            All good
                          </div>
                          <div className="text-xs text-gray-500">
                            {activeWarranties} active warranties
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
