'use client';

import { formatCurrency } from '@/lib/utils';
import { Crown, CreditCard, TrendingUp, Shield, Zap } from 'lucide-react';
import { PlanComparison } from '@/components/subscription/PlanComparison';

export default function SubscriptionPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900" style={{ marginLeft: '180px' }}>
      <div className="p-4 max-w-[1000px] mx-auto space-y-4">
        {/* Header */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
          <h1 className="text-xl font-semibold text-gray-900 dark:text-white">Subscription</h1>
          <p className="text-sm text-gray-500">Manage your plan and track usage</p>
        </div>

        {/* Premium Plan Card */}
        <div className="bg-[#FF3B30] rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-2">
              <Crown className="w-6 h-6" />
              <div>
                <h2 className="text-lg font-semibold">Premium Plan</h2>
                <p className="text-sm opacity-90">Your current subscription</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold">{formatCurrency(22.99)}</div>
              <div className="text-sm opacity-90">per month</div>
            </div>
          </div>

          {/* Usage Meters */}
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Receipts Used</span>
                <span>247 / 1000</span>
              </div>
              <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                <div className="h-full bg-white rounded-full" style={{ width: '24.7%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Storage Used</span>
                <span>3.2 GB / 10 GB</span>
              </div>
              <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                <div className="h-full bg-white rounded-full" style={{ width: '32%' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Usage and Billing Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Usage Stats */}
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Usage This Month</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/10 rounded-lg">
                <div className="flex items-center gap-3">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">Receipts Processed</p>
                    <p className="text-xs text-gray-500">This month</p>
                  </div>
                </div>
                <span className="text-lg font-semibold text-gray-900 dark:text-white">71</span>
              </div>

              <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/10 rounded-lg">
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">Warranties Added</p>
                    <p className="text-xs text-gray-500">This month</p>
                  </div>
                </div>
                <span className="text-lg font-semibold text-gray-900 dark:text-white">8</span>
              </div>

              <div className="flex items-center justify-between p-3 bg-purple-50 dark:bg-purple-900/10 rounded-lg">
                <div className="flex items-center gap-3">
                  <Zap className="w-5 h-5 text-purple-600" />
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">AI Assists</p>
                    <p className="text-xs text-gray-500">This month</p>
                  </div>
                </div>
                <span className="text-lg font-semibold text-gray-900 dark:text-white">23</span>
              </div>
            </div>
          </div>

          {/* Billing Information */}
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Billing Information</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <CreditCard className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">Payment Method</p>
                    <p className="text-xs text-gray-500">•••• •••• •••• 4242</p>
                  </div>
                </div>
                <button
                  onClick={() => alert('Payment method update will be available soon via Stripe integration.')}
                  className="text-sm text-[#FF3B30] hover:underline"
                >
                  Update
                </button>
              </div>

              <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-gray-500">Next Billing Date</span>
                  <span className="text-sm text-gray-900 dark:text-white">Feb 15, 2024</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Amount</span>
                  <span className="text-sm text-gray-900 dark:text-white">₹22.99</span>
                </div>
              </div>

              <button
                onClick={() => alert('Billing history will be available once Stripe integration is complete.')}
                className="w-full text-sm text-[#FF3B30] hover:underline mt-4"
              >
                View Billing History
              </button>
            </div>
          </div>
        </div>

        {/* Plan Comparison Section */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">Compare Plans</h2>
          <p className="text-sm text-gray-500 mb-6">Choose the plan that best fits your needs</p>
          <PlanComparison />
        </div>
      </div>
    </div>
  );
} 
