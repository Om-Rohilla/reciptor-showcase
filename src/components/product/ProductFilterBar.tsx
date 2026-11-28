'use client';

import { WarrantyPeriod } from '@/types/product';
import { ChevronDown, Search } from 'lucide-react';
import { Fragment } from 'react';
import { Menu, Transition } from '@headlessui/react';

interface ProductFilterBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  categoryFilter: string;
  onCategoryFilterChange: (category: string) => void;
  warrantyFilter: WarrantyPeriod | 'all';
  onWarrantyFilterChange: (warranty: WarrantyPeriod | 'all') => void;
  availabilityFilter: 'all' | 'frequent' | 'regular';
  onAvailabilityFilterChange: (availability: 'all' | 'frequent' | 'regular') => void;
  categories: string[];
}

export function ProductFilterBar({
  searchQuery,
  onSearchChange,
  categoryFilter,
  onCategoryFilterChange,
  warrantyFilter,
  onWarrantyFilterChange,
  availabilityFilter,
  onAvailabilityFilterChange,
  categories,
}: ProductFilterBarProps) {
  return (
    <div className="flex flex-col gap-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:flex-row sm:items-center sm:justify-between">
      {/* Search Input */}
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by name, category, or ID..."
          className="w-full rounded-lg border border-gray-300 bg-white pl-9 pr-4 py-2 text-sm text-gray-900 placeholder-gray-500 focus:border-[#FF3B30] focus:outline-none focus:ring-1 focus:ring-[#FF3B30] dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-400"
        />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2">
        {/* Category Filter */}
        <Menu as="div" className="relative">
          <Menu.Button className="flex items-center gap-1.5 rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800">
            <span>
              Category:{' '}
              {categoryFilter === 'all' ? 'All' : categoryFilter}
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
                    onClick={() => onCategoryFilterChange('all')}
                    className={`${
                      active
                        ? 'bg-gray-100 text-gray-900 dark:bg-gray-700 dark:text-gray-100'
                        : 'text-gray-700 dark:text-gray-200'
                    } flex w-full items-center rounded-md px-3 py-2 text-sm`}
                  >
                    All Categories
                  </button>
                )}
              </Menu.Item>
              {categories.map((category) => (
                <Menu.Item key={category}>
                  {({ active }) => (
                    <button
                      onClick={() => onCategoryFilterChange(category)}
                      className={`${
                        active
                          ? 'bg-gray-100 text-gray-900 dark:bg-gray-700 dark:text-gray-100'
                          : 'text-gray-700 dark:text-gray-200'
                      } flex w-full items-center rounded-md px-3 py-2 text-sm`}
                    >
                      {category}
                    </button>
                  )}
                </Menu.Item>
              ))}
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
                : warrantyFilter === '6M'
                ? '6 Months'
                : warrantyFilter === '1Y'
                ? '1 Year'
                : warrantyFilter === '2Y'
                ? '2 Years'
                : 'Custom'}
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
                    onClick={() => onWarrantyFilterChange('6M')}
                    className={`${
                      active
                        ? 'bg-gray-100 text-gray-900 dark:bg-gray-700 dark:text-gray-100'
                        : 'text-gray-700 dark:text-gray-200'
                    } flex w-full items-center rounded-md px-3 py-2 text-sm`}
                  >
                    6 Months
                  </button>
                )}
              </Menu.Item>
              <Menu.Item>
                {({ active }) => (
                  <button
                    onClick={() => onWarrantyFilterChange('1Y')}
                    className={`${
                      active
                        ? 'bg-gray-100 text-gray-900 dark:bg-gray-700 dark:text-gray-100'
                        : 'text-gray-700 dark:text-gray-200'
                    } flex w-full items-center rounded-md px-3 py-2 text-sm`}
                  >
                    1 Year
                  </button>
                )}
              </Menu.Item>
              <Menu.Item>
                {({ active }) => (
                  <button
                    onClick={() => onWarrantyFilterChange('2Y')}
                    className={`${
                      active
                        ? 'bg-gray-100 text-gray-900 dark:bg-gray-700 dark:text-gray-100'
                        : 'text-gray-700 dark:text-gray-200'
                    } flex w-full items-center rounded-md px-3 py-2 text-sm`}
                  >
                    2 Years
                  </button>
                )}
              </Menu.Item>
              <Menu.Item>
                {({ active }) => (
                  <button
                    onClick={() => onWarrantyFilterChange('custom')}
                    className={`${
                      active
                        ? 'bg-gray-100 text-gray-900 dark:bg-gray-700 dark:text-gray-100'
                        : 'text-gray-700 dark:text-gray-200'
                    } flex w-full items-center rounded-md px-3 py-2 text-sm`}
                  >
                    Custom
                  </button>
                )}
              </Menu.Item>
            </Menu.Items>
          </Transition>
        </Menu>

        {/* Availability Filter */}
        <Menu as="div" className="relative">
          <Menu.Button className="flex items-center gap-1.5 rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800">
            <span>
              Show:{' '}
              {availabilityFilter === 'all'
                ? 'All'
                : availabilityFilter === 'frequent'
                ? 'Frequently Used'
                : 'Regular'}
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
                    onClick={() => onAvailabilityFilterChange('all')}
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
                    onClick={() => onAvailabilityFilterChange('frequent')}
                    className={`${
                      active
                        ? 'bg-gray-100 text-gray-900 dark:bg-gray-700 dark:text-gray-100'
                        : 'text-gray-700 dark:text-gray-200'
                    } flex w-full items-center rounded-md px-3 py-2 text-sm`}
                  >
                    Frequently Used
                  </button>
                )}
              </Menu.Item>
              <Menu.Item>
                {({ active }) => (
                  <button
                    onClick={() => onAvailabilityFilterChange('regular')}
                    className={`${
                      active
                        ? 'bg-gray-100 text-gray-900 dark:bg-gray-700 dark:text-gray-100'
                        : 'text-gray-700 dark:text-gray-200'
                    } flex w-full items-center rounded-md px-3 py-2 text-sm`}
                  >
                    Regular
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