'use client';

import { motion } from 'framer-motion';
import { CalendarGridProps } from '@/types/calendar';
import { EventChip } from './EventChip';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const CalendarGrid = ({
  days,
  events,
  today,
  onDateSelect,
}: CalendarGridProps) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
      {/* Weekday Headers */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {WEEKDAYS.map((day) => (
          <div
            key={day}
            className="text-center text-sm font-medium text-gray-500 dark:text-gray-400 py-2"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1">
        {days.map((day, index) => (
          <motion.div
            key={day.date.toISOString()}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.01 }}
            className={`
              min-h-24 p-1 border dark:border-gray-700 rounded-md
              ${day.isCurrentMonth ? 'bg-white dark:bg-gray-800' : 'bg-gray-50 dark:bg-gray-900'}
              ${day.isToday ? 'ring-2 ring-blue-500 ring-offset-2 dark:ring-offset-gray-900' : ''}
              hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors
              cursor-pointer
            `}
            onClick={() => onDateSelect?.(day.date)}
          >
            {/* Date Number */}
            <div className={`
              text-sm font-medium mb-1 p-1 rounded-full w-7 h-7 flex items-center justify-center
              ${day.isCurrentMonth ? 'text-gray-900 dark:text-white' : 'text-gray-400 dark:text-gray-500'}
              ${day.isToday ? 'bg-blue-500 text-white' : ''}
            `}>
              {day.date.getDate()}
            </div>

            {/* Events */}
            <div className="space-y-1">
              {day.events.map((event) => (
                <EventChip
                  key={event.id}
                  event={event}
                  isCompact
                />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
