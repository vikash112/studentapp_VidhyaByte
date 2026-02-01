import React from 'react';
import { ChevronLeft, Thermometer, Snowflake, Stethoscope, BriefcaseMedical, HelpCircle, Code } from 'lucide-react';

interface InfirmaryPageProps {
  onBack: () => void;
  onOpenXML: () => void;
}

const InfirmaryPage: React.FC<InfirmaryPageProps> = ({ onBack, onOpenXML }) => {
  return (
    <div className="min-h-screen bg-[#f8fbff] flex flex-col relative">
      {/* Header */}
      <div className="bg-[#0e3a64] text-white px-4 py-4 flex items-center justify-between shadow-md sticky top-0 z-40">
        <div className="flex items-center">
            <button onClick={onBack} className="mr-4 hover:bg-white/20 p-1 rounded-full transition-colors">
            <ChevronLeft size={24} />
            </button>
            <h1 className="text-lg font-bold">Infirmary</h1>
        </div>
        <button 
            onClick={onOpenXML}
            className="text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-1.5 rounded-full transition-all"
        >
            <Code size={20} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto pb-20">
        {/* Banner */}
        <div className="bg-[#e0f2fe] px-6 py-6 flex items-center justify-between border-b border-blue-100">
           <div className="flex items-center gap-4">
              <div className="bg-[#0e3a64] p-2.5 rounded-xl text-white shadow-sm">
                  <BriefcaseMedical size={24} />
              </div>
              <span className="text-[#0e3a64] font-bold text-lg leading-tight">Total Infirmary<br/>Visit</span>
           </div>
           <span className="text-[#0e3a64] font-bold text-3xl">0</span>
        </div>

        <div className="p-5">
            <h3 className="text-black font-bold text-base mb-4">Visit Summary</h3>

            {/* Summary Cards */}
            <div className="grid grid-cols-3 gap-3 mb-8">
                {/* Fever */}
                <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col items-center justify-between h-24">
                    <div className="flex justify-between w-full items-start">
                         <span className="text-gray-900 font-bold text-xl">0</span>
                         <div className="bg-red-50 p-1.5 rounded-full text-red-500">
                             <Thermometer size={18} />
                         </div>
                    </div>
                    <span className="text-gray-500 text-xs font-semibold w-full text-left">Fever</span>
                </div>

                {/* Cold */}
                <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col items-center justify-between h-24">
                    <div className="flex justify-between w-full items-start">
                         <span className="text-gray-900 font-bold text-xl">0</span>
                         <div className="bg-blue-50 p-1.5 rounded-full text-blue-500">
                             <Snowflake size={18} />
                         </div>
                    </div>
                    <span className="text-gray-500 text-xs font-semibold w-full text-left">Cold</span>
                </div>

                {/* Other */}
                <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col items-center justify-between h-24">
                    <div className="flex justify-between w-full items-start">
                         <span className="text-gray-900 font-bold text-xl">0</span>
                         <div className="bg-purple-50 p-1.5 rounded-full text-purple-500">
                             <Stethoscope size={18} />
                         </div>
                    </div>
                    <span className="text-gray-500 text-xs font-semibold w-full text-left">Other</span>
                </div>
            </div>

            <h3 className="text-black font-bold text-base mb-4">Visit History</h3>

            {/* Empty State Card */}
            <div className="flex flex-col items-center justify-center">
                <div className="bg-white rounded-2xl shadow-sm p-8 flex flex-col items-center justify-center w-full max-w-sm aspect-square text-center">
                    <div className="relative mb-8">
                        <div className="w-32 h-32 bg-[#f8f9fa] rounded-full flex items-center justify-center relative overflow-hidden">
                            {/* Abstract Blue Shapes to mimic illustration */}
                            <div className="absolute top-5 left-5 w-16 h-12 bg-blue-400 rounded-md transform -rotate-12 opacity-90 shadow-sm"></div>
                            <div className="absolute top-9 left-7 w-16 h-12 bg-blue-500 rounded-md transform -rotate-6 z-10 shadow-sm border-t border-white/20"></div>
                            <div className="absolute top-14 left-9 w-16 h-12 bg-[#0e3a64] rounded-md z-20 shadow-md border-t border-white/20"></div>
                            
                            {/* Question Mark */}
                            <div className="absolute bottom-6 right-6 z-30 bg-white rounded-full p-1.5 shadow-md">
                                <HelpCircle size={28} className="text-[#0e3a64] fill-blue-100" />
                            </div>
                        </div>
                    </div>
                    <h3 className="text-gray-900 font-bold text-lg mb-2 uppercase tracking-wide">Data Not Found!</h3>
                    <p className="text-gray-500 text-sm">Kindly check again for latest updates</p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default InfirmaryPage;