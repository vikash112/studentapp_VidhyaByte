import React from 'react';
import { ChevronLeft, Code, Banknote, CalendarClock, Clock, Wallet } from 'lucide-react';

interface FeesPageProps {
  onBack: () => void;
  onPayClick: () => void;
  onOpenXML: () => void;
}

const FeesPage: React.FC<FeesPageProps> = ({ onBack, onPayClick, onOpenXML }) => {
  const feeData = {
    total: 56040,
    due: 12660,
    paid: 43380,
    late: 0,
    advance: 0
  };

  // Calculate percentage for the circle
  const percentage = Math.round((feeData.paid / feeData.total) * 100);
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="min-h-screen bg-white flex flex-col relative">
      {/* Header */}
      <div className="bg-[#0e3a64] text-white px-4 py-4 flex items-center justify-between shadow-md sticky top-0 z-50">
        <div className="flex items-center">
            <button onClick={onBack} className="mr-4 hover:bg-white/20 p-1 rounded-full transition-colors">
            <ChevronLeft size={24} />
            </button>
            <h1 className="text-lg font-bold">Fees</h1>
        </div>
        <button 
            onClick={onOpenXML}
            className="text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-1.5 rounded-full transition-all"
        >
            <Code size={20} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-5 pb-24">
        
        <h2 className="text-gray-900 font-bold text-lg mb-6">Summary</h2>

        {/* Custom Circular Grid Layout */}
        <div className="relative mb-8 h-[360px] w-full max-w-[340px] mx-auto">
            
            {/* Top Left - Total Fee */}
            <div className="absolute top-0 left-0 w-[48%] h-[170px] bg-white rounded-2xl border border-blue-100 shadow-sm p-4 flex flex-col items-center pt-6">
                <div className="bg-white border border-blue-100 p-2 rounded-lg text-blue-500 mb-3">
                    <Banknote size={24} strokeWidth={1.5} />
                </div>
                <span className="text-blue-500 font-bold text-xl">₹ {feeData.total}</span>
                <span className="text-gray-600 text-xs font-medium mt-1">Total Fee*</span>
            </div>

            {/* Top Right - Total Due */}
            <div className="absolute top-0 right-0 w-[48%] h-[170px] bg-white rounded-2xl border border-red-100 shadow-sm p-4 flex flex-col items-center pt-6">
                <div className="bg-white border border-red-100 p-2 rounded-lg text-red-500 mb-3">
                    <CalendarClock size={24} strokeWidth={1.5} />
                </div>
                <span className="text-red-500 font-bold text-xl">₹ {feeData.due}</span>
                <span className="text-gray-600 text-xs font-medium mt-1">Total Due*</span>
            </div>

            {/* Bottom Left - Late Fee */}
            <div className="absolute bottom-0 left-0 w-[48%] h-[170px] bg-white rounded-2xl border border-orange-100 shadow-sm p-4 flex flex-col items-center justify-end pb-6">
                <span className="text-orange-400 font-bold text-xl">₹ {feeData.late}</span>
                <span className="text-gray-600 text-xs font-medium mt-1 mb-3">Late Fee</span>
                <div className="bg-white border border-orange-100 p-2 rounded-lg text-orange-400">
                    <Clock size={24} strokeWidth={1.5} />
                </div>
            </div>

            {/* Bottom Right - Advance Fee */}
            <div className="absolute bottom-0 right-0 w-[48%] h-[170px] bg-white rounded-2xl border border-green-100 shadow-sm p-4 flex flex-col items-center justify-end pb-6">
                <span className="text-green-500 font-bold text-xl">₹ {feeData.advance}</span>
                <span className="text-gray-600 text-xs font-medium mt-1 mb-3">Advance Fee</span>
                <div className="bg-white border border-green-100 p-2 rounded-lg text-green-500">
                    <Wallet size={24} strokeWidth={1.5} />
                </div>
            </div>

            {/* Center Circular Progress */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-44 h-44 bg-white rounded-full flex items-center justify-center z-10">
                <div className="relative w-36 h-36">
                    {/* SVG Circle */}
                    <svg className="w-full h-full transform -rotate-90">
                        {/* Background Circle */}
                        <circle
                            cx="72"
                            cy="72"
                            r="56"
                            stroke="#e5e7eb"
                            strokeWidth="12"
                            fill="none"
                        />
                        {/* Progress Circle */}
                        <circle
                            cx="72"
                            cy="72"
                            r="56"
                            stroke="#0e3a64"
                            strokeWidth="12"
                            fill="none"
                            strokeDasharray={2 * Math.PI * 56}
                            strokeDashoffset={2 * Math.PI * 56 - (percentage / 100) * 2 * Math.PI * 56}
                            strokeLinecap="round"
                        />
                    </svg>
                    {/* Center Text */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-[#0e3a64] font-bold text-2xl">
                            {feeData.paid}
                        </span>
                        <span className="text-gray-600 text-xs font-bold mt-1">
                            Paid Fee*
                        </span>
                    </div>
                </div>
            </div>

        </div>

        <p className="text-gray-500 text-xs text-center mb-8 px-8">
            Track your fee status and make secure payments below
        </p>

        <div className="flex gap-4">
             <button className="flex-1 bg-white border border-[#0e3a64] text-[#0e3a64] py-3.5 rounded-lg font-bold text-sm hover:bg-blue-50 transition-colors">
                 Fee Receipt
             </button>
             <button 
                onClick={onPayClick}
                className="flex-1 bg-[#0e3a64] text-white py-3.5 rounded-lg font-bold text-sm shadow-md hover:bg-[#0b2d4f] transition-colors"
             >
                 Pay Fees
             </button>
        </div>

      </div>
    </div>
  );
};

export default FeesPage;