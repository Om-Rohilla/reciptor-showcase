'use client';

import { WarrantyClaim } from '@/types/warranty';
import { Dialog, Transition } from '@headlessui/react';
import { format } from 'date-fns';
import { Fragment } from 'react';
import { ReceiptPreview } from '@/components/receipt/ReceiptPreview';
import { CheckCircle, Clock, MessageCircle, X, XCircle } from 'lucide-react';

interface ClaimDetailsModalProps {
  claim: WarrantyClaim | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ClaimDetailsModal({ claim, isOpen, onClose }: ClaimDetailsModalProps) {
  if (!claim) return null;

  const getStatusIcon = (status: WarrantyClaim['status']) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-4 w-4" />;
      case 'approved':
        return <CheckCircle className="h-4 w-4" />;
      case 'rejected':
        return <XCircle className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status: WarrantyClaim['status']) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-50 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'approved':
        return 'bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400';
      case 'rejected':
        return 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400';
    }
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
              <Dialog.Panel className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-xl dark:bg-gray-900">
                <div className="absolute right-4 top-4">
                  <button
                    onClick={onClose}
                    className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-500 dark:text-gray-500 dark:hover:bg-gray-800 dark:hover:text-gray-400"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 divide-y divide-gray-100 dark:divide-gray-800 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
                  {/* Left Panel: Receipt Preview */}
                  <div className="p-6">
                    <h2 className="mb-4 text-lg font-medium text-gray-900 dark:text-gray-100">
                      Receipt Details
                    </h2>
                    <div className="rounded-lg border border-gray-100 dark:border-gray-800">
                      <ReceiptPreview receipt={claim.receipt} />
                    </div>
                  </div>

                  {/* Right Panel: Claim Details */}
                  <div className="flex flex-col p-6">
                    <h2 className="mb-4 text-lg font-medium text-gray-900 dark:text-gray-100">
                      Claim Details
                    </h2>

                    {/* Issue Description */}
                    <div className="mb-6">
                      <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100">
                        Issue Reported
                      </h3>
                      <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        {claim.issueDescription}
                      </p>
                    </div>

                    {/* Timeline */}
                    <div className="mb-6">
                      <h3 className="mb-4 text-sm font-medium text-gray-900 dark:text-gray-100">
                        Timeline
                      </h3>
                      <div className="space-y-4">
                        {claim.timeline.map((event, index) => (
                          <div key={index} className="flex items-start gap-3">
                            <div
                              className={`mt-0.5 rounded-full p-1 ${getStatusColor(event.status)}`}
                            >
                              {getStatusIcon(event.status)}
                            </div>
                            <div>
                              <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                                {event.comment}
                              </p>
                              <p className="text-xs text-gray-500 dark:text-gray-400">
                                {format(event.date, 'dd MMM yyyy, HH:mm')}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Comments */}
                    <div className="mt-auto">
                      <h3 className="mb-4 text-sm font-medium text-gray-900 dark:text-gray-100">
                        Comments
                      </h3>
                      <div className="space-y-4">
                        {claim.comments?.map((comment) => (
                          <div
                            key={comment.id}
                            className={`flex items-start gap-3 ${
                              comment.author === 'retailer' ? 'flex-row-reverse' : ''
                            }`}
                          >
                            <div
                              className={`rounded-full bg-gray-100 p-2 dark:bg-gray-800 ${
                                comment.author === 'retailer'
                                  ? 'bg-[#FF3B30]/10 text-[#FF3B30] dark:bg-[#FF3B30]/20'
                                  : ''
                              }`}
                            >
                              <MessageCircle className="h-4 w-4" />
                            </div>
                            <div
                              className={`flex-1 space-y-1 ${
                                comment.author === 'retailer' ? 'text-right' : ''
                              }`}
                            >
                              <p className="text-sm text-gray-900 dark:text-gray-100">
                                {comment.message}
                              </p>
                              <p className="text-xs text-gray-500 dark:text-gray-400">
                                {format(comment.date, 'dd MMM yyyy, HH:mm')}
                              </p>
                            </div>
                          </div>
                        ))}

                        {/* Comment Input */}
                        <div className="mt-4 flex items-center gap-2">
                          <input
                            type="text"
                            placeholder="Type your message..."
                            className="flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder-gray-500 focus:border-[#FF3B30] focus:outline-none focus:ring-1 focus:ring-[#FF3B30] dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-400"
                          />
                          <button className="rounded-lg bg-[#FF3B30] px-4 py-2 text-sm font-medium text-white hover:bg-[#FF6B5B]">
                            Send
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
} 