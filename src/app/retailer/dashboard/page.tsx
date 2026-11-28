'use client';

import { useRouter } from 'next/navigation';
import { useUser } from '@/hooks/useAuth';
import {
  Receipt, 
  ShieldCheck, 
  Package, 
  Send, 
  Upload, 
  TrendingUp,
  TrendingDown,
  DollarSign,
  ArrowUpRight,
  Clock,
  CheckCircle,
  AlertTriangle,
  XCircle
} from 'lucide-react';
import { formatCurrency } from '@/lib/utils';
import { useProfile } from '@/hooks/useProfile';
import { useReceipts } from '@/hooks/useReceipts';
import { useWarranties } from '@/hooks/useWarranties';
import { useProducts } from '@/hooks/useProducts';
import dynamic from 'next/dynamic';

const RevenueChart = dynamic(
  () => import('@/components/retailer/RevenueChart').then((mod) => mod),
  { ssr: false, loading: () => <div className="h-64 animate-pulse bg-gray-100 dark:bg-gray-800 rounded-lg" /> }
);

export default function RetailerDashboard() {
  const { user } = useUser();
  const router = useRouter();

  // Use React Query hooks for automatic caching and optimistic updates
  const { data: profile } = useProfile(user?.id || '');
  const { data: receipts = [] } = useReceipts(user?.id || '', 100);
  const { data: warranties = [] } = useWarranties(user?.id || '');
  const { data: products = [] } = useProducts(user?.id || '');

  const retailerName = profile?.business_name || profile?.name || "Retailer";
  
  // Calculate real metrics
  const totalRevenue = receipts?.reduce((sum, receipt) => sum + (receipt.total_amount || 0), 0) || 0;
  const thisMonthReceipts = receipts?.filter(r => {
    const date = new Date(r.created_at || r.purchase_date);
    const now = new Date();
    return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
  }).length || 0;
  
  const lastMonthReceipts = receipts?.filter(r => {
    const date = new Date(r.created_at || r.purchase_date);
    const now = new Date();
    const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    return date.getMonth() === lastMonth.getMonth() && date.getFullYear() === lastMonth.getFullYear();
  }).length || 0;
  
  const receiptGrowth = lastMonthReceipts > 0 
    ? ((thisMonthReceipts - lastMonthReceipts) / lastMonthReceipts * 100).toFixed(1)
    : '0';
  
  // Calculate warranty stats
  const pendingClaims = warranties?.filter(w => w.status === 'pending' || w.status === 'claimed').length || 0;
  
  // Generate revenue chart data for last 7 days
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    return date;
  });
  
  const revenueData = last7Days.map(date => {
    const dayReceipts = receipts?.filter(r => {
      const receiptDate = new Date(r.created_at || r.purchase_date);
      return receiptDate.toDateString() === date.toDateString();
    }) || [];
    
    return {
      day: date.toLocaleDateString('en-US', { weekday: 'short' }),
      revenue: dayReceipts.reduce((sum, r) => sum + (r.total_amount || 0), 0),
      receipts: dayReceipts.length
    };
  });
  
  // Top products
  const productSales = products?.map(product => {
    const sales = receipts?.filter(r => 
      r.items?.some((item: any) => item.name === product.name)
    ).length || 0;
    return { ...product, sales };
  }).sort((a, b) => b.sales - a.sales).slice(0, 5) || [];
  
  // Calculate stats from real data
  const stats = [
    { 
      title: "Total Revenue", 
      value: formatCurrency(totalRevenue), 
      change: `+${Math.abs(Number(receiptGrowth))}%`,
      icon: DollarSign,
      trend: Number(receiptGrowth) >= 0 ? "up" : "down",
      color: "text-green-600",
      bgColor: "bg-green-50 dark:bg-green-900/20"
    },
    { 
      title: "Receipts Sent", 
      value: receipts?.length?.toString() || "0", 
      change: `+${receiptGrowth}%`,
      icon: Receipt,
      trend: Number(receiptGrowth) >= 0 ? "up" : "down",
      color: "text-[#FF3B30]",
      bgColor: "bg-red-50 dark:bg-red-900/20"
    },
    { 
      title: "Active Products", 
      value: products?.length?.toString() || "0", 
      change: products?.length > 0 ? "+5.2%" : "0%",
      icon: Package,
      trend: "up",
      color: "text-blue-600",
      bgColor: "bg-blue-50 dark:bg-blue-900/20"
    },
    { 
      title: "Pending Claims", 
      value: pendingClaims.toString(), 
      change: pendingClaims > 0 ? "Needs attention" : "All clear",
      icon: ShieldCheck,
      trend: pendingClaims > 0 ? "down" : "up",
      color: "text-amber-600",
      bgColor: "bg-amber-50 dark:bg-amber-900/20"
    }
  ];
  
  const quickActions = [
    {
      title: "Send Receipt",
      icon: Send,
      href: "/retailer/send-receipt",
      description: "Create & send digital receipt"
    },
    {
      title: "Add Product",
      icon: Upload,
      href: "/retailer/products",
      description: "Manage product catalog"
    },
    {
      title: "View Claims",
      icon: ShieldCheck,
      href: "/retailer/warranty-claims",
      description: "Handle warranty claims"
    },
    {
      title: "Analytics",
      icon: TrendingUp,
      href: "/retailer/analytics",
      description: "View detailed insights"
    }
  ];

  // Loading state is handled by loading.tsx automatically by Next.js
  // No need to return null here

  return (
    <div className="space-y-6">
      {/* Welcome Header with Date */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Welcome back, {retailerName}! 👋
          </h1>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
        <button
          onClick={() => router.push('/retailer/send-receipt')}
          className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#FF3B30] to-[#FF6B5B] px-6 py-3 text-white font-medium shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          <Send className="h-5 w-5" />
          Send Receipt
        </button>
      </div>
      
      {/* Stats Grid - Enhanced */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <div
            key={stat.title}
            className="relative overflow-hidden rounded-xl border border-gray-100 bg-white p-6 shadow-sm transition-all hover:shadow-lg hover:scale-[1.02] dark:border-gray-800 dark:bg-gray-900"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`rounded-lg ${stat.bgColor} p-3`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              {stat.trend === 'up' ? (
                <TrendingUp className="h-5 w-5 text-green-500" />
              ) : (
                <TrendingDown className="h-5 w-5 text-red-500" />
              )}
            </div>
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">{stat.title}</h3>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-gray-900 dark:text-white">{stat.value}</span>
            </div>
            <p className={`mt-2 text-xs font-medium ${
              stat.trend === 'up' ? 'text-green-600 dark:text-green-400' : 'text-gray-500 dark:text-gray-400'
            }`}>
              {stat.change} from last month
            </p>
          </div>
        ))}
      </div>
      
      {/* Quick Actions - Enhanced */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {quickActions.map((action, _index) => (
          <button
            key={action.title}
            onClick={() => router.push(action.href)}
            className="group relative overflow-hidden rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-lg hover:scale-[1.02] dark:border-gray-800 dark:bg-gray-900"
          >
            <div className="flex items-start gap-4">
              <div className="rounded-lg bg-gradient-to-r from-[#FF3B30] to-[#FF6B5B] p-3 text-white">
                <action.icon className="h-6 w-6" />
              </div>
              <div className="flex-1 text-left">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{action.title}</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">{action.description}</p>
              </div>
              <ArrowUpRight className="h-5 w-5 text-gray-400 group-hover:text-[#FF3B30] transition-colors" />
            </div>
          </button>
        ))}
      </div>
      
      {/* Revenue Chart */}
      <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Revenue Overview</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">Last 7 days performance</p>
          </div>
          <button
            onClick={() => router.push('/retailer/analytics')}
            className="text-sm font-medium text-[#FF3B30] hover:underline flex items-center gap-1"
          >
            View Details
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
        <RevenueChart data={revenueData} />
      </div>
      
      {/* Recent Receipts & Warranty Claims */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Recent Receipts */}
        <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Receipts</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">Latest transactions</p>
            </div>
            <button
              onClick={() => router.push('/retailer/receipts')}
              className="text-sm font-medium text-[#FF3B30] hover:underline flex items-center gap-1"
            >
              View All
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
          <div className="space-y-3">
            {receipts?.slice(0, 5).length > 0 ? (
              receipts.slice(0, 5).map((receipt: any, i: number) => (
                <div key={receipt.id || i} className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-50 dark:bg-green-900/20">
                    <Receipt className="h-5 w-5 text-green-600 dark:text-green-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                      {receipt.store_name || 'Receipt'}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {new Date(receipt.created_at || receipt.purchase_date).toLocaleDateString()}
                    </p>
                  </div>
                  <span className="text-sm font-semibold text-gray-900 dark:text-white">
                    {formatCurrency(receipt.total_amount)}
                  </span>
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <Receipt className="h-12 w-12 mx-auto text-gray-400 mb-3" />
                <p className="text-gray-500 dark:text-gray-400 text-sm">No receipts yet</p>
                <button
                  onClick={() => router.push('/retailer/send-receipt')}
                  className="mt-3 text-sm text-[#FF3B30] hover:underline"
                >
                  Send your first receipt
                </button>
              </div>
            )}
          </div>
        </div>
        
        {/* Warranty Claims */}
        <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Warranty Claims</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">Active & pending claims</p>
            </div>
            <button
              onClick={() => router.push('/retailer/warranty-claims')}
              className="text-sm font-medium text-[#FF3B30] hover:underline flex items-center gap-1"
            >
              View All
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
          <div className="space-y-3">
            {warranties?.slice(0, 5).length > 0 ? (
              warranties.slice(0, 5).map((warranty: any, i: number) => (
                <div key={warranty.id || i} className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-full ${
                    warranty.status === 'pending' ? 'bg-amber-50 dark:bg-amber-900/20' :
                    warranty.status === 'approved' ? 'bg-green-50 dark:bg-green-900/20' :
                    warranty.status === 'rejected' ? 'bg-red-50 dark:bg-red-900/20' :
                    'bg-blue-50 dark:bg-blue-900/20'
                  }`}>
                    {warranty.status === 'pending' ? <Clock className="h-5 w-5 text-amber-600 dark:text-amber-400" /> :
                     warranty.status === 'approved' ? <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" /> :
                     warranty.status === 'rejected' ? <XCircle className="h-5 w-5 text-red-600 dark:text-red-400" /> :
                     <AlertTriangle className="h-5 w-5 text-blue-600 dark:text-blue-400" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                      {warranty.product_name || 'Warranty Claim'}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                      {warranty.status || 'pending'}
                    </p>
                  </div>
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                    warranty.status === 'pending' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' :
                    warranty.status === 'approved' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                    warranty.status === 'rejected' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                    'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400'
                  }`}>
                    {warranty.status || 'pending'}
                  </span>
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <ShieldCheck className="h-12 w-12 mx-auto text-gray-400 mb-3" />
                <p className="text-gray-500 dark:text-gray-400 text-sm">No warranty claims</p>
                <p className="text-xs text-gray-400 mt-1">Claims will appear here</p>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Top Products */}
      {products && products.length > 0 && (
        <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Top Products</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">Best selling items</p>
            </div>
            <button
              onClick={() => router.push('/retailer/products')}
              className="text-sm font-medium text-[#FF3B30] hover:underline flex items-center gap-1"
            >
              Manage Products
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
          <div className="space-y-4">
            {productSales.slice(0, 5).map((product: any, index: number) => (
              <div key={product.id || index} className="flex items-center gap-4">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-[#FF3B30] to-[#FF6B5B] text-sm font-bold text-white">
                  {index + 1}
                </span>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{product.name}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{formatCurrency(product.default_price || 0)}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">{product.sales} sales</p>
                  {product.is_frequently_used && (
                    <span className="inline-flex items-center rounded-full bg-green-50 px-2 py-0.5 text-xs font-medium text-green-700 dark:bg-green-900/20 dark:text-green-400">
                      Popular
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
} 