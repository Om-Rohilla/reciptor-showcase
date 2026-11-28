'use client';

import { Product, WarrantyPeriod } from '@/types/product';
import { Dialog, Transition } from '@headlessui/react';
import { Fragment, useEffect, useState } from 'react';
import { X } from 'lucide-react';

interface ProductFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (product: Product | Omit<Product, 'id' | 'dateAdded'>) => void;
  categories: string[];
  editingProduct: Product | null;
}

export function ProductFormModal({
  isOpen,
  onClose,
  onSubmit,
  categories,
  editingProduct,
}: ProductFormModalProps) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState(categories[0]);
  const [defaultPrice, setDefaultPrice] = useState('');
  const [gst, setGst] = useState('18');
  const [warrantyPeriod, setWarrantyPeriod] = useState<WarrantyPeriod>('1Y');
  const [customWarrantyMonths, setCustomWarrantyMonths] = useState('');
  const [description, setDescription] = useState('');
  const [isFrequentlyUsed, setIsFrequentlyUsed] = useState(false);

  useEffect(() => {
    if (editingProduct) {
      setName(editingProduct.name);
      setCategory(editingProduct.category);
      setDefaultPrice(editingProduct.defaultPrice.toString());
      setGst(editingProduct.gst?.toString() || '18');
      setWarrantyPeriod(editingProduct.warrantyPeriod);
      setCustomWarrantyMonths(editingProduct.customWarrantyMonths?.toString() || '');
      setDescription(editingProduct.description || '');
      setIsFrequentlyUsed(editingProduct.isFrequentlyUsed);
    } else {
      setName('');
      setCategory(categories[0]);
      setDefaultPrice('');
      setGst('18');
      setWarrantyPeriod('1Y');
      setCustomWarrantyMonths('');
      setDescription('');
      setIsFrequentlyUsed(false);
    }
  }, [editingProduct, categories]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const product = {
      ...(editingProduct && { id: editingProduct.id }),
      name,
      category,
      defaultPrice: parseFloat(defaultPrice),
      gst: gst ? parseFloat(gst) : undefined,
      warrantyPeriod,
      ...(warrantyPeriod === 'custom' && {
        customWarrantyMonths: parseInt(customWarrantyMonths),
      }),
      description: description || undefined,
      isFrequentlyUsed,
      ...(editingProduct && { dateAdded: editingProduct.dateAdded }),
    };

    onSubmit(product);
  };

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/25 backdrop-blur-sm dark:bg-black/40" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-white p-6 shadow-xl dark:bg-gray-900">
                <div className="absolute right-4 top-4">
                  <button
                    onClick={onClose}
                    className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-500 dark:text-gray-500 dark:hover:bg-gray-800 dark:hover:text-gray-400"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <Dialog.Title className="text-lg font-medium text-gray-900 dark:text-gray-100">
                  {editingProduct ? 'Edit Product' : 'Add Product'}
                </Dialog.Title>

                <form onSubmit={handleSubmit} className="mt-6 space-y-6">
                  {/* Product Name */}
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-700 dark:text-gray-200"
                    >
                      Product Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="mt-1 block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder-gray-500 focus:border-[#FF3B30] focus:outline-none focus:ring-1 focus:ring-[#FF3B30] dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-400"
                    />
                  </div>

                  {/* Category */}
                  <div>
                    <label
                      htmlFor="category"
                      className="block text-sm font-medium text-gray-700 dark:text-gray-200"
                    >
                      Category
                    </label>
                    <select
                      id="category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="mt-1 block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-[#FF3B30] focus:outline-none focus:ring-1 focus:ring-[#FF3B30] dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
                    >
                      {categories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Price and GST */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="price"
                        className="block text-sm font-medium text-gray-700 dark:text-gray-200"
                      >
                        Default Price (Currency)
                      </label>
                      <input
                        type="number"
                        id="price"
                        value={defaultPrice}
                        onChange={(e) => setDefaultPrice(e.target.value)}
                        required
                        min="0"
                        step="0.01"
                        className="mt-1 block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder-gray-500 focus:border-[#FF3B30] focus:outline-none focus:ring-1 focus:ring-[#FF3B30] dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-400"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="gst"
                        className="block text-sm font-medium text-gray-700 dark:text-gray-200"
                      >
                        GST %
                      </label>
                      <input
                        type="number"
                        id="gst"
                        value={gst}
                        onChange={(e) => setGst(e.target.value)}
                        min="0"
                        max="100"
                        className="mt-1 block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder-gray-500 focus:border-[#FF3B30] focus:outline-none focus:ring-1 focus:ring-[#FF3B30] dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-400"
                      />
                    </div>
                  </div>

                  {/* Warranty Period */}
                  <div>
                    <label
                      htmlFor="warranty"
                      className="block text-sm font-medium text-gray-700 dark:text-gray-200"
                    >
                      Warranty Period
                    </label>
                    <select
                      id="warranty"
                      value={warrantyPeriod}
                      onChange={(e) => setWarrantyPeriod(e.target.value as WarrantyPeriod)}
                      className="mt-1 block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-[#FF3B30] focus:outline-none focus:ring-1 focus:ring-[#FF3B30] dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
                    >
                      <option value="6M">6 Months</option>
                      <option value="1Y">1 Year</option>
                      <option value="2Y">2 Years</option>
                      <option value="custom">Custom</option>
                    </select>

                    {warrantyPeriod === 'custom' && (
                      <div className="mt-2">
                        <input
                          type="number"
                          value={customWarrantyMonths}
                          onChange={(e) => setCustomWarrantyMonths(e.target.value)}
                          placeholder="Number of months"
                          required
                          min="1"
                          className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder-gray-500 focus:border-[#FF3B30] focus:outline-none focus:ring-1 focus:ring-[#FF3B30] dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-400"
                        />
                      </div>
                    )}
                  </div>

                  {/* Description */}
                  <div>
                    <label
                      htmlFor="description"
                      className="block text-sm font-medium text-gray-700 dark:text-gray-200"
                    >
                      Description (Optional)
                    </label>
                    <textarea
                      id="description"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      rows={3}
                      className="mt-1 block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder-gray-500 focus:border-[#FF3B30] focus:outline-none focus:ring-1 focus:ring-[#FF3B30] dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-400"
                    />
                  </div>

                  {/* Frequently Used Toggle */}
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="frequently-used"
                      checked={isFrequentlyUsed}
                      onChange={(e) => setIsFrequentlyUsed(e.target.checked)}
                      className="h-4 w-4 rounded border-gray-300 text-[#FF3B30] focus:ring-[#FF3B30] dark:border-gray-700 dark:bg-gray-800"
                    />
                    <label
                      htmlFor="frequently-used"
                      className="ml-2 block text-sm font-medium text-gray-700 dark:text-gray-200"
                    >
                      Mark as Frequently Used
                    </label>
                  </div>

                  {/* Form Actions */}
                  <div className="mt-6 flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={onClose}
                      className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="rounded-lg bg-[#FF3B30] px-4 py-2 text-sm font-medium text-white hover:bg-[#FF6B5B]"
                    >
                      {editingProduct ? 'Save Changes' : 'Add Product'}
                    </button>
                  </div>
                </form>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
} 