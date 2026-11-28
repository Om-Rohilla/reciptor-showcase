'use client';

import { Search } from 'lucide-react';

interface SearchBarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export function SearchBar({ searchQuery, setSearchQuery }: SearchBarProps) {
  return (
    <div className="max-w-2x mx-auto relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-00" />
      <input
        type="text"
        placeholder="Search for help..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="w-full pl-8 pr-3 py-2 text-lg text-black rounded-lg border border-gray-800 dark:border-gray-900 bg-white dark:bg-gray-900 focus:outline-none focus:ring-1 focus:ring-[#FF3B30]/20"
      />
    </div>
  );
} 