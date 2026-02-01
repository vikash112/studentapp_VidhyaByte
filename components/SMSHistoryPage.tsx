import React, { useState } from 'react';
import { ChevronLeft, SlidersHorizontal, MessageSquareText, Calendar, X, Clock, MessageCircle, User } from 'lucide-react';

interface SMSHistoryPageProps {
  onBack: () => void;
}

interface SMSItem {
  id: string;
  sender: string;
  date: string;
  time: string;
  preview: string;
  fullMessage: string;
  type?: 'FEE' | 'GENERAL' | 'BIRTHDAY';
}

const MOCK_SMS: SMSItem[] = [
  {
    id: '1',
    sender: '9990114875',
    date: '07 Jan 2026',
    time: '10:32 AM',
    preview: 'Dear Parents, Your wards fee amounting to Rs.4220.0 is due till date. Please clear all th...',
    fullMessage: 'Dear Parents, Your wards fee amounting to Rs.4220.0 is due till date. Please clear all the dues ASAP. Please ignore if paid. Regards Little Flowers Public Sr. Secondary School',
    type: 'FEE'
  },
  {
    id: '2',
    sender: '9990114875',
    date: '16 Dec 2025',
    time: '09:15 AM',
    preview: 'Dear Student Please use the following Googlemeet id and password for joining the...',
    fullMessage: 'Dear Student Please use the following Googlemeet id and password for joining the online class at 10:00 AM today. ID: abc-defg-hij.',
    type: 'GENERAL'
  },
  {
    id: '3',
    sender: '9990114875',
    date: '12 Dec 2025',
    time: '02:30 PM',
    preview: 'Dear Parents, Your wards fee amounting to Rs.4220.0 is due till date. Please clear all th...',
    fullMessage: 'Dear Parents, Your wards fee amounting to Rs.4220.0 is due till date. Please clear all the dues ASAP. Please ignore if paid. Regards Little Flowers Public Sr. Secondary School',
    type: 'FEE'
  },
  {
    id: '4',
    sender: '9990114875',
    date: '11 Nov 2025',
    time: '11:00 AM',
    preview: 'Dear Parents, Your wards fee amounting to Rs.4420.0 is due till date. Please clear all th...',
    fullMessage: 'Dear Parents, Your wards fee amounting to Rs.4420.0 is due till date. Please clear all the dues ASAP.',
    type: 'FEE'
  },
  {
    id: '5',
    sender: '9990114875',
    date: '09 Oct 2025',
    time: '10:00 AM',
    preview: 'Dear Parents, Your wards fee amounting to Rs.4420.0 is due till date. Please clear all th...',
    fullMessage: 'Dear Parents, Your wards fee amounting to Rs.4420.0 is due till date. Please clear all the dues ASAP.',
    type: 'FEE'
  },
  {
    id: '6',
    sender: '9990114875',
    date: '05 Oct 2025',
    time: '08:00 AM',
    preview: 'Happy Birthday Dear ALANKRIT May this birthday brings more joy and luck in your lif...',
    fullMessage: 'Happy Birthday Dear ALANKRIT May this birthday brings more joy and luck in your life. Best wishes from Little Flowers Public Sr. Secondary School.',
    type: 'BIRTHDAY'
  },
  {
    id: '7',
    sender: '9990114875',
    date: '22 Jul 2025',
    time: '09:00 AM',
    preview: 'Dear Student Please use the following Googlemeet id and password for joining the...',
    fullMessage: 'Dear Student Please use the following Googlemeet id and password for joining the...',
    type: 'GENERAL'
  },
  {
    id: '8',
    sender: '9990114875',
    date: '21 Jul 2025',
    time: '10:00 AM',
    preview: 'Dear Student Please use the following Googlemeet id and password for joining the...',
    fullMessage: 'Dear Student Please use the following Googlemeet id and password for joining the...',
    type: 'GENERAL'
  }
];

