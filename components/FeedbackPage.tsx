import React, { useState } from 'react';
import { ChevronLeft, FolderOpen, HelpCircle, Code } from 'lucide-react';

interface FeedbackPageProps {
  onBack: () => void;
  onOpenXML: () => void;
}

type TabType = 'PENDING' | 'SUBMITTED';

const FeedbackPage: React.FC<FeedbackPageProps> = ({ onBack, onOpenXML }) => {
  const [activeTab, setActiveTab] = useState<TabType>('PENDING');

  return (
    <div className="min-h-screen bg-[#f8fbff] flex flex-col relative">
      {/* Header */}
      <div className="bg-[#0e3a64] text-white px-4 py-4 flex items-center justify-between shadow-md sticky top-0 z-40">
        <div className="flex items-center">
            <button onClick={onBack} className="mr-4 hover:bg-white/20 p-1 rounded-full transition-colors">
            <ChevronLeft size={24} />
            </button>
            <h1 className="text-lg font-bold">Feedback</h1>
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
            onClick={() => setActiveTab('PENDING')}
            className={`flex-1 py-3.5 text-sm font-bold text-center border-b-2 transition-colors ${
                activeTab === 'PENDING' ? 'border-[#0e3a64] text-[#0e3a64]' : 'border-transparent text-gray-500'
            }`}
        >
            Pending Feedback
        </button>
        <button 
            onClick={() => setActiveTab('SUBMITTED')}
            className={`flex-1 py-3.5 text-sm font-bold text-center border-b-2 transition-colors ${
                activeTab === 'SUBMITTED' ? 'border-[#0e3a64] text-[#0e3a64]' : 'border-transparent text-gray-500'
            }`}
        >
            Submitted Feedback
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 pb-20">
        <div className="bg-white rounded-2xl shadow-sm p-8 flex flex-col items-center justify-center w-full max-w-sm aspect-square text-center">
            <div className="relative mb-6">
                 <div className="w-32 h-32 bg-[#f8f9fa] rounded-full flex items-center justify-center relative overflow-hidden">
                    {/* Abstract Blue Shapes to mimic illustration */}
                    <div className="absolute top-4 left-4 w-16 h-12 bg-blue-400 rounded-md transform -rotate-12 opacity-80"></div>
                    <div className="absolute top-8 left-6 w-16 h-12 bg-blue-500 rounded-md transform -rotate-6 z-10"></div>
                    <div className="absolute top-12 left-8 w-16 h-12 bg-[#0e3a64] rounded-md z-20"></div>
                    
                    {/* Question Mark */}
                    <div className="absolute bottom-6 right-6 z-30 bg-white rounded-full p-1 shadow-sm">
                         <HelpCircle size={28} className="text-[#0e3a64] fill-blue-100" />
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

export default FeedbackPage;