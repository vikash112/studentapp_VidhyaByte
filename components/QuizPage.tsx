import React, { useState } from 'react';
import { ChevronLeft, Trophy, BarChart3, CheckCircle2, Brain, Code } from 'lucide-react';

interface QuizPageProps {
  onBack: () => void;
  onOpenXML: () => void;
  onNavigateToLeaderboard: () => void;
  onNavigateToDetails?: (title: string) => void;
  userName: string;
}

type FilterType = 'ONGOING' | 'COMPLETED';

interface QuizItem {
  id: string;
  title: string;
  subject: string;
  dueDate: string;
  questions: number;
  duration: string;
  status: 'ONGOING' | 'COMPLETED';
  score?: string; // Only for completed
  imageColor: string;
}

const MOCK_QUIZZES: QuizItem[] = [
  {
    id: '1',
    title: 'Conflict Resolution Hindi',
    subject: 'Hindi',
    dueDate: '31-Jan-26',
    questions: 10,
    duration: '15 Mins',
    status: 'ONGOING',
    imageColor: 'bg-orange-100'
  },
  {
    id: '2',
    title: 'Service Standards',
    subject: 'Social Studies',
    dueDate: '31-Jan-26',
    questions: 15,
    duration: '20 Mins',
    status: 'ONGOING',
    imageColor: 'bg-blue-100'
  },
  {
    id: '3',
    title: 'Science: Solar System',
    subject: 'Science',
    dueDate: '28-Feb-26',
    questions: 20,
    duration: '30 Mins',
    status: 'ONGOING',
    imageColor: 'bg-purple-100'
  },
  {
    id: '4',
    title: 'Maths: Algebra Basics',
    subject: 'Mathematics',
    dueDate: '10-Jan-26',
    questions: 10,
    duration: '15 Mins',
    status: 'COMPLETED',
    score: '8/10',
    imageColor: 'bg-green-100'
  },
  {
    id: '5',
    title: 'English Grammar',
    subject: 'English',
    dueDate: '05-Jan-26',
    questions: 25,
    duration: '45 Mins',
    status: 'COMPLETED',
    score: '22/25',
    imageColor: 'bg-pink-100'
  }
];

const QuizPage: React.FC<QuizPageProps> = ({ onBack, onOpenXML, onNavigateToLeaderboard, onNavigateToDetails, userName }) => {
  const [activeFilter, setActiveFilter] = useState<FilterType>('ONGOING');

  const filteredQuizzes = MOCK_QUIZZES.filter(q => q.status === activeFilter);

  return (
    <div className="min-h-screen bg-[#f8fbff] flex flex-col relative">
      {/* Header */}
      <div className="bg-[#0e3a64] text-white px-4 py-4 flex items-center justify-between shadow-md sticky top-0 z-50">
        <div className="flex items-center">
            <button onClick={onBack} className="mr-4 hover:bg-white/20 p-1 rounded-full transition-colors">
            <ChevronLeft size={24} />
            </button>
            <h1 className="text-lg font-bold">Quiz Zone</h1>
        </div>
        <button 
            onClick={onOpenXML}
            className="text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-1.5 rounded-full transition-all"
        >
            <Code size={20} />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto pb-24">
        
        {/* User Greeting Banner */}
        <div className="bg-[#eff6ff] p-5 flex items-center justify-between">
            <div>
                <h2 className="text-lg font-bold text-gray-900 mb-3">Hello, {userName.split(' ')[0]}</h2>
                <div className="flex gap-3">
                    <div className="flex items-center gap-1.5 bg-white border border-blue-200 px-3 py-1.5 rounded-full shadow-sm">
                        <Trophy size={14} className="text-blue-600" />
                        <span className="text-xs font-bold text-blue-900">Credits: 1</span>
                    </div>
                    <button 
                        onClick={onNavigateToLeaderboard}
                        className="flex items-center gap-1.5 bg-white border border-blue-200 px-3 py-1.5 rounded-full shadow-sm hover:bg-blue-50 active:bg-blue-100 transition-colors"
                    >
                        <BarChart3 size={14} className="text-blue-600" />
                        <span className="text-xs font-bold text-blue-900">Leaderboard</span>
                    </button>
                </div>
            </div>
            {/* Illustration */}
            <div className="w-24 h-24 relative">
                    {/* Simple CSS Illustration of a student */}
                    <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center border-2 border-white shadow-sm overflow-hidden">
                        <Brain size={48} className="text-blue-400 opacity-50" />
                    </div>
                    </div>
            </div>
        </div>

        {/* Sub Filters */}
        <div className="px-4 py-4">
            <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-gray-900 text-base">Today's Trainings</h3>
                <span className="text-[#0FA1FD] text-xs font-bold">View Full Calendar</span>
            </div>
            
            <div className="flex gap-3 mb-4">
                <button 
                    onClick={() => setActiveFilter('ONGOING')}
                    className={`px-5 py-2 rounded-full text-xs font-bold transition-colors border ${
                        activeFilter === 'ONGOING' 
                        ? 'bg-[#0FA1FD] text-white border-[#0FA1FD] shadow-md' 
                        : 'bg-white text-gray-600 border-gray-200'
                    }`}
                >
                    Ongoing
                </button>
                <button 
                    onClick={() => setActiveFilter('COMPLETED')}
                    className={`px-5 py-2 rounded-full text-xs font-bold transition-colors border ${
                        activeFilter === 'COMPLETED' 
                        ? 'bg-[#0FA1FD] text-white border-[#0FA1FD] shadow-md' 
                        : 'bg-white text-gray-600 border-gray-200'
                    }`}
                >
                    Completed
                </button>
            </div>

            {/* Cards Grid */}
            <div className="grid grid-cols-2 gap-4">
                {filteredQuizzes.length > 0 ? (
                    filteredQuizzes.map(quiz => (
                        <div key={quiz.id} className="bg-white p-3 rounded-xl border border-gray-100 shadow-sm flex flex-col h-full">
                            <div className={`h-24 rounded-lg mb-3 flex items-center justify-center ${quiz.imageColor}`}>
                                {activeFilter === 'COMPLETED' && quiz.score ? (
                                    <div className="flex flex-col items-center">
                                        <span className="text-2xl font-bold opacity-70">{quiz.score}</span>
                                        <span className="text-[10px] uppercase font-bold opacity-50">Score</span>
                                    </div>
                                ) : (
                                    <Brain size={32} className="text-gray-600 opacity-20" />
                                )}
                            </div>
                            <h4 className="font-bold text-gray-900 text-sm leading-tight mb-2 line-clamp-2 min-h-[40px]">
                                {quiz.title}
                            </h4>
                            
                            <div className="flex-1">
                                <p className="text-xs text-gray-500 font-medium mb-3">Due At : {quiz.dueDate}</p>
                            </div>

                            <button 
                                onClick={() => onNavigateToDetails && onNavigateToDetails(quiz.title)}
                                className="w-full border border-[#0FA1FD] text-[#0FA1FD] py-2 rounded-lg font-bold text-xs hover:bg-blue-50 transition-colors"
                            >
                                {activeFilter === 'ONGOING' ? 'Details' : 'View Report'}
                            </button>
                        </div>
                    ))
                ) : (
                    <div className="col-span-2 py-10 flex flex-col items-center justify-center text-gray-400">
                        <CheckCircle2 size={40} className="mb-2 opacity-20" />
                        <p className="text-sm">No {activeFilter.toLowerCase()} quizzes found.</p>
                    </div>
                )}
            </div>
        </div>

      </div>
    </div>
  );
};

export default QuizPage;