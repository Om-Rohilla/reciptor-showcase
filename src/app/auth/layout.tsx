import { redirect } from 'next/navigation';
import { accountsAvailable } from '@/lib/account-mode';

export const dynamic = 'force-dynamic';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!accountsAvailable()) redirect('/demo');
  return (
    <div className="min-h-screen bg-[#F8F9FB]">
      {/* Main Content */}
      {children}
    </div>
  );
}
