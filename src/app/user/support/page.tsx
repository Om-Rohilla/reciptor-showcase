'use client';

import { useState } from 'react';
import { Mail } from 'lucide-react';
import { FAQAccordion } from '@/components/support/FAQAccordion';
import { SearchBar } from '@/components/support/SearchBar';
import { RecentIssues } from '@/components/support/RecentIssues';
import { recentIssues } from '@/types/support';

export default function SupportPage() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900" style={{ marginLeft: '180px' }}>
      <div className="max-w-3xl mx-auto px-3 py-4 space-y-4">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
            How can we help?
          </h1>
          <p className="text-gray-500 max-w-lg mx-auto text-sm">
            Search our FAQ for quick answers or reach out to our support team
          </p>
          <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* FAQ Section */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-base font-semibold text-gray-900 dark:text-white">
              Frequently Asked Questions
            </h2>
            <FAQAccordion />
          </div>

          {/* Support Options */}
          <div className="space-y-3">
            {/* Email Support */}
            <div className="bg-white dark:bg-gray-800 rounded-md p-3 border border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-2 mb-2">
                <Mail className="w-4 h-4 text-[#FF3B30]" />
                <h3 className="text-sm font-medium text-gray-900 dark:text-white">
                  Email Support
                </h3>
              </div>
              <p className="text-xs text-gray-500 mb-2">
                Send us an email and we'll get back to you within 24 hours.
              </p>
              <a
                href="mailto:support@reciptor.com"
                className="inline-flex items-center justify-center w-full px-2 py-1.5 bg-[#FF3B30] text-white text-xs rounded-md hover:bg-[#FF3B30]/90 transition-colors"
              >
                Email Us
              </a>
            </div>

            {/* Recent Issues */}
            <div className="bg-white dark:bg-gray-800 rounded-md p-3 border border-gray-200 dark:border-gray-700">
              <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
                Your Recent Issues
              </h3>
              <RecentIssues issues={recentIssues} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 