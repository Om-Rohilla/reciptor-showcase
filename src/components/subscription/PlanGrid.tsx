import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import type { Plan } from '@/types/subscription';

interface PlanGridProps {
  plans: Plan[];
  currentPlan: Plan;
  onSelectPlan: (plan: Plan) => void;
}

export const PlanGrid = ({ plans, currentPlan, onSelectPlan }: PlanGridProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {plans.map((plan) => (
        <motion.div
          key={plan.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ y: -4 }}
          className={`
            relative bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm
            ${plan.isBestValue ? 'border-2 border-red-500' : 'border border-gray-200 dark:border-gray-700'}
          `}
        >
          {plan.isBestValue && (
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
              <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                BEST VALUE
              </span>
            </div>
          )}

          <div className="mb-6">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              {plan.name}
            </h3>
            <div className="mt-2 flex items-baseline">
              <span className="text-3xl font-bold text-gray-900 dark:text-white">
                {plan.currency === 'USD' ? '₹' : ''}
                {plan.price}
              </span>
              <span className="ml-2 text-gray-600 dark:text-gray-400">
                /{plan.interval}
              </span>
            </div>
          </div>

          <div className="space-y-4 mb-8">
            {plan.features.map((feature, idx) => (
              <div key={typeof feature === 'string' ? feature : feature.name} className="flex items-center">
                <div className="flex-shrink-0 w-5 h-5 text-green-500">
                  <Check className="w-full h-full" />
                </div>
                <p className="ml-3 text-gray-600 dark:text-gray-400">
                  {typeof feature === 'string' ? feature : feature.name}
                </p>
              </div>
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelectPlan(plan)}
            className={`
              w-full py-3 px-4 rounded-lg font-medium
              ${currentPlan.id === plan.id
                ? 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white cursor-default'
                : plan.isBestValue
                ? 'bg-red-500 text-white hover:bg-red-600'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600'
              }
            `}
          >
            {currentPlan.id === plan.id ? 'Current Plan' : 'Select Plan'}
          </motion.button>
        </motion.div>
      ))}
    </div>
  );
}; 
 