import React, { useState } from 'react';
import { ChevronLeft, SlidersHorizontal, Book, ChevronDown, ChevronUp, FileText, Link as LinkIcon } from 'lucide-react';

export interface HomeworkItem {
  id: string;
  date: string; // Display date like "30 Dec 2025"
  subject: string;
  category: string; // "HOMEWORK" or "HOLIDAY HOMEWORK"
  title: string;
  content: string;
  hasLink?: boolean;
  status?: 'PENDING' | 'SUBMITTED';
  teacher?: string;
  dueDate?: string;
  attachments?: Array<{ type: 'pdf' | 'img', name: string }>;
}

interface HomeworkPageProps {
  onBack: () => void;
  onSelectHomework: (item: HomeworkItem) => void;
}

export const MOCK_HOMEWORK: HomeworkItem[] = [
  {
    id: '1',
    date: '30 Dec 2025',
    subject: 'All Subjects',
    category: 'HOLIDAY HOMEWORK',
    title: 'Holiday homework',
    content: '*Class-II* *Winter Break Holiday Home Work* *Subject - English* • Revise L-10, 12 (voices) *Frame sentences- little, each, once, we, said (Do it in notebook.)',
    status: 'PENDING',
    teacher: 'DEEPANSHI PRAJAPATI',
    dueDate: '30 Dec 2025 | 10:14 AM'
  },
  {
    id: '2',
    date: '24 Dec 2025',
    subject: 'All Subjects',
    category: 'HOMEWORK',
    title: 'Homework',
    content: 'Hindi- Learn poem- Hello Winter. Maths - Do the given worksheet.',
    status: 'PENDING',
    teacher: 'DEEPANSHI PRAJAPATI',
    dueDate: '24 Dec 2025 | 11:52 AM',
    attachments: [
        { type: 'pdf', name: 'II_HINDI_241225.pdf' },
        { type: 'pdf', name: 'CLASS_2_EVS_2412202...' }
    ]
  },
  {
    id: '3',
    date: '23 Dec 2025',
    subject: 'All Subjects',
    category: 'HOMEWORK',
    title: 'Homework',
    content: '--',
    status: 'SUBMITTED',
    teacher: 'SUNITA SHARMA',
    dueDate: '23 Dec 2025 | 02:00 PM'
  },
  {
    id: '4',
    date: '22 Dec 2025',
    subject: 'HINDI',
    category: 'HOMEWORK',
    title: 'Homework',
    content: 'https://drive.google.com/drive/folders/1UjTrRq0dlkHELqb_MpKcBZQHNYmR5bD',
    hasLink: true,
    status: 'PENDING',
    teacher: 'RESHMA',
    dueDate: '22 Dec 2025 | 10:00 AM'
  },
  {
    id: '5',
    date: '12 Dec 2025',
    subject: 'All Subjects',
    category: 'HOMEWORK',
    title: 'Homework',
    content: 'English- Learn poem- Hello Winter for oral grading on Monday,15-12-25Maths- Do the given workshe...',
    status: 'PENDING',
    teacher: 'DEEPANSHI PRAJAPATI',
    dueDate: '12 Dec 2025 | 2:28 PM',
    attachments: [
        { type: 'img', name: 'worksheet_clocks.jpg' }
    ]
  },
  {
    id: '6',
    date: '11 Dec 2025',
    subject: 'All Subjects',
    category: 'HOMEWORK',
    title: 'Homework',
    content: 'E.v.s-Do given work in copy.Maths -Do practice to make clock.Note -Bring 1 bangle daily.',
    status: 'SUBMITTED',
    teacher: 'DEEPANSHI PRAJAPATI',
    dueDate: '11 Dec 2025 | 03:00 PM'
  },
   {
    id: '7',
    date: '17 Dec 2025',
    subject: 'HINDI',
    category: 'HOMEWORK',
    title: 'Homework',
    content: '--',
    status: 'PENDING'
  },
   {
    id: '8',
    date: '27 Nov 2025',
    subject: 'HINDI',
    category: 'HOMEWORK',
    title: '--',
    content: 'https://drive.google.com/drive/folders/1bU6C-pH6b9XM4PUhpbGCm28-ZSQDq6Mu',
    hasLink: true,
    status: 'PENDING'
  }
];

const SUBJECTS = ['All Subjects', 'ENGLISH', 'HINDI', 'MATHEMATICS', 'E.V.S.', 'G.K.'];

