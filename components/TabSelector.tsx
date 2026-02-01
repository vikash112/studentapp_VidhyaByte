import React from 'react';
import { LayoutGrid, ClipboardList } from 'lucide-react';
import { TabOption } from '../types';

interface TabSelectorProps {
  activeTab: TabOption;
  onTabChange: (tab: TabOption) => void;
}

const TabSelector: React.FC<TabSelectorProps> = ({ activeTab, onTabChange }) => {
  return (
    <div className="bg-white px-4 py-3 shadow-sm border-b border-blue-50">
      <div className="flex bg-white rounded-lg border border-blue-100 p-1 overflow-hidden">
        <button
          onClick={() => onTabChange(TabOption.UPDATES)}
          className={`flex-1 flex items-center justify-center space-x-2 py-2.5 rounded-md text-sm font-semibold transition-all duration-200 ${
            activeTab === TabOption.UPDATES
              ? 'bg-[#0FA1FD] text-white shadow-md'
              : 'text-[#0FA1FD] opacity-60 hover:bg-blue-50'
          }`}
        >
          <ClipboardList size={18} />
          <span>Updates</span>
        </button>
        <button
          onClick={() => onTabChange(TabOption.MENUS)}
          className={`flex-1 flex items-center justify-center space-x-2 py-2.5 rounded-md text-sm font-semibold transition-all duration-200 ${
            activeTab === TabOption.MENUS
              ? 'bg-[#0FA1FD] text-white shadow-md'
              : 'text-[#0FA1FD] opacity-60 hover:bg-blue-50'
          }`}
        >
          <LayoutGrid size={18} />
          <span>All Menus</span>
        </button>
      </div>
    </div>
  );
};

export default TabSelector;