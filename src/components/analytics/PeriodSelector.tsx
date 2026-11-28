import { motion } from 'framer-motion';
import type { TimePeriod } from '@/types/analytics';

interface PeriodSelectorProps {
  selected: TimePeriod;
  onChange: (period: TimePeriod) => void;
}

const periods: TimePeriod[] = ['1M', '3M', '6M', '1Y'];

export const PeriodSelector = ({ selected, onChange }: PeriodSelectorProps) => {
  return (
    <div className="flex items-center space-x-2 bg-white dark:bg-gray-800 rounded-lg p-1 w-fit">
      {periods.map((period) => (
        <button
          key={period}
          onClick={() => onChange(period)}
          className="relative"
        >
          {selected === period && (
            <motion.div
              layoutId="periodSelector"
              className="absolute inset-0 bg-[#FF3B30] dark:bg-[#FF6B5B] rounded-md"
              transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
            />
          )}
          <span
            className={`relative px-4 py-2 text-sm font-medium rounded-md transition-colors ${
              selected === period
                ? 'text-white'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            {period}
          </span>
        </button>
      ))}
    </div>
  );
}; 