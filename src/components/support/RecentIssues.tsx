'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, ChevronDown } from 'lucide-react';
import { Issue } from '@/types/support';

interface RecentIssuesProps {
  issues: Issue[];
}

export function RecentIssues({ issues }: RecentIssuesProps) {
  const [openIssueId, setOpenIssueId] = useState<string | null>(null);

  const toggleIssue = (id: string) => {
    setOpenIssueId(openIssueId === id ? null : id);
  };

  return (
    <div className="space-y-2">
      {issues.map((issue) => (
        <div key={issue.id}>
          <button
            onClick={() => toggleIssue(issue.id)}
            className="w-full flex items-start justify-between p-2 bg-gray-50 dark:bg-gray-700/50 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <div className="flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-[#FF3B30] mt-0.5" />
              <div className="text-left">
                <p className="font-medium text-sm text-gray-900 dark:text-white">
                  {issue.title}
                </p>
                <p className="text-xs text-gray-500">
                  {new Date(issue.date).toLocaleDateString()}
                </p>
              </div>
            </div>
            <ChevronDown
              className={`w-4 h-4 text-gray-500 transition-transform ${
                openIssueId === issue.id ? 'rotate-180' : ''
              }`}
            />
          </button>
          <AnimatePresence>
            {openIssueId === issue.id && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.1 }}
                className="overflow-hidden"
              >
                <div className="p-2 bg-gray-50 dark:bg-gray-700/50 rounded-md mt-1">
                  <p className="text-gray-600 dark:text-gray-300 text-xs">
                    {issue.description}
                  </p>
                  <div className="mt-2 flex items-center justify-between">
                    <span
                      className={`text-xs px-1.5 py-0.5 rounded-full ${
                        issue.status === 'open'
                          ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300'
                          : 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                      }`}
                    >
                      {issue.status.charAt(0).toUpperCase() + issue.status.slice(1)}
                    </span>
                    <button className="text-xs text-[#FF3B30] hover:underline">
                      View Details
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
} 