import { redirect } from 'next/navigation';
import { accountsAvailable } from '@/lib/account-mode';
import RetailerShell from './retailer-shell';

export const dynamic = 'force-dynamic';

export default function RetailerLayout({ children }: { children: React.ReactNode }) {
  if (!accountsAvailable()) redirect('/demo');
  return <RetailerShell>{children}</RetailerShell>;
}
