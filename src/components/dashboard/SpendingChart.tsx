'use client';

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { formatCurrency } from '@/lib/currency';

interface SpendingChartProps {
  data: Array<{
    day: string;
    spending: number;
  }>;
  currency: string;
}

export function SpendingChart({ data, currency }: SpendingChartProps) {
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorSpending" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#FF3B30" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#FF3B30" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid 
            strokeDasharray="3 3" 
            stroke="rgba(156, 163, 175, 0.1)" 
            vertical={false}
          />
          <XAxis 
            dataKey="day" 
            stroke="#9CA3AF" 
            style={{ fontSize: '12px' }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis 
            stroke="#9CA3AF" 
            style={{ fontSize: '12px' }}
            tickFormatter={(value) => formatCurrency(value, currency, false)}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(17, 24, 39, 0.95)',
              border: 'none',
              borderRadius: '12px',
              color: 'white',
              padding: '12px',
              boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
            }}
            formatter={(value: number) => [formatCurrency(value, currency), 'Spending']}
            labelStyle={{ color: '#9CA3AF', marginBottom: '4px' }}
          />
          <Area 
            type="monotone" 
            dataKey="spending" 
            stroke="#FF3B30" 
            fillOpacity={1} 
            fill="url(#colorSpending)" 
            strokeWidth={3}
            dot={false}
            activeDot={{ r: 6, fill: '#FF3B30', stroke: '#fff', strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

