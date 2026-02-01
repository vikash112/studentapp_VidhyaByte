import React, { useState } from 'react';
import { ChevronLeft, SlidersHorizontal, X, FolderOpen, HelpCircle, ChevronDown } from 'lucide-react';

interface ResultsPageProps {
  onBack: () => void;
}

const ResultsPage: React.FC<ResultsPageProps> = ({ onBack }) => {
  const [showFilter, setShowFilter] = useState(false);
  const [academicYear, setAcademicYear] = useState('2025-26');

  // Assuming empty data based on screenshot "DATA NOT FOUND"
  const resultsData = []; 

  const handleApplyFilter = () => {
    setShowFilter(false);
  };

  const handleResetFilter = () => {
    setAcademicYear('2025-26');
  };

  return (
    <div className="min-h-screen bg-[#f0f9ff] flex flex-col relative">
      {/* Header */}
      <div className="bg-[#0e3a64] text-white px-4 py-4 flex items-center justify-between shadow-md sticky top-0 z-40">
        <div className="flex items-center">
            <button onClick={onBack} className="mr-4 hover:bg-white/20 p-1 rounded-full transition-colors">
            <ChevronLeft size={24} />
            </button>
            <h1 className="text-lg font-bold">Results</h1>
        </div>
        <button 
            onClick={() => setShowFilter(true)}
            className="hover:bg-white/20 p-1.5 rounded-full transition-colors"
        >
            <SlidersHorizontal size={22} />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 pb-20">
        {resultsData.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-sm p-8 flex flex-col items-center justify-center w-full max-w-sm aspect-square text-center">
                <div className="relative mb-6">
                     <div className="w-28 h-28 bg-[#f8f9fa] rounded-full flex items-center justify-center relative">
                        {/* Custom Illustration using Lucide icons */}
                        <FolderOpen size={56} className="text-[#0FA1FD] fill-[#0FA1FD]/10" strokeWidth={1.5} />
                        <div className="absolute -right-1 -bottom-1 bg-white rounded-full p-1.5 shadow-sm">
                             <HelpCircle size={28} className="text-[#0e3a64] fill-[#0e3a64]/10" />
                        </div>
                     </div>
                </div>
                <h3 className="text-gray-900 font-bold text-lg mb-2 uppercase tracking-wide">Data Not Found!</h3>
                <p className="text-gray-500 text-sm">Kindly check again for latest updates</p>
            </div>
        ) : (
            <div className="w-full">
                {/* List items would go here if data existed */}
            </div>
        )}
      </div>

      {/* Filter Modal */}
      {showFilter && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/30 backdrop-blur-[1px] transition-opacity" onClick={() => setShowFilter(false)}></div>
            
            <div className="bg-white w-full max-w-[340px] rounded-xl shadow-2xl relative z-10 overflow-hidden animate-scale-up">
                <div className="p-5">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="font-bold text-lg text-black">Filter</h2>
                        <button onClick={() => setShowFilter(false)} className="text-gray-400 hover:text-gray-600 bg-gray-100 rounded-full p-1">
                            <X size={18} />
                        </button>
                    </div>

                    <div className="mb-8">
                        <div className="relative group">
                            <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs font-semibold text-[#0e3a64] z-10">
                                Academic Year<span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <select 
                                    value={academicYear}
                                    onChange={(e) => setAcademicYear(e.target.value)}
                                    className="w-full p-3.5 border border-gray-200 rounded-lg appearance-none text-gray-800 text-sm font-medium focus:outline-none focus:border-[#0e3a64] bg-white shadow-sm"
                                >
                                    <option>2025-26</option>
                                    <option>2024-25</option>
                                    <option>2023-24</option>
                                </select>
                                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none text-gray-400">
                                    <ChevronDown size={18} />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex space-x-3">
                        <button 
                            onClick={handleResetFilter}
                            className="flex-1 py-2.5 rounded-lg bg-gray-200 text-gray-700 font-bold text-sm hover:bg-gray-300 transition-colors"
                        >
                            Reset
                        </button>
                        <button 
                            onClick={handleApplyFilter}
                            className="flex-1 py-2.5 rounded-lg bg-[#0e3a64] text-white font-bold text-sm shadow-md hover:bg-[#092b4d] transition-colors"
                        >
                            Apply
                        </button>
                    </div>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default ResultsPage;