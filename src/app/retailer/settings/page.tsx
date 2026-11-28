'use client';

import { useState } from 'react';
import { formatCurrency } from '@/lib/utils';
import {
  Building2,
  CreditCard,
  Image as ImageIcon,
  Lock,
  Mail,
  Phone,
  Save,
  Store,
  User,
  X,
} from 'lucide-react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile');
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const tabs = [
    { id: 'profile', label: 'Profile Information', icon: User },
    { id: 'store', label: 'Store Details', icon: Store },
    { id: 'account', label: 'Account Settings', icon: Lock },
    { id: 'billing', label: 'Billing & Subscription', icon: CreditCard },
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-50/50 p-6 dark:bg-gray-900/50">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">Settings</h1>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[280px,1fr]">
          {/* Tabs/Navigation */}
          <div className="h-fit rounded-2xl bg-white p-3 shadow-sm dark:bg-gray-800">
            <nav className="space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`group relative flex w-full items-center gap-3 rounded-xl p-3 text-sm font-medium transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'bg-[#FF3B30]/5 text-[#FF3B30]'
                      : 'text-gray-600 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-700/50'
                  }`}
                >
                  {activeTab === tab.id && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute left-0 top-0 h-full w-1 rounded-full bg-[#FF3B30]"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.2 }}
                    />
                  )}
                  <tab.icon className={`h-5 w-5 ${
                    activeTab === tab.id ? 'text-[#FF3B30]' : 'text-gray-400 group-hover:text-gray-500'
                  }`} />
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Content Area */}
          <div className="rounded-2xl bg-white p-6 shadow-sm dark:bg-gray-800">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                {/* Profile Information */}
                {activeTab === 'profile' && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h2 className="text-lg font-medium text-gray-900 dark:text-white">
                        Profile Information
                      </h2>
                    </div>
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-900 dark:text-gray-100">
                          Store Name
                        </label>
                        <div className="group relative rounded-xl border border-gray-200 focus-within:border-[#FF3B30] dark:border-gray-700">
                          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                            <Building2 className="h-5 w-5 text-gray-400" />
                          </div>
                          <input
                            type="text"
                            className="w-full rounded-xl border border-gray-200 bg-transparent py-3 pl-10 pr-4 text-sm outline-none placeholder:text-gray-400 dark:text-white"
                            placeholder="e.g., ABC Electronics"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-900 dark:text-gray-100">
                          Owner Name
                        </label>
                        <div className="group relative rounded-xl border border-gray-200 focus-within:border-[#FF3B30] dark:border-gray-700">
                          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                            <User className="h-5 w-5 text-gray-400" />
                          </div>
                          <input
                            type="text"
                            className="w-full rounded-xl border border-gray-200 bg-transparent py-3 pl-10 pr-4 text-sm outline-none placeholder:text-gray-400 dark:text-white"
                            placeholder="e.g., John Smith"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-900 dark:text-gray-100">
                          Email Address
                        </label>
                        <div className="group relative rounded-xl border border-gray-200 focus-within:border-[#FF3B30] dark:border-gray-700">
                          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                            <Mail className="h-5 w-5 text-gray-400" />
                          </div>
                          <input
                            type="email"
                            className="w-full rounded-xl border border-gray-200 bg-transparent py-3 pl-10 pr-4 text-sm outline-none placeholder:text-gray-400 dark:text-white"
                            placeholder="e.g., john@example.com"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-900 dark:text-gray-100">
                          Phone Number
                        </label>
                        <div className="group relative rounded-xl border border-gray-200 focus-within:border-[#FF3B30] dark:border-gray-700">
                          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                            <Phone className="h-5 w-5 text-gray-400" />
                          </div>
                          <input
                            type="tel"
                            className="w-full rounded-xl border border-gray-200 bg-transparent py-3 pl-10 pr-4 text-sm outline-none placeholder:text-gray-400 dark:text-white"
                            placeholder="e.g., +91 98765 43210"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <button className="flex items-center gap-2 rounded-xl bg-[#FF3B30] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#FF6B5B]">
                        <Save className="h-4 w-4" />
                        Save Changes
                      </button>
                    </div>
                  </div>
                )}

                {/* Store Details */}
                {activeTab === 'store' && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h2 className="text-lg font-medium text-gray-900 dark:text-white">
                        Store Details
                      </h2>
                    </div>
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-900 dark:text-gray-100">
                          GST Number (Optional)
                        </label>
                        <input
                          type="text"
                          className="w-full rounded-xl border border-gray-200 bg-transparent px-4 py-3 text-sm outline-none placeholder:text-gray-400 focus:border-[#FF3B30] dark:border-gray-700 dark:text-white"
                          placeholder="e.g., 09ABCDE1234F1Z5"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-900 dark:text-gray-100">
                          Store Address
                        </label>
                        <textarea
                          rows={3}
                          className="w-full rounded-xl border border-gray-200 bg-transparent px-4 py-3 text-sm outline-none placeholder:text-gray-400 focus:border-[#FF3B30] dark:border-gray-700 dark:text-white"
                          placeholder="e.g., 123 Main Street, City, State - 400001"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-900 dark:text-gray-100">
                          Website or Social Links (Optional)
                        </label>
                        <input
                          type="url"
                          className="w-full rounded-xl border border-gray-200 bg-transparent px-4 py-3 text-sm outline-none placeholder:text-gray-400 focus:border-[#FF3B30] dark:border-gray-700 dark:text-white"
                          placeholder="e.g., https://www.yourstore.com"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-900 dark:text-gray-100">
                          Store Logo
                        </label>
                        <div className="flex items-start gap-6">
                          <div className="relative h-32 w-32 overflow-hidden rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-900">
                            <div className="absolute inset-0 flex items-center justify-center">
                              <ImageIcon className="h-8 w-8 text-gray-400" />
                            </div>
                          </div>
                          <div className="space-y-4">
                            <div className="flex gap-3">
                              <button className="rounded-xl bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm ring-1 ring-gray-200 transition-all hover:shadow-md dark:bg-gray-800 dark:text-gray-200 dark:ring-gray-700">
                                Replace
                              </button>
                              <button className="rounded-xl bg-white px-4 py-2 text-sm font-medium text-red-600 shadow-sm ring-1 ring-gray-200 transition-all hover:bg-red-50 hover:shadow-md dark:bg-gray-800 dark:text-red-400 dark:ring-gray-700 dark:hover:bg-red-900/10">
                                Remove
                              </button>
                            </div>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                              Recommended: Square image, at least 512x512px
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <button className="flex items-center gap-2 rounded-xl bg-[#FF3B30] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#FF6B5B]">
                        <Save className="h-4 w-4" />
                        Save Changes
                      </button>
                    </div>
                  </div>
                )}

                {/* Account Settings */}
                {activeTab === 'account' && (
                  <div className="space-y-8">
                    <div>
                      <h2 className="mb-6 text-lg font-medium text-gray-900 dark:text-white">
                        Change Password
                      </h2>
                      <div className="grid gap-6">
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-gray-900 dark:text-gray-100">
                            Current Password
                          </label>
                          <div className="group relative rounded-xl border border-gray-200 focus-within:border-[#FF3B30] dark:border-gray-700">
                            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                              <Lock className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                              type="password"
                              className="w-full rounded-xl bg-transparent py-3 pl-10 pr-4 text-sm outline-none placeholder:text-gray-400 dark:text-white"
                              placeholder="Enter current password"
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-gray-900 dark:text-gray-100">
                            New Password
                          </label>
                          <div className="group relative rounded-xl border border-gray-200 focus-within:border-[#FF3B30] dark:border-gray-700">
                            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                              <Lock className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                              type="password"
                              className="w-full rounded-xl bg-transparent py-3 pl-10 pr-4 text-sm outline-none placeholder:text-gray-400 dark:text-white"
                              placeholder="Enter new password"
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-gray-900 dark:text-gray-100">
                            Confirm New Password
                          </label>
                          <div className="group relative rounded-xl border border-gray-200 focus-within:border-[#FF3B30] dark:border-gray-700">
                            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                              <Lock className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                              type="password"
                              className="w-full rounded-xl bg-transparent py-3 pl-10 pr-4 text-sm outline-none placeholder:text-gray-400 dark:text-white"
                              placeholder="Confirm new password"
                            />
                          </div>
                        </div>
                      </div>
                      <div className="mt-6 flex justify-end">
                        <button className="flex items-center gap-2 rounded-xl bg-[#FF3B30] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#FF6B5B]">
                          <Save className="h-4 w-4" />
                          Update Password
                        </button>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h2 className="text-lg font-medium text-gray-900 dark:text-white">
                        Email Notifications
                      </h2>
                      <div className="space-y-3">
                        <label className="flex cursor-pointer items-center gap-3">
                          <div className="relative inline-flex">
                            <input type="checkbox" className="peer sr-only" />
                            <div className="h-6 w-11 rounded-full bg-gray-200 peer-checked:bg-[#FF3B30] dark:bg-gray-700" />
                            <div className="absolute left-[2px] top-[2px] h-5 w-5 rounded-full bg-white transition-all peer-checked:translate-x-full" />
                          </div>
                          <span className="text-sm text-gray-600 dark:text-gray-300">
                            Receive email notifications about updates and news
                          </span>
                        </label>
                      </div>
                    </div>
                  </div>
                )}

                {/* Billing & Subscription */}
                {activeTab === 'billing' && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-lg font-medium text-gray-900 dark:text-white">
                          Current Plan
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">Pro Plan</p>
                      </div>
                      <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                        Active
                      </span>
                    </div>

                    <div className="rounded-xl border border-gray-100 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-900">
                      <dl className="space-y-4 text-sm">
                        <div className="flex justify-between">
                          <dt className="text-gray-500 dark:text-gray-400">Plan Start Date</dt>
                          <dd className="font-medium text-gray-900 dark:text-white">Jan 1, 2024</dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-gray-500 dark:text-gray-400">Next Billing Date</dt>
                          <dd className="font-medium text-gray-900 dark:text-white">Feb 1, 2024</dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-gray-500 dark:text-gray-400">Monthly Amount</dt>
                          <dd className="font-medium text-gray-900 dark:text-white">{formatCurrency(2600)}</dd>
                        </div>
                      </dl>
                    </div>

                    <div className="flex justify-end">
                      <Link
                        href="/retailer/subscription"
                        className="flex items-center gap-2 rounded-xl bg-[#FF3B30] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#FF6B5B]"
                      >
                        <CreditCard className="h-4 w-4" />
                        Manage Subscription
                      </Link>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Delete Account Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="w-full max-w-md rounded-lg bg-white p-6 dark:bg-gray-800">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-medium text-gray-900 dark:text-white">Delete Account</h3>
              <button
                onClick={() => setShowDeleteModal(false)}
                className="rounded-full p-1 hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                <X className="h-5 w-5 text-gray-500" />
              </button>
            </div>
            <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
              Are you sure you want to delete your account? This action cannot be undone and all your
              data will be permanently deleted.
            </p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="rounded-lg px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
              >
                Cancel
              </button>
              <button className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700">
                Delete Account
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
} 