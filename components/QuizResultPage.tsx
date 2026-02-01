import React from 'react';
import { Trophy, BarChart3, RotateCcw, Share2, FileText } from 'lucide-react';

interface QuizResultPageProps {
  score: number;
  total: number;
  onNavigateToLeaderboard: () => void;
  onRetry: () => void;
  onViewReport: () => void;
}

const QuizResultPage: React.FC<QuizResultPageProps> = ({ score, total, onNavigateToLeaderboard, onRetry, onViewReport }) => {
  const percentage = Math.round((score / total) * 100);
  let message = "Keep Trying!";
  let subMessage = "You can do better next time.";
  let color = "text-red-500";
  
  if (percentage >= 80) {
      message = "Outstanding!";
      subMessage = "You're a superstar!";
      color = "text-green-500";
  } else if (percentage >= 50) {
      message = "Good Job!";
      subMessage = "Keep practicing to improve.";
      color = "text-[#0e3a64]";
  }

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-[#f0f9ff] to-white -z-10 rounded-b-[50%] scale-x-150"></div>

      <div className="mb-8 relative">
          <div className="w-40 h-40 bg-white rounded-full flex items-center justify-center shadow-xl border-4 border-white relative z-10">
              <div className="text-center">
                  <span className={`block text-5xl font-black ${color}`}>{score}</span>
                  <span className="text-gray-400 text-sm font-bold uppercase">Out of {total}</span>
              </div>
          </div>
          {/* Decorative Stars */}
          {percentage >= 50 && (
             <>
                <Trophy size={32} className="absolute -top-2 -right-2 text-yellow-400 fill-yellow-400 animate-bounce z-20" />
                <div className="absolute top-1/2 -left-12 w-2 h-2 bg-blue-400 rounded-full"></div>
                <div className="absolute top-10 -right-8 w-3 h-3 bg-green-400 rounded-full"></div>
             </>
          )}
      </div>

      <h1 className={`text-3xl font-bold mb-2 ${color}`}>{message}</h1>
      <p className="text-gray-500 text-sm mb-12 text-center max-w-[200px]">{subMessage}</p>

      <div className="w-full max-w-xs space-y-4">
          <button 
            onClick={onViewReport}
            className="w-full bg-[#0e3a64] text-white py-4 rounded-xl font-bold text-base shadow-lg hover:bg-[#0b2d4f] transition-all flex items-center justify-center gap-2 active:scale-95"
          >
              <FileText size={20} />
              View Report
          </button>

          <button 
            onClick={onNavigateToLeaderboard}
            className="w-full bg-white border border-[#0e3a64] text-[#0e3a64] py-3.5 rounded-xl font-bold text-base shadow-sm hover:bg-blue-50 transition-all flex items-center justify-center gap-2 active:scale-95"
          >
              <BarChart3 size={20} />
              View Leaderboard
          </button>

          <div className="flex gap-4">
              <button 
                onClick={onRetry}
                className="flex-1 bg-white border border-gray-200 text-gray-700 py-3 rounded-xl font-bold text-sm shadow-sm hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
              >
                  <RotateCcw size={18} /> Retry
              </button>
              <button className="flex-1 bg-white border border-gray-200 text-gray-700 py-3 rounded-xl font-bold text-sm shadow-sm hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                  <Share2 size={18} /> Share
              </button>
          </div>
      </div>
    </div>
  );
};

export default QuizResultPage;