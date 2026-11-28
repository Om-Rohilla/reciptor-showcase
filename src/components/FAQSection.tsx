'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FAQItemProps {
  question: string;
  answer: string;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div 
      className="border-b border-gray-200 last:border-b-0 bg-white bg-opacity-80 rounded-lg overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-5 px-6 flex items-center justify-between focus:outline-none group"
      >
        <h3 className="text-left text-lg font-medium text-gray-800 group-hover:text-[#FF3B30] transition-colors duration-200">
          {question}
        </h3>
        <div className="flex-shrink-0 ml-2">
          {isOpen ? (
            <ChevronUp className="h-5 w-5 text-[#FF3B30]" />
          ) : (
            <ChevronDown className="h-5 w-5 text-gray-500 group-hover:text-[#FF3B30] transition-colors duration-200" />
          )}
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="pb-5 px-6 text-gray-600 text-base leading-relaxed">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export const FAQSection: React.FC = () => {
  const faqs = [
    {
      question: 'How does Reciptor work?',
      answer: 'Reciptor uses AI to scan and process your receipts. Simply take a photo of your receipt, and our system will extract all the important information, organize it, and track warranty periods and return windows for you.'
    },
    {
      question: 'When will Reciptor be available?',
      answer: 'We\'re currently in the final stages of development. Join our waitlist to be among the first to know when we launch and to receive exclusive early access.'
    },
    {
      question: 'Will I be able to export my receipts?',
      answer: 'Yes! You\'ll be able to export your receipts and related data in various formats, including PDF and CSV, making it easy to use for tax purposes or expense reporting.'
    },
    {
      question: 'Is Reciptor secure?',
      answer: 'Absolutely. We use bank-level encryption to protect your data. Your privacy and security are our top priorities, and we never share your information with third parties without your explicit consent.'
    },
    {
      question: 'What types of receipts can Reciptor process?',
      answer: 'Reciptor can process both physical paper receipts (via photo) and digital receipts (via email forwarding or upload). Our AI is trained to handle receipts from virtually any retailer or service provider.'
    }
  ];

  return (
    <section id="faq" className="w-full py-16 md:py-24 relative">
      {/* Dotted background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="w-full h-full" 
          style={{ 
            backgroundImage: 'radial-gradient(#FF3B30 1px, transparent 1px)', 
            backgroundSize: '20px 20px'
          }}
        />
      </div>
      
      <div className="max-w-3xl mx-auto px-4 sm:px-6 relative z-10">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Everything you need to know about Reciptor
          </p>
        </motion.div>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <FAQItem key={index} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection; 