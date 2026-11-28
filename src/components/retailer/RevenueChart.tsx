'use client';

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface RevenueChartProps {
  data: Array<{
    day: string;
    revenue: number;
    receipts: number;
  }>;
}

const RevenueChart = ({ data }: RevenueChartProps) => (
  <div className="h-64">
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data}>
        <defs>
          <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#FF3B30" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#FF3B30" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(156, 163, 175, 0.1)" />
        <XAxis dataKey="day" stroke="#9CA3AF" style={{ fontSize: '12px' }} />
        <YAxis stroke="#9CA3AF" style={{ fontSize: '12px' }} tickFormatter={(value) => `₹${value}`} />
        <Tooltip
          contentStyle={{
            backgroundColor: 'rgba(17, 24, 39, 0.9)',
            border: 'none',
            borderRadius: '8px',
            color: 'white',
          }}
          formatter={(value: number, name: string) => {
            if (name === 'revenue') return [`₹${value.toLocaleString()}`, 'Revenue'];
            return [value, 'Receipts'];
          }}
        />
        <Area type="monotone" dataKey="revenue" stroke="#FF3B30" fillOpacity={1} fill="url(#colorRevenue)" strokeWidth={2} />
      </AreaChart>
    </ResponsiveContainer>
  </div>
);

export default RevenueChart;
