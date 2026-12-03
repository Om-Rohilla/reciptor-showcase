import { Sidebar } from '@/components/dashboard/Sidebar';
import { redirect } from 'next/navigation';
import { accountsAvailable } from '@/lib/account-mode';

export const dynamic = 'force-dynamic';
// SidebarProvider is already applied at the app root

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!accountsAvailable()) redirect('/demo');
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar />
        {children}
    </div>
  );
}
