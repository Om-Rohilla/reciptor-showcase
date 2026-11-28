'use client';

import { StatCard } from '@/components/analytics/StatCard';
import { SalesChart } from '@/components/analytics/SalesChart';
import { ClaimsPieChart } from '@/components/analytics/ClaimsPieChart';
import { TopProductsTable } from '@/components/analytics/TopProductsTable';
import { formatCurrency } from '@/lib/utils';
import { Receipt, ShieldCheck, IndianRupee, AlertCircle } from 'lucide-react';

// Mock data
const overviewStats = {
  totalReceipts: 1248,
  activeWarranties: 856,
  totalSales: 2450000,
  warrantyClaims: 45,
};

const monthlySales = [
  { month: 'Jan', sales: 350000 },
  { month: 'Feb', sales: 420000 },
  { month: 'Mar', sales: 380000 },
  { month: 'Apr', sales: 450000 },
  { month: 'May', sales: 520000 },
  { month: 'Jun', sales: 480000 },
];

const warrantyClaims: Array<{ status: 'approved' | 'pending' | 'rejected'; count: number }> = [
  { status: 'approved', count: 28 },
  { status: 'pending', count: 12 },
  { status: 'rejected', count: 5 },
];

const topProducts = [
  {
    id: 'PRD001',
    name: 'Smart LED TV',
    timesSold: 45,
    totalRevenue: 1350000,
  },
  {
    id: 'PRD002',
    name: 'Wireless Earbuds',
    timesSold: 120,
    totalRevenue: 360000,
  },
  {
    id: 'PRD003',
    name: 'Gaming Laptop',
    timesSold: 28,
    totalRevenue: 2240000,
  },
  {
    id: 'PRD004',
    name: 'Smartphone',
    timesSold: 75,
    totalRevenue: 1125000,
  },
  {
    id: 'PRD005',
    name: 'Coffee Maker',
    timesSold: 60,
    totalRevenue: 240000,
  },
];

// Using global formatCurrency utility

export default function AnalyticsPage() {
  return (
    <div className="min-h-[calc(100vh-4rem)] space-y-6 p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white sm:text-3xl">Analytics</h1>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          Track your store performance and customer activity
        </p>
      </div>

      {/* Overview Stats */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Receipts"
          value={overviewStats.totalReceipts.toString()}
          icon={Receipt}
          trend={{ value: 8.2, isPositive: true }}
        />
        <StatCard
          title="Active Warranties"
          value={overviewStats.activeWarranties.toString()}
          icon={ShieldCheck}
          trend={{ value: 12.5, isPositive: true }}
        />
        <StatCard
          title="Total Sales"
          value={formatCurrency(overviewStats.totalSales)}
          icon={IndianRupee}
          trend={{ value: 5.8, isPositive: true }}
        />
        <StatCard
          title="Warranty Claims"
          value={overviewStats.warrantyClaims.toString()}
          icon={AlertCircle}
          trend={{ value: 2.1, isPositive: false }}
        />
      </div>

      {/* Charts Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        <SalesChart data={monthlySales} />
        <ClaimsPieChart data={warrantyClaims} />
      </div>

      {/* Top Products */}
      <TopProductsTable products={topProducts} />

      {/* Customer Insights */}
      <div className="grid gap-6 sm:grid-cols-3">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <h3 className="text-base font-medium text-gray-900 dark:text-gray-100">Total Customers</h3>
          <p className="mt-2 text-2xl font-semibold text-gray-900 dark:text-gray-100">2,845</p>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            <span className="text-green-600 dark:text-green-400">+14.2%</span> vs last month
          </p>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <h3 className="text-base font-medium text-gray-900 dark:text-gray-100">Repeat Customers</h3>
          <p className="mt-2 text-2xl font-semibold text-gray-900 dark:text-gray-100">42%</p>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            <span className="text-green-600 dark:text-green-400">+5.8%</span> vs last month
          </p>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <h3 className="text-base font-medium text-gray-900 dark:text-gray-100">Top Region</h3>
          <p className="mt-2 text-2xl font-semibold text-gray-900 dark:text-gray-100">Mumbai</p>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">865 customers</p>
        </div>
      </div>
    </div>
  );
} 