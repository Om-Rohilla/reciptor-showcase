'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts';
import type { TimePeriod } from '@/types/analytics';

interface SavingsLineProps {
  data: Array<{
    month: string;
    amount: number;
    target: number;
  }>;
  period: TimePeriod;
  isLoading?: boolean;
}

export function SavingsLine({ data, period, isLoading }: SavingsLineProps) {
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
      <AreaChart data={data}>
        <defs>
          <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#FF3B30" stopOpacity={0.2}/>
            <stop offset="95%" stopColor="#FF3B30" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(156, 163, 175, 0.1)" />
        <XAxis dataKey="month" />
        <YAxis tickFormatter={(value) => `₹${value.toLocaleString()}`} />
        <Tooltip
          contentStyle={{
            backgroundColor: 'rgba(17, 24, 39, 0.8)',
            border: 'none',
            borderRadius: '8px',
            color: 'white',
          }}
          formatter={(value: number) => `₹${value.toLocaleString()}`}
        />
        <Legend />
        <Area 
          type="monotone" 
          dataKey="amount" 
          stroke="#FF3B30" 
          fill="url(#colorAmount)" 
          name="Actual Savings" 
          strokeWidth={2}
        />
        <Line 
          type="monotone" 
          dataKey="target" 
          stroke="#007AFF" 
          strokeDasharray="5 5" 
          name="Target"
          strokeWidth={2}
          dot={false}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
} 