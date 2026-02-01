import React from 'react';
import { ChevronLeft, Share2, Award } from 'lucide-react';
import { Achievement } from './AchievementsPage';

interface CertificatePageProps {
  onBack: () => void;
  achievement: Achievement;
  userName: string;
}

const CertificatePage: React.FC<CertificatePageProps> = ({ onBack, achievement, userName }) => {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="bg-[#0e3a64] text-white px-4 py-4 flex items-center justify-between shadow-none sticky top-0 z-50">
        <div className="flex items-center">
            <button onClick={onBack} className="mr-4 hover:bg-white/20 p-1 rounded-full transition-colors">
            <ChevronLeft size={24} />
            </button>
            <h1 className="text-lg font-bold">Achievements</h1>
        </div>
        <button className="hover:bg-white/20 p-1.5 rounded-full transition-colors">
            <Share2 size={22} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto bg-white relative">
        
        {/* Blue Curved Background */}
        <div className="absolute top-0 left-0 right-0 h-48 bg-gradient-to-b from-[#0e3a64] to-[#0FA1FD] rounded-b-[40%] z-0"></div>

        {/* Certificate Card */}
        <div className="relative z-10 pt-10 px-6 pb-10 flex flex-col items-center">
            
            {/* Badge Icon */}
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-lg mb-4 border-4 border-white">
                <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center text-[#0FA1FD]">
                    <Award size={40} />
                </div>
            </div>

            {/* Title */}
            <h1 className="text-3xl font-serif text-white font-bold tracking-wide mb-6 drop-shadow-sm text-center">
                CERTIFICATE
            </h1>

            {/* Content Body */}
            <div className="bg-transparent w-full flex flex-col items-center text-center">
                <h2 className="text-white font-medium text-sm px-4 mb-16 leading-relaxed opacity-90">
                    {achievement.fullTitle}
                </h2>

                {/* Ribbon / Divider */}
                <div className="relative mb-8 w-64">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-300"></div>
                    </div>
                    <div className="relative flex justify-center">
                        <span className="bg-[#0e3a64] text-white px-4 py-1 text-[10px] font-bold uppercase tracking-widest rounded shadow-sm">
                            This is to certify that
                        </span>
                    </div>
                </div>

                {/* Student Name */}
                <h2 className="text-2xl font-serif text-[#1e293b] font-bold border-b border-gray-300 pb-2 mb-6 w-full max-w-xs uppercase tracking-wide">
                    {userName}
                </h2>

                {/* Description Body */}
                <p className="text-gray-600 text-sm leading-7 max-w-sm px-2">
                    {achievement.description}
                </p>

            </div>

            {/* Decorative Footer Elements (Optional visual touch) */}
            <div className="mt-12 flex items-center justify-center opacity-20">
                 <Award size={100} className="text-gray-300 absolute bottom-0" />
            </div>

        </div>
      </div>
    </div>
  );
};

export default CertificatePage;