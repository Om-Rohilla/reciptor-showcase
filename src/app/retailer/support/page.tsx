'use client';

import { useState } from 'react';
import {
  Book,
  ChevronDown,
  Mail,
  Play,
  Send,
  Users,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  {
    question: 'How do I send a receipt?',
    answer:
      'To send a receipt, go to the "Send Receipt" section in your dashboard. Fill in the customer details, upload or scan the receipt, and click send. The customer will receive it via email instantly.',
  },
  {
    question: 'How can I manage warranty claims?',
    answer:
      'Navigate to the "Warranty Claims" section to view and manage all claims. You can track status, communicate with customers, and process approvals/rejections all in one place.',
  },
  {
    question: 'Can I update my store details?',
    answer:
      'Yes! Visit the Settings page and click on "Store Details". Here you can update your store name, address, GST number, and upload your store logo.',
  },
  {
    question: 'How do I change my subscription plan?',
    answer:
      'Go to Settings > Billing & Subscription. Click "Manage Subscription" to view available plans and make changes. Changes take effect on your next billing cycle.',
  },
  {
    question: 'How to contact customer support?',
    answer:
      'You can reach us through this support page by submitting a request, or email us directly at support@reciptor.com for urgent matters.',
  },
];

const quickLinks = [
  {
    title: 'Documentation',
    description: 'Read our detailed guides and documentation',
    icon: Book,
    href: '#',
  },
  {
    title: 'Video Tutorials',
    description: 'Watch step-by-step tutorial videos',
    icon: Play,
    href: '#',
  },
  {
    title: 'Community Support',
    description: 'Join our community forum for help',
    icon: Users,
    href: '#',
  },
];

export default function SupportPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-[calc(100vh-4rem)] space-y-8 bg-gray-50/50 p-6 dark:bg-gray-900/50">
      <div className="mx-auto max-w-5xl">
        {/* Page Header */}
        <div className="mb-12 text-center">
          <h1 className="text-3xl font-semibold text-gray-900 dark:text-white">Support & Help</h1>
          <p className="mt-3 text-gray-600 dark:text-gray-400">
            Need help with Reciptor? We're here for you.
          </p>
        </div>

        {/* Contact Support Card */}
        <div className="mb-12 overflow-hidden rounded-2xl bg-white shadow-sm dark:bg-gray-800">
          <div className="border-b border-gray-100 bg-gray-50/50 p-6 dark:border-gray-700 dark:bg-gray-800/50">
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-[#FF3B30]" />
              <h2 className="text-lg font-medium text-gray-900 dark:text-white">Contact Support</h2>
            </div>
          </div>
          <div className="p-6">
            <form className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    Full Name
                  </label>
                  <input
                    type="text"
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none transition-colors focus:border-[#FF3B30] dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                    placeholder="e.g., John Smith"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none transition-colors focus:border-[#FF3B30] dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                    placeholder="e.g., john@example.com"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-900 dark:text-gray-100">Subject</label>
                <input
                  type="text"
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none transition-colors focus:border-[#FF3B30] dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                  placeholder="e.g., Question about warranty claim"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-900 dark:text-gray-100">Message</label>
                <textarea
                  rows={4}
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none transition-colors focus:border-[#FF3B30] dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                  placeholder="Please provide details about your issue or question..."
                />
              </div>
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="flex items-center gap-2 rounded-xl bg-[#FF3B30] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#FF6B5B]"
                >
                  <Send className="h-4 w-4" />
                  Submit Request
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Quick Help Links */}
        <div className="mb-12 grid gap-6 md:grid-cols-3">
          {quickLinks.map((link) => (
            <motion.a
              key={link.title}
              href={link.href}
              whileHover={{ y: -4 }}
              className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm transition-all hover:shadow-md dark:bg-gray-800"
            >
              <div className="relative z-10 flex flex-col items-start gap-4">
                <span className="rounded-xl bg-[#FF3B30]/10 p-3 text-[#FF3B30]">
                  <link.icon className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-medium text-gray-900 dark:text-white">{link.title}</h3>
                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    {link.description}
                  </p>
                </div>
              </div>
              <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#FF3B30]/5 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            </motion.a>
          ))}
        </div>

        {/* FAQs Section */}
        <div className="mb-12 rounded-2xl bg-white p-6 shadow-sm dark:bg-gray-800">
          <h2 className="mb-6 text-lg font-medium text-gray-900 dark:text-white">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={false}
                className="overflow-hidden rounded-xl border border-gray-100 dark:border-gray-700"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="flex w-full items-center justify-between p-4 text-left"
                >
                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ rotate: openFaq === index ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDown className="h-5 w-5 text-gray-500" />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="border-t border-gray-100 bg-gray-50 p-4 text-sm text-gray-600 dark:border-gray-700 dark:bg-gray-800/50 dark:text-gray-400">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Footer Note */}
        <div className="text-center">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            For urgent issues, email us at{' '}
            <a
              href="mailto:support@reciptor.com"
              className="font-medium text-[#FF3B30] hover:underline"
            >
              support@reciptor.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
} 