'use client';

import { useState, useId } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

const faqs: FAQItem[] = [
  {
    id: '1',
    question: 'How do I upload a receipt?',
    answer: 'To upload a receipt, go to your dashboard and click the "Upload Receipt" button. You can either drag and drop your receipt image/PDF or click to select from your device. We support common image formats (JPG, PNG) and PDF files. Make sure the receipt is clearly visible and all important information is readable.',
    category: 'Receipts',
  },
  {
    id: '2',
    question: 'How do I track my warranty claims?',
    answer: 'You can track your warranty claims from the "Claims" section in your dashboard. Each claim shows its current status, timeline, and any required actions. Click on a specific claim to view detailed information and updates.',
    category: 'Claims',
  },
  {
    id: '3',
    question: 'What happens if I lose my warranty card?',
    answer: "If you've lost your warranty card, don't worry! As long as you have your purchase receipt and the product is within its warranty period, we can help you file a claim. Upload your receipt and provide the product details in the claim form.",
    category: 'Warranty',
  },
  {
    id: '4',
    question: 'Can I export my receipt data?',
    answer: 'Yes, you can export your receipt data in various formats (CSV, PDF) from the "Analytics" section. Select the date range and the receipts you want to export, then click the "Export" button to download your data.',
    category: 'Data',
  },
  {
    id: '5',
    question: 'How do I contact customer support?',
    answer: 'Our support team is available through email at support@reciptor.com. For faster resolution, please include your account email and any relevant receipt or claim numbers in your message.',
    category: 'Support',
  },
];

interface FAQAccordionProps {
  initialOpenId?: string;
}

export function FAQAccordion({ initialOpenId }: FAQAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(initialOpenId || null);
  const accordionId = useId();

  const toggleFAQ = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="space-y-3">
      {faqs.map((faq) => (
        <div
          key={`${accordionId}-${faq.id}`}
          className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden"
          suppressHydrationWarning
        >
          <button
            onClick={() => toggleFAQ(faq.id)}
            className="w-full flex items-center justify-between p-3 text-left bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
          >
            <div className="flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-[#FF3B30]" />
              <span className="font-medium text-gray-900 dark:text-white text-sm">
                {faq.question}
              </span>
            </div>
            <ChevronDown
              className={`w-4 h-4 text-gray-500 transition-transform ${
                openId === faq.id ? 'rotate-180' : ''
              }`}
            />
          </button>
          <AnimatePresence>
            {openId === faq.id && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.1 }}
              >
                <div className="p-3 bg-gray-50 dark:bg-gray-700/50 border-t border-gray-200 dark:border-gray-700">
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
} 