const SMSHistoryPage: React.FC<SMSHistoryPageProps> = ({ onBack }) => {
  const [showFilter, setShowFilter] = useState(false);
  const [selectedSMS, setSelectedSMS] = useState<SMSItem | null>(null);

  // Filter States
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');

  const handleApplyFilter = () => {
    setShowFilter(false);
  };

  const handleResetFilter = () => {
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
            <h1 className="text-lg font-bold">SMS History</h1>
        </div>
        <button 
            onClick={() => setShowFilter(true)}
            className="hover:bg-white/20 p-1.5 rounded-full transition-colors"
        >
            <SlidersHorizontal size={22} />
        </button>
      </div>

      {/* List Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 pb-20">
        {MOCK_SMS.map((sms) => (
            <div 
                key={sms.id} 
                onClick={() => setSelectedSMS(sms)}
                className="bg-white rounded-lg p-4 shadow-sm border border-gray-100 flex gap-4 cursor-pointer hover:bg-gray-50 transition-colors"
            >
                {/* Icon */}
                <div className="shrink-0 mt-1">
                    <div className="w-10 h-10 bg-[#eef8ff] rounded-lg flex items-center justify-center text-[#0e3a64] border border-blue-100">
                        <MessageSquareText size={20} />
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-1">
                        <h3 className="font-bold text-gray-900 text-base">{sms.sender}</h3>
                        <span className="text-xs text-gray-500 font-medium">{sms.date}</span>
                    </div>
                    <p className="text-xs text-gray-600 leading-relaxed line-clamp-2">
                        {sms.preview}
                    </p>
                </div>
            </div>
        ))}
      </div>

      {/* FILTER MODAL */}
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
                    <h2 className="text-black font-bold text-lg mb-6">Filter</h2>

                    {/* From Date */}
                    <div className="mb-5 relative group">
                        <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs font-semibold text-[#0e3a64]">
                        From Date<span className="text-red-500">*</span>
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
                        To Date<span className="text-red-500">*</span>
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
                            onClick={handleResetFilter}
                            className="flex-1 py-3 rounded-lg bg-gray-200 text-gray-700 font-bold text-sm hover:bg-gray-300 transition-colors"
                        >
                            Reset
                        </button>
                        <button 
                            onClick={handleApplyFilter}
                            className="flex-1 py-3 rounded-lg bg-[#0e3a64] text-white font-bold text-sm shadow-md hover:bg-[#092b4d] transition-colors"
                        >
                            Apply
                        </button>
                    </div>
                </div>
            </div>
        </div>
      )}

      {/* DETAIL MODAL */}
      {selectedSMS && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" onClick={() => setSelectedSMS(null)}></div>
            
            <div className="bg-white w-full max-w-sm rounded-2xl shadow-2xl relative z-10 animate-scale-up overflow-hidden">
                {/* Close Button */}
                <button 
                    onClick={() => setSelectedSMS(null)}
                    className="absolute right-4 top-4 bg-gray-100 text-gray-500 rounded-full p-1.5 hover:bg-gray-200 z-20"
                >
                    <X size={20} />
                </button>

                <div className="p-6">
                    {/* Header Info */}
                    <div className="mb-6 border-b border-gray-100 pb-4">
                        <h2 className="text-black font-bold text-lg mb-2">+91 {selectedSMS.sender}</h2>
                        <div className="flex items-center text-xs text-gray-500 font-medium space-x-3">
                            <div className="flex items-center">
                                <Calendar size={14} className="mr-1" />
                                {selectedSMS.date}
                            </div>
                            <div className="flex items-center">
                                <Clock size={14} className="mr-1" />
                                {selectedSMS.time}
                            </div>
                        </div>
                    </div>

                    {/* Message Body */}
                    <div className="min-h-[150px] mb-8">
                        <p className="text-sm text-gray-800 leading-relaxed">
                            {selectedSMS.fullMessage}
                        </p>
                    </div>

                    {/* Illustration Area */}
                    <div className="flex justify-center items-end h-32 relative">
                         {/* Simple illustrative composition */}
                         <div className="relative">
                             {/* Chat bubbles */}
                             <div className="absolute -top-16 -right-10 text-[#0FA1FD]/30">
                                 <MessageCircle size={40} fill="currentColor" />
                             </div>
                             <div className="absolute -top-12 -left-12 text-[#0e3a64]/20">
                                 <MessageCircle size={30} fill="currentColor" className="scale-x-[-1]" />
                             </div>
                             <div className="absolute -top-20 left-0 text-[#0FA1FD]/20">
                                 <MessageCircle size={24} fill="currentColor" />
                             </div>

                             {/* Person */}
                             <div className="flex items-end">
                                 <div className="bg-[#eef8ff] p-4 rounded-full mb-2">
                                     <User size={64} className="text-[#0e3a64]" />
                                 </div>
                             </div>
                         </div>
                    </div>
                </div>
            </div>
        </div>
      )}

    </div>
  );
};

export default SMSHistoryPage;