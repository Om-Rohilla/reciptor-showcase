import { motion } from 'framer-motion';
import { CreditCard, ChevronRight } from 'lucide-react';
import type { PaymentDetails, BillingInfo as BillingInfoType } from '@/types/subscription';

interface BillingInfoProps {
  paymentMethod: PaymentDetails;
  billingInfo: BillingInfoType;
  onUpdatePayment: () => void;
}

export const BillingInfo = ({ 
  paymentMethod, 
  billingInfo, 
  onUpdatePayment 
}: BillingInfoProps) => {
  const formatDate = (date: Date | string) => {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    return new Intl.DateTimeFormat('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    }).format(dateObj);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        Billing Information
      </h2>

      {/* Payment Method */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Payment Method
          </h3>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onUpdatePayment}
            className="text-red-500 hover:text-red-600 font-medium"
          >
            Update
          </motion.button>
        </div>
        <div className="mt-4 flex items-center">
          <div className="p-3 bg-gray-100 dark:bg-gray-700 rounded-lg">
            <CreditCard className="w-6 h-6 text-gray-600 dark:text-gray-400" />
          </div>
          <div className="ml-4">
            <p className="text-gray-900 dark:text-white font-medium">
              {paymentMethod.cardType} ending in {paymentMethod.lastFour}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Expires {paymentMethod.expiryDate}
            </p>
          </div>
        </div>
      </div>

      {/* Next Billing */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Next Billing
        </h3>
        <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-600 dark:text-gray-400">
                Next billing date
              </p>
              <p className="text-gray-900 dark:text-white font-medium mt-1">
                {formatDate(billingInfo.nextBillingDate)}
              </p>
            </div>
            <div>
              <p className="text-gray-600 dark:text-gray-400">
                Amount due
              </p>
              <p className="text-gray-900 dark:text-white font-medium mt-1">
                ₹{billingInfo.amount}
              </p>
            </div>
          </div>
          <motion.button
            whileHover={{ x: 4 }}
            className="flex items-center text-red-500 hover:text-red-600 font-medium mt-4"
          >
            View billing history
            <ChevronRight className="w-4 h-4 ml-1" />
          </motion.button>
        </div>
      </div>
    </div>
  );
}; 
 