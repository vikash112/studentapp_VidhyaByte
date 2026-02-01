import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, FolderOpen, HelpCircle, Code } from 'lucide-react';

interface AttendancePageProps {
  onBack: () => void;
  onOpenXML: () => void;
}

type TabType = 'DAY_WISE' | 'SUBJECT_WISE';

const AttendancePage: React.FC<AttendancePageProps> = ({ onBack, onOpenXML }) => {
  const [activeTab, setActiveTab] = useState<TabType>('DAY_WISE');
  const [selectedDate, setSelectedDate] = useState<number | null>(11); // Default to 11th matching screenshot
  
  // Mock Summary Data
  const summary = {
    fraction: '147/156 days',
    percentage: '94.23%',
    stats: [
      { label: 'Present', value: '0%', color: '#22c55e' }, // Green
      { label: 'Absent', value: '0%', color: '#ef4444' }, // Red
      { label: 'Leaves', value: '0%', color: '#eab308' }, // Yellow
      { label: 'Half Days', value: '0%', color: '#a855f7' } // Purple
    ]
  };

  // Calendar Logic for Jan 2026
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  // Jan 1, 2026 is a Thursday
  const startingDay = 4; // 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu
  const daysInMonth = 31;
  
  // Special dates from screenshot (Sundays + Holidays)
  const specialDates = [4, 11, 14, 18, 25, 26];

  const generateCalendarDays = () => {
    const days = [];
    // Empty slots for days before the 1st
    for (let i = 0; i < startingDay; i++) {
      days.push(null);
    }
    // Days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    return days;
  };

  const calendarDays = generateCalendarDays();

  return (
    <div className="min-h-screen bg-[#f8fbff] flex flex-col">
      {/* Header */}
      <div className="bg-[#0e3a64] text-white px-4 py-4 flex items-center justify-between shadow-md sticky top-0 z-50">
        <div className="flex items-center">
            <button onClick={onBack} className="mr-4 hover:bg-white/20 p-1 rounded-full transition-colors">
            <ChevronLeft size={24} />
            </button>
            <h1 className="text-lg font-bold">Attendance</h1>
        </div>
        <button 
            onClick={onOpenXML}
            className="text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-1.5 rounded-full transition-all"
        >
            <Code size={20} />
        </button>
      </div>

      {/* Tabs */}
      <div className="bg-white flex border-b border-gray-200">
        <button 
            onClick={() => setActiveTab('DAY_WISE')}
            className={`flex-1 py-3.5 text-sm font-bold text-center border-b-2 transition-colors ${
                activeTab === 'DAY_WISE' ? 'border-[#0e3a64] text-[#0e3a64]' : 'border-transparent text-gray-500'
            }`}
        >
            Day Wise
        </button>
        <button 
            onClick={() => setActiveTab('SUBJECT_WISE')}
            className={`flex-1 py-3.5 text-sm font-bold text-center border-b-2 transition-colors ${
                activeTab === 'SUBJECT_WISE' ? 'border-[#0e3a64] text-[#0e3a64]' : 'border-transparent text-gray-500'
            }`}
        >
            Subject Wise
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 pb-10">
        {activeTab === 'DAY_WISE' && (
          <>
            {/* Attendance Summary */}
            <h3 className="text-gray-900 font-medium text-sm mb-3">Attendance Summary</h3>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-4 flex justify-between items-center">
               <div>
                  <span className="text-xs text-gray-500 font-medium block mb-1">Overall Attendance</span>
                  <span className="text-gray-900 font-bold text-sm">{summary.fraction}</span>
               </div>
               <span className="text-3xl font-bold text-gray-900">{summary.percentage}</span>
            </div>

            {/* Stats ScrollView */}
            <div className="flex space-x-3 overflow-x-auto no-scrollbar mb-6 pb-2">
               {summary.stats.map((stat, idx) => (
                  <div key={idx} className="bg-white rounded-xl shadow-sm border border-gray-100 p-3 min-w-[120px] flex items-center space-x-3">
                      <div className="relative w-10 h-10">
                         <svg className="w-full h-full transform -rotate-90">
                            <circle cx="50%" cy="50%" r="16" stroke="#f3f4f6" strokeWidth="4" fill="none" />
                            {/* Assuming 0% based on screenshot for individual stats, but logic is here */}
                            {/* <circle cx="50%" cy="50%" r="16" stroke={stat.color} strokeWidth="4" fill="none" strokeDasharray="..." /> */}
                         </svg>
                         <span className="absolute inset-0 flex items-center justify-center text-[10px] text-gray-400 font-bold">0%</span>
                      </div>
                      <div className="flex flex-col">
                          <span className="text-gray-900 font-bold text-xs">{stat.label}</span>
                          <span className="text-gray-400 text-[10px]">-</span>
                      </div>
                  </div>
               ))}
            </div>

            {/* Monthly Calendar */}
            <h3 className="text-gray-900 font-medium text-sm mb-3">Monthly Attendance</h3>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-6">
                {/* Calendar Header */}
                <div className="flex items-center justify-between mb-6">
                    <button className="bg-[#0e3a64] text-white p-1.5 rounded-lg">
                        <ChevronLeft size={20} />
                    </button>
                    <span className="text-[#0e3a64] font-bold text-base">January 2026</span>
                    <button className="bg-[#0e3a64] text-white p-1.5 rounded-lg">
                        <ChevronRight size={20} />
                    </button>
                </div>

                {/* Calendar Grid */}
                <div className="grid grid-cols-7 gap-y-4 text-center">
                    {/* Weekday Headers */}
                    {weekDays.map(day => (
                        <div key={day} className="text-gray-400 text-xs font-medium uppercase">{day}</div>
                    ))}
                    
                    {/* Days */}
                    {calendarDays.map((day, idx) => {
                        const isSpecial = day && specialDates.includes(day);
                        const isSelected = day === selectedDate;
                        
                        return (
                           <div key={idx} className="flex justify-center">
                               {day ? (
                                   <button 
                                     onClick={() => setSelectedDate(day)}
                                     className={`w-9 h-9 flex items-center justify-center rounded-full text-sm font-medium transition-all ${
                                        isSelected 
                                          ? 'bg-[#0e3a64] text-white shadow-md' 
                                          : isSpecial 
                                            ? 'text-gray-800 border border-purple-300 bg-purple-50' 
                                            : 'text-gray-700 hover:bg-gray-100'
                                     }`}
                                   >
                                       {day}
                                   </button>
                               ) : (
                                   <span></span>
                               )}
                           </div>
                        );
                    })}
                </div>
            </div>

            {/* Daily Detail (Empty State) */}
            {selectedDate && (
                <div className="mt-8 flex flex-col items-center justify-center py-10">
                    <div className="relative mb-6">
                         <div className="w-24 h-24 bg-[#f0f9ff] rounded-full flex items-center justify-center relative">
                            <FolderOpen size={48} className="text-[#0FA1FD] fill-[#0FA1FD]/10" strokeWidth={1.5} />
                            <div className="absolute -right-1 -bottom-1 bg-white rounded-full p-1 shadow-sm">
                                 <HelpCircle size={24} className="text-[#0e3a64] fill-[#0e3a64]/10" />
                            </div>
                         </div>
                    </div>
                    <h3 className="text-gray-900 font-bold text-lg mb-2 uppercase tracking-wide">Data Not Found!</h3>
                    <p className="text-gray-500 text-sm">Kindly check again for latest updates</p>
                </div>
            )}
          </>
        )}
        
        {activeTab === 'SUBJECT_WISE' && (
             <div className="flex flex-col items-center justify-center py-20 text-gray-400">
                <FolderOpen size={48} className="mb-4 opacity-50" />
                <p>No subject wise data available</p>
             </div>
        )}
      </div>
    </div>
  );
};

export default AttendancePage;