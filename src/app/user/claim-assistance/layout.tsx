import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Claim Assistant | Reciptor',
  description: 'AI-powered warranty claim assistance and support',
};

export default function ClaimAssistanceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {children}
    </div>
  );
} 