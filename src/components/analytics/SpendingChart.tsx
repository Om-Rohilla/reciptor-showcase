'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Line, ComposedChart } from 'recharts';
import type { TimePeriod } from '@/types/analytics';

interface SpendingChartProps {
  data: Array<{
    month: string;
    amount: number;
    transactions: number;
  }>;
  period: TimePeriod;
  isLoading?: boolean;
}

export function SpendingChart({ data, period, isLoading }: SpendingChartProps) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-pulse space-y-4">
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
          <div className="space-y-2">
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <ComposedChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(156, 163, 175, 0.1)" />
        <XAxis dataKey="month" />
        <YAxis 
          yAxisId="left"
          tickFormatter={(value) => `₹${value.toLocaleString()}`}
        />
        <YAxis 
          yAxisId="right"
          orientation="right"
        />
        <Tooltip
          contentStyle={{
            backgroundColor: 'rgba(17, 24, 39, 0.8)',
            border: 'none',
            borderRadius: '8px',
            color: 'white',
          }}
          formatter={(value: number, name: string) => {
            if (name === 'amount') return [`₹${value.toLocaleString()}`, 'Spending'];
            return [value, 'Transactions'];
          }}
        />
        <Legend />
        <Bar yAxisId="left" dataKey="amount" fill="#FF3B30" name="Monthly Spending" radius={[8, 8, 0, 0]} />
        <Line yAxisId="right" type="monotone" dataKey="transactions" stroke="#007AFF" name="Transactions" strokeWidth={2} />
      </ComposedChart>
    </ResponsiveContainer>
  );
} 