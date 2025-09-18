import React from 'react';
import SearchIcon from './icons/SearchIcon';

interface SearchBarProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ searchTerm, onSearchChange }) => {
  return (
    <div className="max-w-xl mx-auto mb-8">
      <div className="relative">
        <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400">
          <SearchIcon />
        </span>
        <input
          type="search"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="ابحث عن حرف (مثال: باء أو ب)"
          className="w-full py-3 pl-12 pr-4 text-lg text-slate-700 bg-white border-2 border-slate-200 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent transition-all"
          aria-label="ابحث عن حرف"
        />
      </div>
    </div>
  );
};

export default SearchBar;
