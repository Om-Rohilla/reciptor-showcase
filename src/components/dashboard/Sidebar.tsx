'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Receipt,
  Shield,
  Calendar,
  BarChart3,
  Settings,
  HelpCircle,
  CreditCard,
  Bot,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { UpgradeSuggestion } from './Sidebar/UpgradeSuggestion';

const navigation = [
  { name: 'Dashboard', href: '/user/dashboard', icon: LayoutDashboard },
  { name: 'My Receipts', href: '/user/receipts', icon: Receipt },
  { name: 'Warranties', href: '/user/warranties', icon: Shield },
  { name: 'Calendar', href: '/user/calendar', icon: Calendar },
  { name: 'Claim Assistance', href: '/user/claim-assistance', icon: Bot },
  { name: 'Analytics', href: '/user/analytics', icon: BarChart3 },
  { name: 'Subscription', href: '/user/subscription', icon: CreditCard },
];

const secondaryNavigation = [
  { name: 'Settings', href: '/user/settings', icon: Settings },
  { name: 'Support', href: '/user/support', icon: HelpCircle },
];

export function Sidebar() {
  const pathname = usePathname();
  
  // TODO: Replace with actual subscription data hook
  const currentPlan = 'free';

  return (
    <div className="fixed inset-y-0 left-0 w-[180px] bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800">
      {/* Logo */}
      <div className="h-16 flex items-center px-3 border-b border-gray-200 dark:border-gray-800">
        <Link href="/user/dashboard" className="flex items-center gap-2">
          <img src="/logo.svg" alt="Reciptor" className="h-7 w-7" />
          <span className="font-semibold text-base text-gray-900 dark:text-white">Reciptor</span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-1 p-1.5">
        <div className="space-y-0.5">
          {navigation.map((item) => (
            <div key={item.name}>
              <Link
                href={item.href}
                className={cn(
                  'flex items-center gap-2 px-2.5 py-1.5 text-sm font-medium rounded-md transition-colors',
                  pathname === item.href
                    ? 'bg-[#FF3B30] text-white'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                )}
              >
                <item.icon className="w-4 h-4 flex-shrink-0" />
                <span className="text-xs">{item.name}</span>
              </Link>
              {item.name === 'Subscription' && (
                <UpgradeSuggestion
                  currentPlan={currentPlan}
                  isCollapsed={false}
                />
              )}
            </div>
          ))}
        </div>

        <div className="mt-3">
          {secondaryNavigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex items-center gap-2 px-2.5 py-1.5 text-sm font-medium rounded-md transition-colors',
                pathname === item.href
                  ? 'bg-[#FF3B30] text-white'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
              )}
            >
              <item.icon className="w-4 h-4 flex-shrink-0" />
              <span className="text-xs">{item.name}</span>
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
} 