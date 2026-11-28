'use client';

import { ReactNode, useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import {
  BarChart3,
  CreditCard,
  FileText,
  HelpCircle,
  Home,
  Menu,
  Package,
  Send,
  Settings,
  ShieldCheck,
  X,
  Bell,
  Search,
} from 'lucide-react';
import { UserMenu } from '@/components/dashboard/UserMenu';
// SidebarProvider is already applied at the app root

interface RetailerLayoutProps {
  children: ReactNode;
}

export default function RetailerLayout({
  children,
}: RetailerLayoutProps) {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <RetailerSidebar />
      <div className="transition-all duration-200" style={{ marginLeft: '180px' }}>
        {/* Header with Search and User Menu */}
        <header className="sticky top-0 z-20 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex-1 max-w-xl">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search receipts, products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-[#FF3B30]/20"
                />
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button className="relative p-2 text-gray-400 hover:text-gray-500 dark:text-gray-300 dark:hover:text-white">
                <Bell className="h-5 w-5" />
                <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-[#FF3B30]"></span>
              </button>
              <UserMenu />
            </div>
          </div>
        </header>
        
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

// Retailer Sidebar Component
const RetailerSidebar = () => {
  // Removed isCollapsed state - desktop sidebar is now fixed width  
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  const defaultItems = [
    { name: 'Dashboard', href: '/retailer/dashboard', icon: Home },
    { name: 'Send Receipt', href: '/retailer/send-receipt', icon: Send },
    { name: 'Receipts', href: '/retailer/receipts', icon: FileText },
    { name: 'Warranty Claims', href: '/retailer/warranty-claims', icon: ShieldCheck },
    { name: 'Products', href: '/retailer/products', icon: Package },
    { name: 'Analytics', href: '/retailer/analytics', icon: BarChart3 },
    { name: 'Subscription', href: '/retailer/subscription', icon: CreditCard },
    { name: 'Settings', href: '/retailer/settings', icon: Settings },
    { name: 'Support', href: '/retailer/support', icon: HelpCircle },
  ];

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        className="fixed left-4 top-4 z-40 rounded-lg bg-white p-2 shadow-lg dark:bg-gray-900 md:hidden"
        onClick={() => setIsMobileOpen(!isMobileOpen)}
      >
        {isMobileOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <Menu className="h-6 w-6" />
        )}
      </button>

      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-30 backdrop-blur-sm md:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-30 flex flex-col border-r bg-white transition-transform duration-200 dark:border-gray-800 dark:bg-gray-900',
          {
            '-translate-x-full md:translate-x-0': !isMobileOpen,
            'translate-x-0': isMobileOpen,
          }
        )}
        style={{ width: '180px' }}
      >
        {/* Logo Section */}
        <div className="flex h-16 items-center border-b px-4 dark:border-gray-800">
          <Link href="/retailer/dashboard" className="flex items-center gap-2">
            <span className="font-vt323 text-xl font-bold">Reciptor</span>
          </Link>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 space-y-1 p-4">
          {defaultItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex items-center gap-2 rounded-lg p-2 text-gray-600 transition-all duration-200 hover:scale-[1.02] hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800',
                {
                  'bg-gradient-to-r from-[#FF3B30] to-[#FF6B5B] text-white hover:bg-none hover:text-white dark:text-white':
                    pathname === item.href,
                }
              )}
            >
              <item.icon
                className={cn('h-5 w-5 flex-shrink-0', {
                  'text-white': pathname === item.href,
                })}
              />
              <span
                className={cn('text-sm font-medium', {
                  'text-white': pathname === item.href,
                })}
              >
                {item.name}
              </span>
            </Link>
          ))}
        </nav>
      </aside>
    </>
  );
};