import React from 'react';
import { FilterOption } from '../types';

interface FilterBarProps {
  options: FilterOption[];
  selected: FilterOption;
  onSelect: (option: FilterOption) => void;
}

const FilterBar: React.FC<FilterBarProps> = ({ options, selected, onSelect }) => {
  return (
    <div className="bg-white pt-2 pb-4 px-4 sticky top-[60px] z-40">
      <div className="flex space-x-3 overflow-x-auto no-scrollbar">
        {options.map((option) => (
          <button
            key={option}
            onClick={() => onSelect(option)}
            className={`px-6 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors border ${
              selected === option
                ? 'bg-[#0FA1FD] text-white border-[#0FA1FD]'
                : 'bg-white text-slate-600 border-blue-100 hover:bg-blue-50'
            }`}
          >
            {option}
          </button>
        ))}
      </div>
      
      <div className="mt-4">
        <h2 className="text-xs font-bold text-[#0FA1FD] uppercase tracking-wide bg-[#f0f9ff] p-2 -mx-4 px-4 border-t border-b border-blue-100">
          Weekly Highlights
        </h2>
      </div>
    </div>
  );
};

export default FilterBar;