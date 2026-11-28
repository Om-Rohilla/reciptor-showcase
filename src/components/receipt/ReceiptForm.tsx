'use client';

import { Receipt } from '@/types/receipt';
import { Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';

interface ReceiptFormProps {
  receipt: Receipt;
  onReceiptChange: (receipt: Receipt) => void;
}

export function ReceiptForm({ receipt, onReceiptChange }: ReceiptFormProps) {
  const [isCustomWarranty, setIsCustomWarranty] = useState(false);

  const handleCustomerChange = (field: keyof Receipt['customer'], value: string) => {
    onReceiptChange({
      ...receipt,
      customer: {
        ...receipt.customer,
        [field]: value,
      },
    });
  };

  const handleItemChange = (index: number, field: keyof Receipt['items'][0], value: string | number) => {
    const newItems = [...receipt.items];
    newItems[index] = {
      ...newItems[index],
      [field]: field === 'price' || field === 'gst' ? Number(value) : value,
    };
    onReceiptChange({
      ...receipt,
      items: newItems,
    });
  };

  const addItem = () => {
    onReceiptChange({
      ...receipt,
      items: [...receipt.items, { name: '', price: 0, gst: 18 }],
    });
  };

  const removeItem = (index: number) => {
    onReceiptChange({
      ...receipt,
      items: receipt.items.filter((_, i) => i !== index),
    });
  };

  return (
    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
      {/* Customer Info */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Customer Information</h2>
        <div className="mt-4 space-y-4">
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Phone Number *
            </label>
            <input
              type="tel"
              id="phone"
              value={receipt.customer.phone}
              onChange={(e) => handleCustomerChange('phone', e.target.value)}
              className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-500 focus:border-[#FF3B30] focus:outline-none focus:ring-1 focus:ring-[#FF3B30] dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-400"
              placeholder="Enter phone number"
              required
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Email (optional)
            </label>
            <input
              type="email"
              id="email"
              value={receipt.customer.email}
              onChange={(e) => handleCustomerChange('email', e.target.value)}
              className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-500 focus:border-[#FF3B30] focus:outline-none focus:ring-1 focus:ring-[#FF3B30] dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-400"
              placeholder="Enter email address"
            />
          </div>
        </div>
      </div>

      {/* Store Info (Read-only) */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Store Information</h2>
        <div className="mt-4 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Store Name</label>
            <input
              type="text"
              value={receipt.store.name}
              className="mt-1 block w-full rounded-lg border border-gray-300 bg-gray-50 px-3 py-2 text-gray-900 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
              disabled
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Address</label>
            <input
              type="text"
              value={receipt.store.address}
              className="mt-1 block w-full rounded-lg border border-gray-300 bg-gray-50 px-3 py-2 text-gray-900 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
              disabled
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Phone</label>
            <input
              type="text"
              value={receipt.store.phone}
              className="mt-1 block w-full rounded-lg border border-gray-300 bg-gray-50 px-3 py-2 text-gray-900 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
              disabled
            />
          </div>
        </div>
      </div>

      {/* Product List */}
      <div>
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Product List</h2>
          <button
            type="button"
            onClick={addItem}
            className="flex items-center gap-1 rounded-lg bg-[#FF3B30] px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-[#FF6B5B]"
          >
            <Plus className="h-4 w-4" />
            Add Item
          </button>
        </div>
        <div className="mt-4 space-y-4">
          {receipt.items.map((item, index) => (
            <div key={index} className="relative rounded-lg border border-gray-200 p-4 dark:border-gray-700">
              <div className="absolute right-2 top-2">
                {receipt.items.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeItem(index)}
                    className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Product Name
                  </label>
                  <input
                    type="text"
                    value={item.name}
                    onChange={(e) => handleItemChange(index, 'name', e.target.value)}
                    className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-500 focus:border-[#FF3B30] focus:outline-none focus:ring-1 focus:ring-[#FF3B30] dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-400"
                    placeholder="Enter product name"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Price
                    </label>
                    <input
                      type="number"
                      value={item.price}
                      onChange={(e) => handleItemChange(index, 'price', e.target.value)}
                      className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-500 focus:border-[#FF3B30] focus:outline-none focus:ring-1 focus:ring-[#FF3B30] dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-400"
                      placeholder="0.00"
                      min="0"
                      step="0.01"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      GST (%)
                    </label>
                    <input
                      type="number"
                      value={item.gst}
                      onChange={(e) => handleItemChange(index, 'gst', e.target.value)}
                      className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-500 focus:border-[#FF3B30] focus:outline-none focus:ring-1 focus:ring-[#FF3B30] dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-400"
                      placeholder="18"
                      min="0"
                      max="100"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Warranty Info */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Warranty Information</h2>
        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Warranty Period
          </label>
          <select
            value={receipt.warranty.period}
            onChange={(e) => {
              const value = e.target.value as Receipt['warranty']['period'];
              setIsCustomWarranty(value === 'custom');
              onReceiptChange({
                ...receipt,
                warranty: { period: value },
              });
            }}
            className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:border-[#FF3B30] focus:outline-none focus:ring-1 focus:ring-[#FF3B30] dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
          >
            <option value="6M">6 Months</option>
            <option value="1Y">1 Year</option>
            <option value="2Y">2 Years</option>
            <option value="custom">Custom</option>
          </select>
          {isCustomWarranty && (
            <input
              type="text"
              placeholder="Enter custom warranty period"
              className="mt-2 block w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-500 focus:border-[#FF3B30] focus:outline-none focus:ring-1 focus:ring-[#FF3B30] dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-400"
            />
          )}
        </div>
      </div>

      {/* Return Policy */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Return Policy</h2>
        <div className="mt-4">
          <textarea
            value={receipt.returnPolicy}
            onChange={(e) =>
              onReceiptChange({
                ...receipt,
                returnPolicy: e.target.value,
              })
            }
            rows={3}
            className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-500 focus:border-[#FF3B30] focus:outline-none focus:ring-1 focus:ring-[#FF3B30] dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-400"
            placeholder="Enter return policy"
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          className="flex-1 rounded-lg bg-gradient-to-r from-[#FF3B30] to-[#FF6B5B] px-4 py-2 text-center font-medium text-white shadow-sm transition-all hover:from-[#FF6B5B] hover:to-[#FF3B30]"
        >
          Send Receipt
        </button>
        <button
          type="button"
          className="flex-1 rounded-lg border border-[#FF3B30] px-4 py-2 text-center font-medium text-[#FF3B30] transition-colors hover:bg-[#FF3B30] hover:text-white dark:border-[#FF6B5B] dark:text-[#FF6B5B] dark:hover:bg-[#FF6B5B] dark:hover:text-white"
        >
          Download PDF
        </button>
      </div>
    </form>
  );
} 