import React from 'react';
import { ChevronLeft, Book, Paperclip, FileText } from 'lucide-react';
import { SyllabusItem } from './SyllabusPage';

interface SyllabusDetailsPageProps {
  item: SyllabusItem;
  onBack: () => void;
}

const SyllabusDetailsPage: React.FC<SyllabusDetailsPageProps> = ({ item, onBack }) => {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="bg-[#0e3a64] text-white px-4 py-4 flex items-center shadow-md sticky top-0 z-50">
        <button onClick={onBack} className="mr-4 hover:bg-white/20 p-1 rounded-full transition-colors">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-lg font-bold">Syllabus Details</h1>
      </div>

      <div className="flex-1 overflow-y-auto p-5">
        
        {/* Header Section: Icon, Subject, Date */}
        <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#d8b4fe] to-[#a855f7] rounded-full flex items-center justify-center text-white shadow-sm">
                    <Book size={20} />
                </div>
                <span className="font-bold text-black text-lg">{item.subject}</span>
            </div>
            <span className="text-xs font-bold text-gray-800">{item.date}</span>
        </div>

        {/* Content Title */}
        <div className="mb-8">
            <h2 className="text-black text-base font-medium leading-relaxed tracking-wide">
                {item.content || item.title}
            </h2>
             <div className="h-px bg-gray-100 w-full mt-6"></div>
        </div>

        {/* Attachments Section */}
        {item.attachments && item.attachments.length > 0 && (
            <div>
                <div className="flex items-center gap-2 mb-4">
                    <span className="rotate-45 block text-gray-500">
                         <Paperclip size={18} />
                    </span>
                    <h4 className="font-bold text-gray-800 text-sm">Attachments</h4>
                </div>
                
                <div className="flex flex-wrap gap-4">
                    {item.attachments.map((file, idx) => (
                        <div key={idx} className="w-32 border border-gray-300 rounded-md overflow-hidden flex flex-col shadow-sm bg-white">
                            {/* File Preview Area */}
                            <div className="h-24 bg-gray-50 flex items-center justify-center relative">
                                {/* Simulated PDF Icon */}
                                <div className="relative">
                                     <FileText size={42} className="text-red-500 opacity-20" />
                                     <div className="absolute inset-0 flex items-center justify-center">
                                         {/* Simple path for a PDF-like squiggle */}
                                         <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                            <path d="M14 2v6h6" />
                                            <path d="M10 13a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
                                            <path d="M10 13v4" />
                                         </svg>
                                     </div>
                                </div>
                                
                                {/* PDF Badge */}
                                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 mt-4">
                                     <span className="bg-[#ef4444] text-white text-[10px] font-bold px-1.5 py-0.5 rounded shadow-sm">
                                        PDF
                                     </span>
                                </div>
                            </div>
                            
                            {/* Filename Footer */}
                            <div className="bg-[#9ca3af] p-2">
                                <p className="text-white text-[10px] truncate text-center font-medium uppercase leading-tight">
                                    {file.name}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        )}

      </div>
    </div>
  );
};

export default SyllabusDetailsPage;