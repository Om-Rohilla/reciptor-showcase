'use client';

import { Sidebar } from '@/components/dashboard/Sidebar';
// SidebarProvider is already applied at the app root

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar />
        {children}
    </div>
  );
} 