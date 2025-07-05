import React from 'react';
import { Filter } from 'lucide-react';

const PuppyFilter = ({ selectedFilter, setSelectedFilter }) => {
  const filters = [
    { key: 'all', label: 'All Puppies' },
    { key: 'pet', label: 'Pet Quality' },
    { key: 'show', label: 'Show Quality' }
  ];

  return (
    <section className="py-8 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center space-x-4">
          <Filter className="w-5 h-5 text-gray-600" />
          <span className="text-gray-700 font-semibold">Filter by Quality:</span>
          <div className="flex space-x-2">
            {filters.map((filter) => (
              <button
                key={filter.key}
                onClick={() => setSelectedFilter(filter.key)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedFilter === filter.key
                    ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-pink-50 hover:text-pink-600'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PuppyFilter;