'use client';

import dynamic from 'next/dynamic';
import { LoadingSkeleton } from '@/components/ui/loading-skeleton';

// Lazy load heavy chart components
export const SpendingChart = dynamic(
  () => import('./SpendingChart').then((mod) => ({ default: mod.SpendingChart })),
  {
    loading: () => <LoadingSkeleton />,
    ssr: false
  }
);

export const CategoryPie = dynamic(
  () => import('./CategoryPie').then((mod) => ({ default: mod.CategoryPie })),
  {
    loading: () => <LoadingSkeleton />,
    ssr: false
  }
);

export const SavingsLine = dynamic(
  () => import('./SavingsLine').then((mod) => ({ default: mod.SavingsLine })),
  {
    loading: () => <LoadingSkeleton />,
    ssr: false
  }
);

export const SalesChart = dynamic(
  () => import('./SalesChart').then((mod) => ({ default: mod.SalesChart })),
  {
    loading: () => <LoadingSkeleton />,
    ssr: false
  }
);

export const ClaimsPieChart = dynamic(
  () => import('./ClaimsPieChart').then((mod) => ({ default: mod.ClaimsPieChart })),
  {
    loading: () => <LoadingSkeleton />,
    ssr: false
  }
);

