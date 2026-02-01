import React, { useState } from 'react';
import { ChevronLeft, Search, SlidersHorizontal, X, Circle, CheckCircle2, FolderOpen, HelpCircle } from 'lucide-react';

interface RemarksPageProps {
  onBack: () => void;
}

type FilterType = 'All Sessions' | 'Current Session';

const RemarksPage: React.FC<RemarksPageProps> = ({ onBack }) => {
  const [showFilter, setShowFilter] = useState(false);
  const [tempFilter, setTempFilter] = useState<FilterType>('All Sessions');
  const [activeFilter, setActiveFilter] = useState<FilterType>('All Sessions');

  // Assuming empty data based on screenshot "DATA NOT FOUND"
  const remarksData = []; 

  const handleApplyFilter = () => {
    setActiveFilter(tempFilter);
    setShowFilter(false);
  };

  const handleResetFilter = () => {
    setTempFilter('All Sessions');
  };

  return (
    <div className="min-h-screen bg-[#f0f9ff] flex flex-col relative">
      {/* Header */}
      <div className="bg-[#0e3a64] text-white px-4 py-4 flex items-center justify-between shadow-md sticky top-0 z-40">
        <div className="flex items-center">
            <button onClick={onBack} className="mr-4 hover:bg-white/20 p-1 rounded-full transition-colors">
            <ChevronLeft size={24} />
            </button>
            <h1 className="text-lg font-bold">Remarks</h1>
        </div>
        <div className="flex items-center space-x-4">
            <button className="hover:bg-white/20 p-1.5 rounded-full transition-colors">
                <Search size={22} />
            </button>
            <button 
                onClick={() => setShowFilter(true)}
                className="hover:bg-white/20 p-1.5 rounded-full transition-colors"
            >
                <SlidersHorizontal size={22} />
            </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 pb-20">
        {remarksData.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-sm p-8 flex flex-col items-center justify-center w-full max-w-sm aspect-square text-center">
                <div className="relative mb-6">
                     <div className="w-24 h-24 bg-[#f0f9ff] rounded-full flex items-center justify-center relative">
                        {/* Custom Illustration using Lucide icons to mimic the folder with question mark */}
                        <FolderOpen size={48} className="text-[#0FA1FD] fill-[#0FA1FD]/10" strokeWidth={1.5} />
                        <div className="absolute -right-1 -bottom-1 bg-white rounded-full p-1 shadow-sm">
                             <HelpCircle size={24} className="text-[#0e3a64] fill-[#0e3a64]/10" />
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

                    <div className="space-y-3 mb-8">
                        {/* All Sessions Option */}
                        <button 
                            onClick={() => setTempFilter('All Sessions')}
                            className={`w-full flex items-center justify-between p-3 rounded-lg border transition-all ${
                                tempFilter === 'All Sessions' ? 'border-[#0e3a64]/20 bg-[#f0f9ff]' : 'border-gray-200 hover:bg-gray-50'
                            }`}
                        >
                            <span className="text-sm font-medium text-gray-700">All Sessions</span>
                            {tempFilter === 'All Sessions' ? (
                                <CheckCircle2 size={20} className="text-[#0e3a64]" fill="#0e3a64" color="white" />
                            ) : (
                                <Circle size={20} className="text-gray-300" />
                            )}
                        </button>

                        {/* Current Session Option */}
                        <button 
                            onClick={() => setTempFilter('Current Session')}
                            className={`w-full flex items-center justify-between p-3 rounded-lg border transition-all ${
                                tempFilter === 'Current Session' ? 'border-[#0e3a64]/20 bg-[#f0f9ff]' : 'border-gray-200 hover:bg-gray-50'
                            }`}
                        >
                            <span className="text-sm font-medium text-gray-700">Current Session</span>
                            {tempFilter === 'Current Session' ? (
                                <CheckCircle2 size={20} className="text-[#0e3a64]" fill="#0e3a64" color="white" />
                            ) : (
                                <Circle size={20} className="text-gray-300" />
                            )}
                        </button>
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

export default RemarksPage;