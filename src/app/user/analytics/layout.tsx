import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Analytics | Reciptor',
  description: 'Track your spending and savings with detailed analytics',
};

export default function AnalyticsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 print:bg-white">
      {children}
    </div>
  );
} 