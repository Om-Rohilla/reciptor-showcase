'use client';

import { Calendar, ChevronDown, Search } from 'lucide-react';
import { Fragment } from 'react';
import { Menu, Transition } from '@headlessui/react';
import { format } from 'date-fns';
import { DayPicker } from 'react-day-picker';
import 'react-day-picker/dist/style.css';

interface FilterBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  dateRange: { start: Date | null; end: Date | null };
  onDateRangeChange: (range: { start: Date | null; end: Date | null }) => void;
  warrantyFilter: 'all' | 'active' | 'expired';
  onWarrantyFilterChange: (filter: 'all' | 'active' | 'expired') => void;
  sortConfig: {
    field: 'date' | 'amount';
    direction: 'asc' | 'desc';
  };
  onSortChange: (config: { field: 'date' | 'amount'; direction: 'asc' | 'desc' }) => void;
}

export function FilterBar({
  searchQuery,
  onSearchChange,
  dateRange,
  onDateRangeChange,
  warrantyFilter,
  onWarrantyFilterChange,
  sortConfig,
  onSortChange,
}: FilterBarProps) {
  return (
    <div className="flex flex-col gap-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:flex-row sm:items-center sm:justify-between">
      {/* Search Input */}
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by phone, bill number, or product..."
          className="w-full rounded-lg border border-gray-300 bg-white pl-9 pr-4 py-2 text-sm text-gray-900 placeholder-gray-500 focus:border-[#FF3B30] focus:outline-none focus:ring-1 focus:ring-[#FF3B30] dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-400"
        />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2">
        {/* Date Range Filter */}
        <Menu as="div" className="relative">
          <Menu.Button className="flex items-center gap-1.5 rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800">
            <Calendar className="h-4 w-4" />
            {dateRange.start && dateRange.end ? (
              <span>
                {format(dateRange.start, 'MMM d')} - {format(dateRange.end, 'MMM d')}
              </span>
            ) : (
              <span>Date Range</span>
            )}
            <ChevronDown className="h-4 w-4" />
          </Menu.Button>
          <Transition
            as={Fragment}
            enter="transition ease-out duration-100"
            enterFrom="transform opacity-0 scale-95"
            enterTo="transform opacity-100 scale-100"
            leave="transition ease-in duration-75"
            leaveFrom="transform opacity-100 scale-100"
            leaveTo="transform opacity-0 scale-95"
          >
            <Menu.Items className="absolute right-0 z-10 mt-2 w-auto origin-top-right rounded-lg bg-white p-2 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none dark:bg-gray-800">
              <DayPicker
                mode="range"
                defaultMonth={dateRange.start || new Date()}
                selected={{
                  from: dateRange.start || undefined,
                  to: dateRange.end || undefined,
                }}
                onSelect={(range) => {
                  if (range?.from && range?.to) {
                    onDateRangeChange({
                      start: range.from,
                      end: range.to,
                    });
                  } else {
                    onDateRangeChange({
                      start: null,
                      end: null,
                    });
                  }
                }}
                classNames={{
                  months: 'flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0',
                  month: 'space-y-4',
                  caption: 'flex justify-center pt-1 relative items-center',
                  caption_label: 'text-sm font-medium text-gray-900 dark:text-gray-100',
                  nav: 'space-x-1 flex items-center',
                  nav_button:
                    'h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100 flex items-center justify-center',
                  nav_button_previous: 'absolute left-1',
                  nav_button_next: 'absolute right-1',
                  table: 'w-full border-collapse space-y-1',
                  head_row: 'flex',
                  head_cell:
                    'text-gray-500 dark:text-gray-400 rounded-md w-8 font-normal text-[0.8rem]',
                  row: 'flex w-full mt-2',
                  cell: 'text-center text-sm p-0 relative [&:has([aria-selected])]:bg-gray-100 dark:[&:has([aria-selected])]:bg-gray-800 first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20',
                  day: 'h-8 w-8 p-0 font-normal aria-selected:opacity-100 flex items-center justify-center',
                  day_selected:
                    'bg-[#FF3B30] text-white hover:bg-[#FF6B5B] hover:text-white focus:bg-[#FF3B30] focus:text-white',
                  day_today: 'bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-gray-100',
                  day_outside: 'text-gray-500 opacity-50 dark:text-gray-400',
                  day_disabled: 'text-gray-500 opacity-50 dark:text-gray-400',
                  day_range_middle:
                    'aria-selected:bg-gray-100 aria-selected:text-gray-900 dark:aria-selected:bg-gray-800 dark:aria-selected:text-gray-100',
                  day_hidden: 'invisible',
                }}
              />
              <div className="mt-4 flex justify-end border-t border-gray-100 pt-4 dark:border-gray-700">
                <button
                  onClick={() => onDateRangeChange({ start: null, end: null })}
                  className="text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                >
                  Clear dates
                </button>
              </div>
            </Menu.Items>
          </Transition>
        </Menu>

        {/* Warranty Filter */}
        <Menu as="div" className="relative">
          <Menu.Button className="flex items-center gap-1.5 rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800">
            <span>
              Warranty:{' '}
              {warrantyFilter === 'all'
                ? 'All'
                : warrantyFilter === 'active'
                ? 'Active'
                : 'Expired'}
            </span>
            <ChevronDown className="h-4 w-4" />
          </Menu.Button>
          <Transition
            as={Fragment}
            enter="transition ease-out duration-100"
            enterFrom="transform opacity-0 scale-95"
            enterTo="transform opacity-100 scale-100"
            leave="transition ease-in duration-75"
            leaveFrom="transform opacity-100 scale-100"
            leaveTo="transform opacity-0 scale-95"
          >
            <Menu.Items className="absolute right-0 z-10 mt-2 w-40 origin-top-right rounded-lg bg-white p-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none dark:bg-gray-800">
              <Menu.Item>
                {({ active }) => (
                  <button
                    onClick={() => onWarrantyFilterChange('all')}
                    className={`${
                      active
                        ? 'bg-gray-100 text-gray-900 dark:bg-gray-700 dark:text-gray-100'
                        : 'text-gray-700 dark:text-gray-200'
                    } flex w-full items-center rounded-md px-3 py-2 text-sm`}
                  >
                    All
                  </button>
                )}
              </Menu.Item>
              <Menu.Item>
                {({ active }) => (
                  <button
                    onClick={() => onWarrantyFilterChange('active')}
                    className={`${
                      active
                        ? 'bg-gray-100 text-gray-900 dark:bg-gray-700 dark:text-gray-100'
                        : 'text-gray-700 dark:text-gray-200'
                    } flex w-full items-center rounded-md px-3 py-2 text-sm`}
                  >
                    Active
                  </button>
                )}
              </Menu.Item>
              <Menu.Item>
                {({ active }) => (
                  <button
                    onClick={() => onWarrantyFilterChange('expired')}
                    className={`${
                      active
                        ? 'bg-gray-100 text-gray-900 dark:bg-gray-700 dark:text-gray-100'
                        : 'text-gray-700 dark:text-gray-200'
                    } flex w-full items-center rounded-md px-3 py-2 text-sm`}
                  >
                    Expired
                  </button>
                )}
              </Menu.Item>
            </Menu.Items>
          </Transition>
        </Menu>

        {/* Sort Options */}
        <Menu as="div" className="relative">
          <Menu.Button className="flex items-center gap-1.5 rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800">
            <span>
              Sort by:{' '}
              {sortConfig.field === 'date'
                ? `Date (${sortConfig.direction === 'asc' ? 'Oldest' : 'Newest'})`
                : `Amount (${sortConfig.direction === 'asc' ? 'Low → High' : 'High → Low'})`}
            </span>
            <ChevronDown className="h-4 w-4" />
          </Menu.Button>
          <Transition
            as={Fragment}
            enter="transition ease-out duration-100"
            enterFrom="transform opacity-0 scale-95"
            enterTo="transform opacity-100 scale-100"
            leave="transition ease-in duration-75"
            leaveFrom="transform opacity-100 scale-100"
            leaveTo="transform opacity-0 scale-95"
          >
            <Menu.Items className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-lg bg-white p-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none dark:bg-gray-800">
              <Menu.Item>
                {({ active }) => (
                  <button
                    onClick={() => onSortChange({ field: 'date', direction: 'desc' })}
                    className={`${
                      active
                        ? 'bg-gray-100 text-gray-900 dark:bg-gray-700 dark:text-gray-100'
                        : 'text-gray-700 dark:text-gray-200'
                    } flex w-full items-center rounded-md px-3 py-2 text-sm`}
                  >
                    Newest First
                  </button>
                )}
              </Menu.Item>
              <Menu.Item>
                {({ active }) => (
                  <button
                    onClick={() => onSortChange({ field: 'date', direction: 'asc' })}
                    className={`${
                      active
                        ? 'bg-gray-100 text-gray-900 dark:bg-gray-700 dark:text-gray-100'
                        : 'text-gray-700 dark:text-gray-200'
                    } flex w-full items-center rounded-md px-3 py-2 text-sm`}
                  >
                    Oldest First
                  </button>
                )}
              </Menu.Item>
              <Menu.Item>
                {({ active }) => (
                  <button
                    onClick={() => onSortChange({ field: 'amount', direction: 'desc' })}
                    className={`${
                      active
                        ? 'bg-gray-100 text-gray-900 dark:bg-gray-700 dark:text-gray-100'
                        : 'text-gray-700 dark:text-gray-200'
                    } flex w-full items-center rounded-md px-3 py-2 text-sm`}
                  >
                    Amount: High → Low
                  </button>
                )}
              </Menu.Item>
              <Menu.Item>
                {({ active }) => (
                  <button
                    onClick={() => onSortChange({ field: 'amount', direction: 'asc' })}
                    className={`${
                      active
                        ? 'bg-gray-100 text-gray-900 dark:bg-gray-700 dark:text-gray-100'
                        : 'text-gray-700 dark:text-gray-200'
                    } flex w-full items-center rounded-md px-3 py-2 text-sm`}
                  >
                    Amount: Low → High
                  </button>
                )}
              </Menu.Item>
            </Menu.Items>
          </Transition>
        </Menu>
      </div>
    </div>
  );
} 