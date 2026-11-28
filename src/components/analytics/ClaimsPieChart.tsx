'use client';

import { WarrantyClaimSummary } from '@/types/analytics';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

interface ClaimsPieChartProps {
  data: WarrantyClaimSummary[];
}

const COLORS = {
  approved: '#22C55E',
  pending: '#F59E0B',
  rejected: '#EF4444',
};

const STATUS_LABELS = {
  approved: 'Approved',
  pending: 'Pending',
  rejected: 'Rejected',
};


export function ClaimsPieChart({ data }: ClaimsPieChartProps) {
  const total = data.reduce((sum, item) => sum + item.count, 0);

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
      <div className="mb-6">
        <h3 className="text-base font-medium text-gray-900 dark:text-gray-100">Warranty Claims</h3>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Status distribution of claims</p>
      </div>

      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={2}
              dataKey="count"
              nameKey="status"
            >
              {data.map((entry) => (
                <Cell
                  key={entry.status}
                  fill={COLORS[entry.status]}
                  stroke="none"
                />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: '#FFF',
                border: 'none',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
              }}
              formatter={(value: number) => [
                `${value} (${Math.round((value / total) * 100)}%)`,
                'Claims',
              ]}
            />
            <Legend
              verticalAlign="bottom"
              height={36}
              formatter={(value) => STATUS_LABELS[value as keyof typeof STATUS_LABELS] || value}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Legend Stats */}
      <div className="mt-4 grid grid-cols-3 gap-4">
        {data.map((item) => (
          <div key={item.status} className="text-center">
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
              {STATUS_LABELS[item.status]}
            </p>
            <p className="mt-1 text-2xl font-semibold text-gray-900 dark:text-gray-100">
              {item.count}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {Math.round((item.count / total) * 100)}%
            </p>
          </div>
        ))}
      </div>
    </div>
  );
} 