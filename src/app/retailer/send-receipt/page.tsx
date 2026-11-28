'use client';

import { useState } from 'react';
import { ReceiptForm } from '@/components/receipt/ReceiptForm';
import { ReceiptPreview } from '@/components/receipt/ReceiptPreview';
import { Receipt } from '@/types/receipt';

const defaultReceipt: Receipt = {
  customer: {
    phone: '',
    email: '',
  },
  store: {
    name: 'ABC Electronics',
    address: '123 Tech Street, Digital City, 12345',
    phone: '+1 (555) 123-4567',
  },
  items: [
    {
      name: '',
      price: 0,
      gst: 18,
    },
  ],
  billInfo: {
    date: new Date(),
    number: `RCP-${new Date().getFullYear()}-${Math.random().toString(36).substr(2, 4).toUpperCase()}`,
  },
  warranty: {
    period: '1Y',
  },
  returnPolicy: 'Returns accepted within 7 days.',
};

export default function SendReceipt() {
  const [receipt, setReceipt] = useState<Receipt>(defaultReceipt);

  const handleReceiptChange = (updatedReceipt: Receipt) => {
    setReceipt(updatedReceipt);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl dark:text-gray-100">
          Send Receipt
        </h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Create and send digital receipts to your customers
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Left Panel: Receipt Form */}
        <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <ReceiptForm receipt={receipt} onReceiptChange={handleReceiptChange} />
        </div>

        {/* Right Panel: Receipt Preview */}
        <div className="lg:sticky lg:top-6">
          <ReceiptPreview receipt={receipt} />
        </div>
      </div>
    </div>
  );
}
