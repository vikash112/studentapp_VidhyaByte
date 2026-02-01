import React, { useState } from 'react';
import { ChevronLeft, Search, SlidersHorizontal, Paperclip, X, Calendar, ChevronDown, FileText } from 'lucide-react';

interface CircularsPageProps {
  onBack: () => void;
}

interface Circular {
  id: string;
  date: string;
  cirNo: string;
  title: string;
  description: string;
  hasAttachment: boolean;
}

const MOCK_CIRCULARS: Circular[] = [
  {
    id: '1',
    date: '10 Jan 2026',
    cirNo: 'CIR.NO.:LFPS/2767/2025',
    title: 'ONLINE CLASSES - NURSERY TO VIII (2025-26)',
    description: 'Dear Parents, Please note that there will be online study sessions for the students of classes Nursery to VI...',
    hasAttachment: true
  },
  {
    id: '2',
    date: '09 Jan 2026',
    cirNo: 'CIR.NO.:LFPS/2766/2025',
    title: 'SECOND SATURDAY - HOLIDAY (10.01.2026)',
    description: 'Dear Parents, Please note that there will be a holiday for the classes Nursery to XII on 10th January, 2026 (S...',
    hasAttachment: true
  },
  {
    id: '3',
    date: '08 Jan 2026',
    cirNo: 'CIR.NO.:LFPS/2762/2025',
    title: 'PREVENTION OF DOG BITE -2025-26',
    description: 'Dear Parents As per the CBSE Circular NoAcad-95/2025 dated 24.1.2025 regarding preventi...',
    hasAttachment: true
  },
  {
    id: '4',
    date: '07 Jan 2026',
    cirNo: 'CIR.NO.:LFPS/2761/2025',
    title: 'REPORT & PHOTOGRAPH LINK OF GOLDEN JUBILLEE -2025',
    description: 'Dear Parents Wishing you a year filled with peace, prosperity ,laughter, and sweet memories. Your trust i...',
    hasAttachment: true
  },
  {
    id: '5',
    date: '29 Dec 2025',
    cirNo: 'CIR NO. :LFPS/2757/2025',
    title: 'NOTICE FOR WINTER BREAK & ONLINE CLASS - NURSERY TO II (2025-26)',
    description: 'Dear Parents, We are pleased to inform you that our school has celebrated its Golden Jubilee year with gre...',
    hasAttachment: true
  }
];

const CircularsPage: React.FC<CircularsPageProps> = ({ onBack }) => {
  const [showFilter, setShowFilter] = useState(false);
  const [year, setYear] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');

  const handleApply = () => {
    setShowFilter(false);
    // Logic to filter list would go here
  };

  const handleReset = () => {
    setYear('');
    setFromDate('');
    setToDate('');
  };

  return (
    <div className="min-h-screen bg-[#f0f9ff] flex flex-col relative">
      {/* Header */}
      <div className="bg-[#0e3a64] text-white px-4 py-4 flex items-center justify-between shadow-md sticky top-0 z-40">
        <div className="flex items-center">
            <button onClick={onBack} className="mr-4 hover:bg-white/20 p-1 rounded-full transition-colors">
            <ChevronLeft size={24} />
            </button>
            <h1 className="text-lg font-bold">Circulars</h1>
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

      {/* List Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-20">
        {MOCK_CIRCULARS.map((item) => (
            <div key={item.id} className="bg-white rounded-lg p-4 shadow-sm border-l-4 border-l-transparent hover:border-l-[#0FA1FD] transition-all relative">
                {/* Top Row: Date & Cir No */}
                <div className="flex justify-between items-start mb-2">
                    <span className="text-sm font-semibold text-gray-800">{item.date}</span>
                    <span className="text-[10px] text-gray-500 font-medium uppercase text-right leading-tight max-w-[120px]">
                        {item.cirNo}
                    </span>
                </div>

                {/* Content */}
                <div className="pr-6">
                    <h3 className="font-bold text-gray-900 text-sm mb-1 uppercase leading-snug">
                        {item.title}
                    </h3>
                    <p className="text-xs text-gray-600 leading-relaxed">
                        {item.description}
                    </p>
                </div>

                {/* Attachment Icon */}
                {item.hasAttachment && (
                    <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                        <div className="bg-gray-50 p-1.5 rounded-full border border-gray-100">
                           <Paperclip size={16} className="text-gray-400" />
                        </div>
                    </div>
                )}
            </div>
        ))}
      </div>

      {/* Filter Modal Overlay */}
      {showFilter && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px] transition-opacity" onClick={() => setShowFilter(false)}></div>
            
            <div className="bg-white w-full max-w-sm rounded-xl shadow-2xl relative z-10 animate-scale-up">
                {/* Close Button */}
                <button 
                    onClick={() => setShowFilter(false)}
                    className="absolute -right-3 -top-3 bg-white text-gray-500 rounded-full p-1.5 shadow-md hover:text-red-500 z-20"
                >
                    <X size={18} />
                </button>

                <div className="p-6">
                    <h2 className="text-[#0e3a64] font-bold text-lg mb-6">Filter</h2>

                    {/* Year Select */}
                    <div className="mb-5 relative group">
                        <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs font-semibold text-[#0e3a64]">
                        Select Year<span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                            <select 
                                value={year}
                                onChange={(e) => setYear(e.target.value)}
                                className="w-full p-3.5 border border-gray-300 rounded-lg appearance-none text-gray-500 text-sm focus:outline-none focus:border-[#0e3a64] bg-white"
                            >
                                <option value="">Select year</option>
                                <option value="2026">2026</option>
                                <option value="2025">2025</option>
                            </select>
                            <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none text-gray-400">
                                <ChevronDown size={16} />
                            </div>
                        </div>
                    </div>

                    {/* From Date */}
                    <div className="mb-5 relative group">
                        <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs font-semibold text-[#0e3a64]">
                        From Date
                        </label>
                        <div className="relative">
                            <input 
                                type="text" 
                                placeholder="Select date" 
                                value={fromDate}
                                onChange={(e) => setFromDate(e.target.value)}
                                className="w-full p-3.5 border border-gray-300 rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#0e3a64]" 
                            />
                            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#0e3a64]">
                                <Calendar size={18} />
                            </div>
                        </div>
                    </div>

                    {/* To Date */}
                    <div className="mb-8 relative group">
                        <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs font-semibold text-[#0e3a64]">
                        To Date
                        </label>
                        <div className="relative">
                            <input 
                                type="text" 
                                placeholder="Select date" 
                                value={toDate}
                                onChange={(e) => setToDate(e.target.value)}
                                className="w-full p-3.5 border border-gray-300 rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#0e3a64]" 
                            />
                            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#0e3a64]">
                                <Calendar size={18} />
                            </div>
                        </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex space-x-4">
                        <button 
                            onClick={handleReset}
                            className="flex-1 py-3 rounded-lg bg-gray-200 text-gray-700 font-bold text-sm hover:bg-gray-300 transition-colors"
                        >
                            Reset
                        </button>
                        <button 
                            onClick={handleApply}
                            className="flex-1 py-3 rounded-lg bg-[#0e3a64] text-white font-bold text-sm shadow-md hover:bg-[#092b4d] transition-colors"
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

export default CircularsPage;