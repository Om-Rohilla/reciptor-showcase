'use client';

import { useState } from 'react';

import { Zap } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

const plans = [
  {
    name: 'Free Plan',
    price: 0,
    yearlyPrice: 0,
    features: [
      'Upload 20 receipts/month',
      'Track 4 warranties',
      'Manual upload only',
      'Basic OCR',
      'Limited AI-assisted claims',
      'Web + Mobile access (limited)',
    ],
    tag: 'Current Plan',
    tagColor: 'bg-emerald-500',
    bestFor: 'Best for: Casual personal use',
    buttonText: 'Current Plan',
  },
  {
    name: 'Pro Plan',
    price: 2600,
    yearlyPrice: 31000,
    features: [
      'Upload 50 receipts/month',
      'Track 20 warranties',
      'Gmail/Outlook auto-upload',
      'Full AI-assisted claims',
      'Cloud backup (Drive/Dropbox)',
      'Mobile app full access',
      'Multi-device support (2 devices)',
    ],
    tag: 'BEST VALUE',
    tagColor: 'bg-[#FF3B30]',
    bestFor: 'Best for: Active users or families managing warranties regularly',
    buttonText: 'Upgrade to Pro',
    highlight: true,
  },
  {
    name: 'Premium Plan',
    price: 5000,
    yearlyPrice: 59500,
    features: [
      'Upload 100 receipts/month',
      'Track 100 warranties',
      'Advanced OCR (mobile capture)',
      'Auto-sync from retail partners',
      'Warranty invoice + PDF extraction',
      'Calendar alerts + spending insights',
      'Multi-user support (up to 5)',
      'Full AI + Priority email support',
      'Web + Mobile full access',
    ],
    tag: '',
    bestFor: 'Best for: Power users, small teams, or businesses',
    buttonText: 'Upgrade to Premium',
  },
];

export default function SubscriptionPage() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-12 text-center">
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">Compare Plans</h1>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          Choose the plan that best fits your needs
        </p>
      </div>

      {/* Billing Toggle */}
      <div className="mb-12 flex justify-center">
        <div className="inline-flex rounded-full bg-gray-100 p-1 dark:bg-gray-800">
          <button
            onClick={() => setBillingCycle('monthly')}
            className={`relative rounded-full px-6 py-2 text-sm transition-all duration-200 ${
              billingCycle === 'monthly'
                ? 'bg-white text-gray-900 shadow-sm dark:bg-gray-700 dark:text-white'
                : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBillingCycle('yearly')}
            className={`relative rounded-full px-6 py-2 text-sm transition-all duration-200 ${
              billingCycle === 'yearly'
                ? 'bg-white text-gray-900 shadow-sm dark:bg-gray-700 dark:text-white'
                : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200'
            }`}
          >
            Yearly
            <span className="ml-1 text-[#FF3B30]">-10%</span>
          </button>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="grid gap-6 lg:grid-cols-3">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`relative rounded-2xl border bg-white p-6 shadow-sm transition-all hover:shadow-md dark:border-gray-800 dark:bg-gray-900 ${
              plan.highlight ? 'border-[#FF3B30]' : 'border-gray-200'
            }`}
          >
            {plan.tag && (
              <span
                className={`absolute -top-3 left-6 rounded-full ${plan.tagColor} px-3 py-1 text-xs font-medium text-white`}
              >
                {plan.tag}
              </span>
            )}

            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{plan.name}</h3>
              <div className="mt-4 flex items-baseline">
                <span className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
                  {formatCurrency(billingCycle === 'monthly' ? plan.price : Math.floor(plan.yearlyPrice / 12))}
                </span>
                <span className="ml-1 text-sm font-medium text-gray-500">/month</span>
              </div>
            </div>

            <ul className="mb-8 space-y-4 text-sm">
              {plan.features.map((feature, index) => (
                <li key={index} className="flex items-center text-gray-600 dark:text-gray-400">
                  <Zap className="mr-3 h-4 w-4 text-[#FF3B30]" />
                  {feature}
                </li>
              ))}
            </ul>

            <div className="mt-auto">
              <p className="mb-4 text-xs text-gray-500 dark:text-gray-400">{plan.bestFor}</p>
              <button
                className={`w-full rounded-lg px-4 py-2.5 text-sm font-medium ${
                  plan.tag === 'Current Plan'
                    ? 'cursor-not-allowed bg-gray-100 text-gray-400 dark:bg-gray-800'
                    : plan.highlight
                    ? 'bg-[#FF3B30] text-white hover:bg-[#FF6B5B]'
                    : 'border border-[#FF3B30] text-[#FF3B30] hover:bg-[#FF3B30] hover:text-white'
                }`}
                disabled={plan.tag === 'Current Plan'}
              >
                {plan.buttonText}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
} 