import type { Metadata } from 'next';
import { accountsAvailable } from '@/lib/account-mode';
import ReceiptWorkspace from './receipt-workspace';

export const metadata: Metadata = {
  title: 'Reciptor · Receipt and warranty workspace',
  description: 'Try a browser-local sample workspace for receipts and warranty dates.',
};

export default function DemoPage() {
  return <ReceiptWorkspace accountsConfigured={accountsAvailable()} />;
}
