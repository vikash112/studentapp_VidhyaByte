import React, { useState } from 'react';
import { ChevronLeft, Trophy, Crown, Medal, Search, Share2, Award } from 'lucide-react';

interface LeaderboardPageProps {
  onBack: () => void;
  onOpenXML: () => void;
  onViewReport: () => void;
}

interface RankUser {
  rank: number;
  name: string;
  score: string;
  avatarUrl?: string;
  isCurrentUser?: boolean;
}

const LeaderboardPage: React.FC<LeaderboardPageProps> = ({ onBack, onOpenXML, onViewReport }) => {
  const [activeTab, setActiveTab] = useState<'Weekly' | 'All Time'>('Weekly');

  const topThree: RankUser[] = [
    { rank: 1, name: 'Deepak Kumar', score: '980', avatarUrl: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150&h=150&fit=crop&q=80' },
    { rank: 2, name: 'Rubi', score: '945', avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&q=80' },
    { rank: 3, name: 'Nirmal', score: '890', avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&q=80' },
  ];

  const restList: RankUser[] = [
    { rank: 4, name: 'Indu', score: '850' },
    { rank: 5, name: 'Jessy George', score: '820' },
    { rank: 6, name: 'Komal', score: '780' },
    { rank: 7, name: 'Nisha', score: '750' },
    { rank: 8, name: 'Nekita', score: '710' },
    { rank: 9, name: 'Akash', score: '690' },
    { rank: 10, name: 'Mamta', score: '650' },
    { rank: 11, name: 'Shalu', score: '620' },
    { rank: 12, name: 'Reetu', score: '600' },
  ];

  const currentUser: RankUser = { rank: 24, name: 'You', score: '450', isCurrentUser: true };

  return (
    <div className="min-h-screen bg-[#f8fbff] flex flex-col relative">
      {/* Custom Header with Gradient */}
      <div className="bg-gradient-to-b from-[#0e3a64] to-[#1e5faf] pb-8 rounded-b-[40px] shadow-lg relative z-10">
          <div className="px-4 py-4 flex items-center justify-between text-white">
              <button onClick={onBack} className="hover:bg-white/20 p-2 rounded-full transition-colors">
                  <ChevronLeft size={24} />
              </button>
              <h1 className="text-lg font-bold tracking-wide">Leaderboard</h1>
              <button className="hover:bg-white/20 p-2 rounded-full transition-colors">
                  <Share2 size={22} />
              </button>
          </div>

          {/* Tabs */}
          <div className="flex justify-center mt-2 mb-6">
              <div className="bg-[#0b2d4f]/50 p-1 rounded-full flex backdrop-blur-sm">
                  <button 
                    onClick={() => setActiveTab('Weekly')}
                    className={`px-6 py-1.5 rounded-full text-xs font-bold transition-all ${activeTab === 'Weekly' ? 'bg-white text-[#0e3a64] shadow-sm' : 'text-white/70 hover:text-white'}`}
                  >
                      Weekly
                  </button>
                  <button 
                    onClick={() => setActiveTab('All Time')}
                    className={`px-6 py-1.5 rounded-full text-xs font-bold transition-all ${activeTab === 'All Time' ? 'bg-white text-[#0e3a64] shadow-sm' : 'text-white/70 hover:text-white'}`}
                  >
                      All Time
                  </button>
              </div>
          </div>

          {/* Podium */}
          <div className="flex justify-center items-end px-4 gap-4 pb-4">
              {/* Rank 2 */}
              <div className="flex flex-col items-center">
                  <div className="relative mb-2">
                      <div className="w-16 h-16 rounded-full border-2 border-slate-300 p-0.5 relative z-10 bg-white">
                          <img src={topThree[1].avatarUrl} alt={topThree[1].name} className="w-full h-full rounded-full object-cover" />
                      </div>
                      <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 bg-slate-200 text-slate-700 text-[10px] font-bold px-2 py-0.5 rounded-full border border-white shadow-sm flex items-center gap-1">
                          2
                      </div>
                  </div>
                  <h3 className="text-white font-bold text-xs mt-3 mb-0.5">{topThree[1].name}</h3>
                  <span className="text-blue-200 text-[10px] font-bold">{topThree[1].score}</span>
              </div>

              {/* Rank 1 */}
              <div className="flex flex-col items-center -mt-6">
                   <div className="relative mb-2">
                      <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 z-20">
                          <Crown size={24} className="text-yellow-400 fill-yellow-400 drop-shadow-sm animate-bounce" />
                      </div>
                      <div className="w-20 h-20 rounded-full border-4 border-yellow-400 p-0.5 relative z-10 bg-white shadow-lg shadow-blue-900/20">
                          <img src={topThree[0].avatarUrl} alt={topThree[0].name} className="w-full h-full rounded-full object-cover" />
                      </div>
                      <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-0.5 rounded-full border-2 border-white shadow-sm">
                          1
                      </div>
                  </div>
                  <h3 className="text-white font-bold text-sm mt-4 mb-0.5">{topThree[0].name}</h3>
                  <span className="text-yellow-300 text-xs font-bold">{topThree[0].score}</span>
              </div>

              {/* Rank 3 */}
              <div className="flex flex-col items-center">
                  <div className="relative mb-2">
                      <div className="w-16 h-16 rounded-full border-2 border-orange-300 p-0.5 relative z-10 bg-white">
                          <img src={topThree[2].avatarUrl} alt={topThree[2].name} className="w-full h-full rounded-full object-cover" />
                      </div>
                      <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 bg-orange-200 text-orange-800 text-[10px] font-bold px-2 py-0.5 rounded-full border border-white shadow-sm">
                          3
                      </div>
                  </div>
                  <h3 className="text-white font-bold text-xs mt-3 mb-0.5">{topThree[2].name}</h3>
                  <span className="text-blue-200 text-[10px] font-bold">{topThree[2].score}</span>
              </div>
          </div>
      </div>

      {/* List Section */}
      <div className="flex-1 -mt-4 pt-6 px-4 pb-24 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 px-2 py-2">
              {restList.map((user) => (
                  <div key={user.rank} className="flex items-center p-3 border-b border-gray-50 last:border-0 hover:bg-gray-50 rounded-xl transition-colors">
                      <span className="text-gray-400 font-bold text-xs w-8 text-center">{user.rank}</span>
                      <div className="w-10 h-10 rounded-full bg-gray-100 mx-3 flex items-center justify-center text-gray-400 font-bold text-xs">
                          {user.name.charAt(0)}
                      </div>
                      <div className="flex-1">
                          <h4 className="text-gray-900 font-bold text-sm">{user.name}</h4>
                      </div>
                      <div className="text-right">
                          <span className="text-[#0e3a64] font-bold text-sm">{user.score}</span>
                          <span className="text-[10px] text-gray-400 block">pts</span>
                      </div>
                  </div>
              ))}
          </div>
          
          {/* Link to Completed Quiz Context */}
          <div className="mt-6 mb-2">
               <button 
                  onClick={onViewReport}
                  className="w-full flex items-center justify-between bg-white p-4 rounded-xl shadow-sm border border-blue-100 group hover:border-blue-300 transition-all"
               >
                   <div className="flex items-center gap-3">
                       <div className="bg-blue-50 p-2 rounded-lg text-blue-600 group-hover:bg-blue-100 transition-colors">
                           <Award size={20} />
                       </div>
                       <div className="text-left">
                           <p className="text-xs text-gray-500 font-medium">Recently Completed</p>
                           <h4 className="text-gray-900 font-bold text-sm">Conflict Resolution Hindi</h4>
                       </div>
                   </div>
                   <div className="text-blue-600 font-bold text-xs">View Report &gt;</div>
               </button>
          </div>
      </div>

      {/* Current User Fixed Footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-4 shadow-[0_-4px_10px_rgba(0,0,0,0.05)] z-20">
          <div className="max-w-md mx-auto flex items-center">
              <span className="text-gray-900 font-bold text-sm w-8 text-center">{currentUser.rank}</span>
              <div className="w-10 h-10 rounded-full bg-[#0e3a64] mx-3 flex items-center justify-center text-white font-bold text-xs border-2 border-white shadow-sm">
                  You
              </div>
              <div className="flex-1">
                  <h4 className="text-gray-900 font-bold text-sm">You</h4>
              </div>
              <div className="text-right">
                  <span className="text-[#0e3a64] font-bold text-sm">{currentUser.score}</span>
                  <span className="text-[10px] text-gray-400 block">pts</span>
              </div>
          </div>
      </div>
    </div>
  );
};

export default LeaderboardPage;