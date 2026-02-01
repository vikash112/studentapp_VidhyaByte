import React from 'react';
import { ChevronLeft, Search, Book, Paperclip } from 'lucide-react';

export interface SyllabusItem {
  id: string;
  subject: string;
  title: string;
  date: string;
  content: string; // HTML-like string for description
  attachments?: Array<{ type: 'pdf' | 'img', name: string }>;
}

export const MOCK_SYLLABUS: SyllabusItem[] = [
  {
    id: '1',
    subject: 'E.V.S.',
    title: 'STEM ACTIVITY - II (OCT & NOV.-2025-26)',
    date: '19 Dec 2025',
    content: 'STEM ACTIVITY - II (OCT & NOV.-2025-26)',
    attachments: [{ type: 'pdf', name: 'FEELINGS_SHIELD_I...' }]
  },
  {
    id: '2',
    subject: 'All Subjects',
    title: 'CLASS - II MONTH LY PLANNER OF D...',
    date: '02 Dec 2025',
    content: 'CLASS - II MONTH LY PLANNER OF DECEMBER MONTH - 2025-26',
    attachments: [{ type: 'pdf', name: 'II_MONTHLY_PLANNER_DEC.pdf' }]
  },
  {
    id: '3',
    subject: 'All Subjects',
    title: 'CLASS - II MONTH LY PLANNER OF N...',
    date: '01 Nov 2025',
    content: 'CLASS - II MONTH LY PLANNER OF NOVEMBER MONTH - 2025-26',
    attachments: [{ type: 'pdf', name: 'II_MONTHLY_PLANNER_NOV.pdf' }]
  },
  {
    id: '4',
    subject: 'E.V.S.',
    title: 'STEM FILES - II (SEP. 2025)',
    date: '25 Sep 2025',
    content: 'STEM FILES SUBMISSION DETAILS',
    attachments: [{ type: 'pdf', name: 'STEM_FILES_SEP.pdf' }]
  },
  {
    id: '5',
    subject: 'All Subjects',
    title: 'CLASS - II MONTH LY PLANNER OF O...',
    date: '01 Oct 2025',
    content: 'Monthly Planner Details for October.',
    attachments: [{ type: 'pdf', name: 'II_MONTHLY_PLANNER_OCT.pdf' }]
  },
  {
    id: '6',
    subject: 'All Subjects',
    title: 'CLASS - II MONTH LY PLANNER OF S...',
    date: '01 Sep 2025',
    content: 'Monthly Planner Details for September.',
    attachments: [{ type: 'pdf', name: 'II_MONTHLY_PLANNER_SEP.pdf' }]
  },
  {
    id: '7',
    subject: 'E.V.S.',
    title: 'STEM ACTIVITY - CLASS II (AUGUST , ...',
    date: '10 Aug 2025',
    content: 'STEM Activity Details.',
    attachments: [{ type: 'pdf', name: 'STEM_AUG.pdf' }]
  },
  {
    id: '8',
    subject: 'E.V.S.',
    title: 'STEM ACITIVITY - CLASS II (JULY, 2025)',
    date: '10 Jul 2025',
    content: 'STEM Activity Details.',
    attachments: [{ type: 'pdf', name: 'STEM_JULY.pdf' }]
  },
   {
    id: '9',
    subject: 'All Subjects',
    title: 'CLASS - II MONTH LY PLANNER OF A...',
    date: '01 Apr 2025',
    content: 'Monthly Planner Details for April.',
    attachments: [{ type: 'pdf', name: 'II_MONTHLY_PLANNER_APR.pdf' }]
  }
];

interface SyllabusPageProps {
  onBack: () => void;
  onSelect: (item: SyllabusItem) => void;
}

const SyllabusPage: React.FC<SyllabusPageProps> = ({ onBack, onSelect }) => {
  return (
    <div className="min-h-screen bg-[#f0f9ff] flex flex-col">
      {/* Header */}
      <div className="bg-[#0e3a64] text-white px-4 py-4 flex items-center justify-between shadow-md sticky top-0 z-50">
        <div className="flex items-center">
            <button onClick={onBack} className="mr-4 hover:bg-white/20 p-1 rounded-full transition-colors">
            <ChevronLeft size={24} />
            </button>
            <h1 className="text-lg font-bold">Syllabus</h1>
        </div>
        <button className="hover:bg-white/20 p-1.5 rounded-full transition-colors">
            <Search size={22} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {MOCK_SYLLABUS.map((item) => (
            <div 
                key={item.id} 
                onClick={() => onSelect(item)}
                className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-center justify-between cursor-pointer active:scale-[0.99] transition-transform"
            >
                <div className="flex items-center gap-4 flex-1">
                    {/* Purple Gradient Icon */}
                    <div className="w-12 h-12 bg-gradient-to-br from-[#d8b4fe] to-[#a855f7] rounded-full flex items-center justify-center text-white shrink-0 shadow-sm border border-purple-200">
                        <Book size={22} />
                    </div>
                    <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-gray-900 text-base">{item.subject}</h3>
                        <p className="text-xs text-gray-500 font-medium truncate mt-1 uppercase tracking-tight">
                            {item.title}
                        </p>
                    </div>
                </div>
                
                {item.attachments && (
                    <div className="text-gray-400 ml-2">
                        <Paperclip size={18} />
                    </div>
                )}
            </div>
        ))}
      </div>
    </div>
  );
};

export default SyllabusPage;