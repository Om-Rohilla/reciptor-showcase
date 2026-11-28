export type TimePeriod = '1M' | '3M' | '6M' | '1Y' | 'All';

export type Metric = {
  label: string;
  value: string;
  change: number;
  trend: 'up' | 'down';
  icon: any;
  description: string;
  color: string;
  bgColor: string;
};

export type OverviewStats = {
  totalReceipts: number;
  activeWarranties: number;
  totalSales: number;
  warrantyClaims: number;
};

export type MonthlySales = {
  month: string;
  sales: number;
};

export type WarrantyClaimSummary = {
  status: 'approved' | 'pending' | 'rejected';
  count: number;
};

export type TopProduct = {
  id: string;
  name: string;
  timesSold: number;
  totalRevenue: number;
};

export type CustomerInsights = {
  totalCustomers: number;
  repeatCustomers: number;
  regions: {
    name: string;
    customers: number;
  }[];
};

export type AnalyticsState = {
  metrics: Array<{
    label: string;
    value: string;
    change: number;
    trend: 'up' | 'down';
    icon: any;
    description: string;
    color: string;
    bgColor: string;
  }>;
  monthlySpending: Array<{
    month: string;
    amount: number;
    transactions: number;
  }>;
  categorySpending: Array<{
    category: string;
    amount: number;
    color: string;
    icon: any;
    percentage: number;
  }>;
  monthlySavings: Array<{
    month: string;
    amount: number;
    target: number;
  }>;
  selectedPeriod: TimePeriod;
  isLoading: boolean;
  error: string | null;
}; 