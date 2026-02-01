import React from 'react';
import { ChevronLeft, Search, SlidersHorizontal, Award } from 'lucide-react';

export interface Achievement {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  position: string;
  level: string;
  fullTitle: string; // Used for certificate header
  description: string; // Used for certificate body
}

// Mock Data matching the screenshot
export const MOCK_ACHIEVEMENTS: Achievement[] = [
  {
    id: '1',
    title: 'INTRA SCHOOL ACTIVITY - Basant Pa...',
    fullTitle: 'Basant Panchami Celebration',
    subtitle: 'Basant Panchami Celebratio...',
    date: '01 Feb 2025',
    position: 'V.Good',
    level: 'INTRA SCHOOL...',
    description: 'has secured V.Good position on his/her performance in the INTRA SCHOOL ACTIVITY - Basant Panchami Celebration, held on 01 Feb, 2025'
  },
  {
    id: '2',
    title: 'INTRA SCHOOL ACTIVITY - Republic D...',
    fullTitle: 'Republic Day Craft Activity',
    subtitle: 'Republic Day Craft Activity...',
    date: '20 Jan 2025',
    position: 'Excellent',
    level: 'INTRA SCHOOL...',
    description: 'has secured Excellent position on his/her performance in the INTRA SCHOOL ACTIVITY - Republic Day Craft Activity, held on 20 Jan, 2025'
  },
  {
    id: '3',
    title: 'INTRA SCHOOL ACTIVITY - Lohri Craft...',
    fullTitle: 'Lohri Craft Activity',
    subtitle: 'Lohri Craft Activity - Lohri bonfir...',
    date: '13 Jan 2025',
    position: 'V.Good',
    level: 'INTRA SCHOOL...',
    description: 'has secured V.Good position on his/her performance in the INTRA SCHOOL ACTIVITY - Lohri Craft Activity, held on 13 Jan, 2025'
  },
  {
    id: '4',
    title: 'INTRA SCHOOL ACTIVITY - Christmas ...',
    fullTitle: 'Christmas Craft Activity- (Santa mask,Christmas Tree and Candy cane making activity)',
    subtitle: 'Christmas Craft Activity- (Sant...',
    date: '23 Dec 2024',
    position: 'V.Good',
    level: 'INTRA SCHOOL...',
    description: 'has secured V.Good position on his/her performance in the INTRA SCHOOL ACTIVITY - Christmas Craft Activity- (Santa mask,Christmas Tree and Candy cane making activity), held on 23 December, 2024'
  },
  {
    id: '5',
    title: 'INTRA SCHOOL ACTIVITY - G.k.Quiz',
    fullTitle: 'G.k.Quiz',
    subtitle: 'G.k.Quiz',
    date: '14 Nov 2024',
    position: 'Good',
    level: 'INTRA SCHOOL...',
    description: 'has secured Good position on his/her performance in the INTRA SCHOOL ACTIVITY - G.k.Quiz, held on 14 Nov, 2024'
  }
];

interface AchievementsPageProps {
  onBack: () => void;
  onSelect: (achievement: Achievement) => void;
}

const AchievementsPage: React.FC<AchievementsPageProps> = ({ onBack, onSelect }) => {
  return (
    <div className="min-h-screen bg-[#f0f9ff] flex flex-col">
      {/* Header */}
      <div className="bg-[#0e3a64] text-white px-4 py-4 flex items-center justify-between shadow-md sticky top-0 z-50">
        <div className="flex items-center">
            <button onClick={onBack} className="mr-4 hover:bg-white/20 p-1 rounded-full transition-colors">
            <ChevronLeft size={24} />
            </button>
            <h1 className="text-lg font-bold">Achievements</h1>
        </div>
        <div className="flex items-center space-x-4">
            <button className="hover:bg-white/20 p-1.5 rounded-full transition-colors">
                <Search size={22} />
            </button>
            <button className="hover:bg-white/20 p-1.5 rounded-full transition-colors">
                <SlidersHorizontal size={22} />
            </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {MOCK_ACHIEVEMENTS.map((item) => (
            <div 
                key={item.id} 
                onClick={() => onSelect(item)}
                className="bg-white rounded-lg p-4 shadow-sm border border-gray-100 flex flex-col cursor-pointer active:scale-[0.99] transition-transform"
            >
                <div className="flex items-start mb-3">
                    <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-[#0FA1FD] mr-3 shrink-0">
                        <Award size={20} />
                    </div>
                    <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-gray-900 text-sm truncate">{item.title}</h3>
                        <div className="flex items-center text-xs text-gray-500 mt-1">
                            <span className="truncate max-w-[180px]">{item.subtitle}</span>
                            <span className="mx-1">•</span>
                            <span>{item.date}</span>
                        </div>
                    </div>
                </div>

                <div className="flex justify-between items-center border-t border-gray-50 pt-3">
                    <div>
                        <span className="block text-xs font-semibold text-gray-800">Position</span>
                        <span className="text-sm text-gray-600">{item.position}</span>
                    </div>
                    <div className="text-right">
                        <span className="block text-xs font-semibold text-gray-800">Level</span>
                        <span className="text-sm text-gray-600">{item.level}</span>
                    </div>
                </div>
            </div>
        ))}
      </div>
    </div>
  );
};

export default AchievementsPage;