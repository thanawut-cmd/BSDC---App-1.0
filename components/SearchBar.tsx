import React from 'react';
import { SearchIcon } from './icons';

const SearchBar: React.FC = () => {
  return (
    <div className="relative">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <SearchIcon className="h-5 w-5 text-gray-400" />
      </div>
      <input
        type="text"
        placeholder="Search a doctor 👩‍⚕️"
        className="w-full bg-white border border-gray-300 rounded-lg py-3 pl-10 pr-4 text-text-body placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
      />
    </div>
  );
};

export default SearchBar;