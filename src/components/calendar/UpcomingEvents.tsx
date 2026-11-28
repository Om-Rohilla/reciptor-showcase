'use client';

import * as React from 'react';
import type { FC } from 'react';
import { motion as Motion } from 'framer-motion';
import { UpcomingEventsProps } from '@/types/calendar';
import { EventChip } from './EventChip';

interface Props {
  events: UpcomingEventsProps['events'];
}

export const UpcomingEvents: FC<Props> = ({ events }) => {
  const sortedEvents = [...events].sort((a, b) => a.daysUntilExpiry - b.daysUntilExpiry);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Upcoming Events
      </h3>

      {sortedEvents.length === 0 ? (
        <Motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-8 text-gray-500 dark:text-gray-400"
        >
          No upcoming events
        </Motion.div>
      ) : (
        <Motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-2"
        >
          {sortedEvents.map((event) => (
            <EventChip
              key={event.id}
              event={event}
            />
          ))}
        </Motion.div>
      )}
    </div>
  );
};
