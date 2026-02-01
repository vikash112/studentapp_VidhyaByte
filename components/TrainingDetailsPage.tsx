import React, { useState } from 'react';
import { ChevronLeft, ChevronDown, ChevronUp, Calendar, Clock, BookOpen, FileText } from 'lucide-react';

interface TrainingDetailsPageProps {
  onBack: () => void;
  onStartQuiz: () => void;
  title?: string;
}

const TrainingDetailsPage: React.FC<TrainingDetailsPageProps> = ({ onBack, onStartQuiz, title = "Conflict Resolution Hindi" }) => {
  const [expandedSection, setExpandedSection] = useState<'details' | 'progress' | null>('progress');

  const toggleSection = (section: 'details' | 'progress') => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <div className="min-h-screen bg-[#f8fbff] flex flex-col relative">
      {/* Header */}
      <div className="bg-white text-black px-4 py-4 flex items-center shadow-sm sticky top-0 z-50">
        <button onClick={onBack} className="mr-4 hover:bg-gray-100 p-1 rounded-full transition-colors">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-lg font-bold">Training Details</h1>
      </div>

      <div className="flex-1 overflow-y-auto p-4 pb-24">
        
        {/* Main Course Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 mb-4">
            <div className="flex items-center space-x-2 mb-2">
                <span className="bg-blue-50 text-blue-600 text-[10px] font-bold px-2 py-1 rounded">Course</span>
                <span className="bg-orange-50 text-orange-600 text-[10px] font-bold px-2 py-1 rounded">Mandatory</span>
            </div>
            
            <h2 className="text-gray-900 font-bold text-lg leading-tight mb-4">{title}</h2>
            
            <div className="flex justify-between items-center text-sm text-gray-600 mb-6 bg-gray-50 p-3 rounded-xl">
                <div className="flex flex-col">
                    <span className="text-[10px] text-gray-400 font-bold uppercase">Start Date</span>
                    <span className="font-semibold text-gray-900">07 Jan 2026</span>
                </div>
                <div className="w-px h-8 bg-gray-200"></div>
                <div className="flex flex-col">
                    <span className="text-[10px] text-gray-400 font-bold uppercase">End Date</span>
                    <span className="font-semibold text-gray-900">31 Jan 2026</span>
                </div>
                <div className="w-px h-8 bg-gray-200"></div>
                <div className="flex flex-col">
                    <span className="text-[10px] text-gray-400 font-bold uppercase">Pass Score</span>
                    <span className="font-semibold text-gray-900">50%</span>
                </div>
            </div>

            <button 
                onClick={onStartQuiz}
                className="w-full bg-[#0FA1FD] text-white py-3.5 rounded-xl font-bold text-sm shadow-lg shadow-blue-200 hover:bg-blue-600 active:scale-[0.98] transition-all"
            >
                Continue Learning
            </button>
        </div>

        {/* Expandable: Training Details */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 mb-4 overflow-hidden">
            <button 
                onClick={() => toggleSection('details')}
                className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
            >
                <div className="flex items-center space-x-3">
                    <div className="bg-purple-50 text-purple-600 p-2 rounded-lg">
                        <BookOpen size={18} />
                    </div>
                    <h3 className="font-bold text-gray-900 text-sm">Course Overview</h3>
                </div>
                {expandedSection === 'details' ? <ChevronUp size={18} className="text-gray-400" /> : <ChevronDown size={18} className="text-gray-400" />}
            </button>
            
            {expandedSection === 'details' && (
                <div className="px-4 pb-5 pt-1 border-t border-gray-50">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="p-3 bg-gray-50 rounded-lg">
                            <span className="text-gray-400 text-xs block mb-1">Duration</span>
                            <span className="font-semibold text-gray-900 flex items-center gap-1">
                                <Clock size={14} className="text-gray-400" /> 30 Mins
                            </span>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                            <span className="text-gray-400 text-xs block mb-1">Activities</span>
                            <span className="font-semibold text-gray-900 flex items-center gap-1">
                                <FileText size={14} className="text-gray-400" /> 2 Items
                            </span>
                        </div>
                    </div>
                </div>
            )}
        </div>

        {/* Expandable: Progress */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 mb-4 overflow-hidden">
            <button 
                onClick={() => toggleSection('progress')}
                className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
            >
                <div className="flex items-center space-x-3">
                    <div className="bg-green-50 text-green-600 p-2 rounded-lg">
                        <Calendar size={18} />
                    </div>
                    <h3 className="font-bold text-gray-900 text-sm">Your Progress</h3>
                </div>
                {expandedSection === 'progress' ? <ChevronUp size={18} className="text-gray-400" /> : <ChevronDown size={18} className="text-gray-400" />}
            </button>

            {expandedSection === 'progress' && (
                <div className="px-4 pb-5 pt-1 border-t border-gray-50">
                    <div className="border border-gray-200 rounded-xl p-4 mt-2">
                         <div className="flex justify-between items-start mb-3">
                             <h4 className="font-bold text-gray-900">Assignment 1</h4>
                             <span className="bg-yellow-100 text-yellow-700 text-[10px] font-bold px-2 py-1 rounded-full">
                                 In Progress
                             </span>
                         </div>

                         <div className="flex items-center text-xs text-gray-500 mb-4 bg-gray-50 p-2 rounded-lg">
                             <Calendar size={14} className="mr-2 text-gray-400" />
                             07 Jan 2026 - 31 Jan 2026
                         </div>

                         <div className="grid grid-cols-2 gap-3">
                             <div className="text-center p-2 border border-gray-100 rounded-lg">
                                 <span className="text-gray-400 text-[10px] uppercase font-bold block">Attempts</span>
                                 <span className="text-gray-900 font-bold text-sm">1/3</span>
                             </div>
                             <div className="text-center p-2 border border-gray-100 rounded-lg">
                                 <span className="text-gray-400 text-[10px] uppercase font-bold block">Best Score</span>
                                 <span className="text-gray-900 font-bold text-sm">--</span>
                             </div>
                         </div>
                    </div>
                </div>
            )}
        </div>

      </div>
    </div>
  );
};

export default TrainingDetailsPage;