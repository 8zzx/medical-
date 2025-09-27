import React from 'react';

interface SearchBarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  language: 'ar' | 'en';
}

const SearchBar: React.FC<SearchBarProps> = ({ searchQuery, setSearchQuery, language }) => {
  return (
    <div className="mb-8 max-w-2xl mx-auto">
      <div className="relative">
        <span className={`absolute inset-y-0 flex items-center pr-4 pointer-events-none ${language === 'ar' ? 'right-0' : 'left-0 pl-4'}`}>
          <i className="fa-solid fa-magnifying-glass text-gray-400"></i>
        </span>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={language === 'ar' ? 'ابحث عن جهاز طبي...' : 'Search for a medical device...'}
          className={`w-full py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all ${language === 'ar' ? 'pr-12 pl-12' : 'pl-12 pr-12'}`}
          aria-label="Search for a medical device"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className={`absolute inset-y-0 flex items-center pl-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors ${language === 'ar' ? 'left-0' : 'right-0 pr-4'}`}
            aria-label="Clear search"
          >
            <i className="fa-solid fa-times"></i>
          </button>
        )}
      </div>
    </div>
  );
};

export default SearchBar;