const HomeworkPage: React.FC<HomeworkPageProps> = ({ onBack, onSelectHomework }) => {
  const [activeTab, setActiveTab] = useState<'DATE' | 'SUBJECT'>('DATE');
  const [expandedSubject, setExpandedSubject] = useState<string | null>('HINDI');

  // Group by Date
  const uniqueDates = Array.from(new Set(MOCK_HOMEWORK.map(item => item.date)));

  const toggleSubject = (subject: string) => {
    if (expandedSubject === subject) {
      setExpandedSubject(null);
    } else {
      setExpandedSubject(subject);
    }
  };

  return (
    <div className="min-h-screen bg-[#f0f9ff] flex flex-col">
      {/* Header */}
      <div className="bg-[#0e3a64] text-white px-4 py-4 flex items-center justify-between shadow-md sticky top-0 z-50">
        <div className="flex items-center">
            <button onClick={onBack} className="mr-4 hover:bg-white/20 p-1 rounded-full transition-colors">
                <ChevronLeft size={24} />
            </button>
            <h1 className="text-lg font-bold">Homework</h1>
        </div>
        <button className="hover:bg-white/20 p-1.5 rounded-full transition-colors">
            <SlidersHorizontal size={22} />
        </button>
      </div>

      {/* Tabs */}
      <div className="bg-white flex border-b border-gray-200">
        <button 
            onClick={() => setActiveTab('DATE')}
            className={`flex-1 py-3.5 text-sm font-bold text-center border-b-2 transition-colors ${
                activeTab === 'DATE' ? 'border-[#0e3a64] text-[#0e3a64]' : 'border-transparent text-gray-500'
            }`}
        >
            Date Wise
        </button>
        <button 
            onClick={() => setActiveTab('SUBJECT')}
            className={`flex-1 py-3.5 text-sm font-bold text-center border-b-2 transition-colors ${
                activeTab === 'SUBJECT' ? 'border-[#0e3a64] text-[#0e3a64]' : 'border-transparent text-gray-500'
            }`}
        >
            Subject Wise
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        
        {/* DATE WISE VIEW */}
        {activeTab === 'DATE' && (
            <div className="space-y-6">
                {uniqueDates.map(date => {
                    const items = MOCK_HOMEWORK.filter(h => h.date === date);
                    return (
                        <div key={date}>
                            {/* Date Header */}
                            <div className="bg-[#e2e8f0] px-4 py-2 mb-3 -mx-4">
                                <span className="font-bold text-gray-700 text-sm">{date}</span>
                            </div>
                            
                            {/* Items */}
                            <div className="space-y-4">
                                {items.map(item => (
                                    <div 
                                        key={item.id} 
                                        onClick={() => onSelectHomework(item)}
                                        className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden active:scale-[0.99] transition-transform cursor-pointer"
                                    >
                                        {/* Item Header */}
                                        <div className="bg-[#eff6ff] px-4 py-3 flex items-center border-b border-blue-50">
                                            <div className="bg-white p-1.5 rounded-md text-[#7c3aed] mr-3 shadow-sm border border-purple-100">
                                                <Book size={18} />
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-gray-900 text-sm">{item.subject}</h3>
                                                <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wide">{item.category}</span>
                                            </div>
                                        </div>
                                        {/* Item Body */}
                                        <div className="p-4">
                                            <h4 className="font-bold text-gray-800 text-sm mb-1">{item.title}</h4>
                                            <p className={`text-sm ${item.hasLink ? 'text-blue-500 underline break-all' : 'text-gray-600'}`}>
                                                {item.content}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>
        )}

        {/* SUBJECT WISE VIEW */}
        {activeTab === 'SUBJECT' && (
            <div className="space-y-3">
                {SUBJECTS.map((subject) => {
                    const isExpanded = expandedSubject === subject;
                    const subjectItems = subject === 'All Subjects' 
                        ? MOCK_HOMEWORK 
                        : MOCK_HOMEWORK.filter(h => h.subject === subject);

                    return (
                        <div key={subject} className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
                            <button 
                                onClick={() => toggleSubject(subject)}
                                className="w-full flex items-center justify-between p-4 bg-white hover:bg-gray-50 transition-colors"
                            >
                                <div className="flex items-center space-x-3">
                                    <div className={`p-2 rounded-lg ${
                                        subject === 'ENGLISH' ? 'bg-pink-100 text-pink-500' :
                                        subject === 'HINDI' ? 'bg-blue-100 text-blue-600' :
                                        subject === 'MATHEMATICS' ? 'bg-green-100 text-green-600' :
                                        'bg-purple-100 text-purple-600'
                                    }`}>
                                        {subject === 'ENGLISH' ? <FileText size={20} /> : <Book size={20} />}
                                    </div>
                                    <span className="font-bold text-gray-800 text-sm uppercase">{subject}</span>
                                </div>
                                <div className="text-gray-400">
                                    {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                                </div>
                            </button>

                            {/* Expanded List */}
                            {isExpanded && (
                                <div className="border-t border-gray-100 bg-gray-50/50">
                                    {subjectItems.length > 0 ? (
                                        subjectItems.map(item => (
                                            <div 
                                                key={item.id} 
                                                onClick={() => onSelectHomework(item)}
                                                className="p-4 border-b border-gray-100 last:border-0 hover:bg-white transition-colors cursor-pointer"
                                            >
                                                <div className="flex items-center justify-between mb-2">
                                                    <div className="flex items-center space-x-2">
                                                        <div className="bg-blue-600 p-1.5 rounded-full text-white">
                                                            <span className="text-[10px] font-bold block leading-none">
                                                                {item.subject.substring(0, 2)}
                                                            </span>
                                                        </div>
                                                        <div className="flex flex-col">
                                                            <span className="font-bold text-gray-900 text-xs uppercase">{item.subject}</span>
                                                            <span className="text-[10px] text-gray-500 font-bold">{item.category}</span>
                                                        </div>
                                                    </div>
                                                    <span className="text-xs font-bold text-gray-600 bg-gray-100 px-2 py-1 rounded">
                                                        {item.date}
                                                    </span>
                                                </div>
                                                
                                                <div className="pl-9">
                                                     {item.title !== '--' && (
                                                        <h4 className="font-bold text-gray-800 text-sm mb-1">{item.title}</h4>
                                                     )}
                                                     <p className={`text-xs ${item.hasLink ? 'text-blue-600 underline break-all' : 'text-gray-500'}`}>
                                                        {item.content}
                                                     </p>
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="p-6 text-center text-gray-400 text-sm">
                                            No homework found for {subject}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        )}

      </div>
    </div>
  );
};

export default HomeworkPage;