import React, { useState } from 'react';
import { ChevronLeft, FolderOpen, HelpCircle } from 'lucide-react';

interface TimeTablePageProps {
  onBack: () => void;
}

const TimeTablePage: React.FC<TimeTablePageProps> = ({ onBack }) => {
  const [selectedDate, setSelectedDate] = useState(12);

  // Mock Calendar Data
  const calendarDays = [
    { date: 12, day: 'MON' },
    { date: 13, day: 'TUE' },
    { date: 14, day: 'WED' },
    { date: 15, day: 'THU' },
    { date: 16, day: 'FRI' },
    { date: 17, day: 'SAT' },
    { date: 18, day: 'SUN' },
  ];

  return (
    <div className="min-h-screen bg-[#f8fbff] flex flex-col">
      {/* Header */}
      <div className="bg-[#0e3a64] text-white px-4 py-4 flex items-center shadow-md sticky top-0 z-50">
        <button onClick={onBack} className="mr-4 hover:bg-white/20 p-1 rounded-full transition-colors">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-lg font-bold">Time Table</h1>
      </div>

      {/* Calendar Strip */}
      <div className="bg-white p-4 shadow-sm">
        <div className="flex justify-between items-center gap-2">
            {calendarDays.map((item) => (
                <button 
                    key={item.date}
                    onClick={() => setSelectedDate(item.date)}
                    className={`flex flex-col items-center justify-center p-2 rounded-lg border min-w-[44px] transition-all ${
                        selectedDate === item.date 
                        ? 'bg-[#0e3a64] text-white border-[#0e3a64] shadow-md transform scale-105' 
                        : 'bg-white text-gray-500 border-gray-100'
                    }`}
                >
                    <span className={`text-base font-bold ${selectedDate === item.date ? 'text-white' : 'text-gray-800'}`}>
                        {item.date}
                    </span>
                    <span className={`text-[10px] font-bold uppercase ${selectedDate === item.date ? 'text-white/80' : 'text-gray-400'}`}>
                        {item.day}
                    </span>
                </button>
            ))}
        </div>
      </div>
      
      {/* Selected Date Display */}
      <div className="px-4 py-4">
          <span className="text-black font-semibold text-sm">11 Jan 2026</span>
      </div>

      {/* Content Area */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 pb-20">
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
      </div>
    </div>
  );
};

export default TimeTablePage;