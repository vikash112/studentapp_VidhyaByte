import React from 'react';
import { ChevronLeft, Book, Clock, UploadCloud, FileText, Image as ImageIcon, Link as LinkIcon } from 'lucide-react';
import { HomeworkItem } from './HomeworkPage';

interface HomeworkDetailsPageProps {
  item: HomeworkItem;
  onBack: () => void;
}

const HomeworkDetailsPage: React.FC<HomeworkDetailsPageProps> = ({ item, onBack }) => {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="bg-[#0e3a64] text-white px-4 py-4 flex items-center shadow-md sticky top-0 z-50">
        <button onClick={onBack} className="mr-4 hover:bg-white/20 p-1 rounded-full transition-colors">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-lg font-bold">Homework Details</h1>
      </div>

      <div className="flex-1 overflow-y-auto p-4 pb-24">
        
        {/* Info Card Header */}
        <div className="flex items-start justify-between mb-4">
            <div className="flex items-start space-x-3">
                <div className="bg-[#eff6ff] p-2 rounded-lg text-[#7c3aed]">
                     <Book size={20} />
                </div>
                <div>
                    <h2 className="text-sm font-bold text-black">{item.subject}</h2>
                    <p className="text-[10px] text-gray-500 font-bold uppercase mt-0.5">
                        {item.category} <span className="text-gray-400 mx-1">•</span> {item.date}
                    </p>
                </div>
            </div>
            {item.status && (
                <span className={`text-[10px] font-bold px-3 py-1 rounded-full text-white uppercase tracking-wide ${
                    item.status === 'PENDING' ? 'bg-[#ff6b6b]' : 'bg-green-500'
                }`}>
                    {item.status}
                </span>
            )}
        </div>

        <div className="h-px bg-gray-100 w-full mb-4"></div>

        {/* Content Section */}
        <div className="mb-6">
             <h3 className="font-bold text-gray-900 text-base mb-3">{item.title !== '--' ? item.title : 'Homework'}</h3>
             
             {/* Simple renderer for rich-text like content */}
             <div className="text-sm text-gray-800 leading-relaxed space-y-2 whitespace-pre-wrap">
                {item.content.split('\n').map((line, idx) => (
                    <p key={idx} className={line.startsWith('*') ? 'font-semibold' : ''}>
                        {item.hasLink && line.startsWith('http') ? (
                             <a href={line} target="_blank" rel="noreferrer" className="text-blue-600 underline flex items-center gap-1">
                                <LinkIcon size={14}/> {line}
                             </a>
                        ) : line}
                    </p>
                ))}
             </div>
        </div>

        {/* Attachments Section */}
        {item.attachments && item.attachments.length > 0 && (
            <div className="mb-6">
                <div className="flex items-center gap-2 mb-3">
                    <span className="rotate-45 block text-gray-400">📎</span>
                    <h4 className="font-bold text-gray-800 text-sm">Attachments</h4>
                </div>
                <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
                    {item.attachments.map((file, idx) => (
                        <div key={idx} className="min-w-[140px] border border-gray-200 rounded-lg overflow-hidden flex flex-col">
                            {file.type === 'img' ? (
                                <div className="h-20 bg-gray-100 flex items-center justify-center">
                                    {/* Placeholder for actual image */}
                                    <div className="grid grid-cols-3 gap-1 p-2 opacity-50">
                                        {[1,2,3,4,5,6].map(i => <div key={i} className="w-6 h-6 rounded-full border border-gray-400 text-[8px] flex items-center justify-center">Clk</div>)}
                                    </div>
                                </div>
                            ) : (
                                <div className="h-20 bg-gray-50 flex items-center justify-center">
                                     <div className="relative">
                                        <FileText size={40} className="text-red-400 opacity-20" />
                                        <span className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-xs font-bold text-red-500 bg-white px-1">PDF</span>
                                     </div>
                                </div>
                            )}
                            <div className="bg-[#9ca3af] text-white text-[10px] p-1.5 truncate text-center font-medium">
                                {file.name}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        )}

        {/* Teacher & Due Date */}
        <div className="flex items-center justify-between border-t border-b border-gray-100 py-3 mb-6">
            <div className="flex items-center space-x-2">
                <img 
                    src={`https://ui-avatars.com/api/?name=${item.teacher || 'Teacher'}&background=random`} 
                    alt="Teacher" 
                    className="w-8 h-8 rounded-full object-cover border border-gray-200" 
                />
                <span className="text-xs font-bold text-gray-900 uppercase">{item.teacher || 'Class Teacher'}</span>
            </div>
            <div className="text-right">
                <div className="flex items-center justify-end text-red-400 text-[10px] font-bold mb-0.5">
                    <Clock size={12} className="mr-1" />
                    Due Date
                </div>
                <span className="text-xs text-gray-600 font-medium">{item.dueDate || 'No Due Date'}</span>
            </div>
        </div>

        {/* Answer Section */}
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <span className="font-bold text-sm text-gray-900">Answer</span>
                {/* Tabs for Paste / Auto-fill */}
                <div className="flex bg-white rounded-full border border-gray-200 p-0.5 shadow-sm">
                    <button className="px-4 py-1.5 rounded-full text-xs font-bold text-gray-800 bg-white shadow-sm border border-gray-100">
                        Paste
                    </button>
                    <button className="px-4 py-1.5 rounded-full text-xs font-medium text-gray-500 hover:text-gray-700">
                        Auto-fill
                    </button>
                </div>
            </div>

            <textarea 
                className="w-full h-40 p-3 border border-gray-200 rounded-lg text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#0FA1FD] focus:ring-1 focus:ring-[#0FA1FD] resize-none"
                placeholder="Enter your answer"
            ></textarea>

            {/* Upload Box */}
            <div className="border-2 border-dashed border-blue-100 rounded-lg py-8 flex flex-col items-center justify-center bg-[#f0f9ff] cursor-pointer hover:bg-blue-50 transition-colors">
                <UploadCloud size={24} className="text-[#0FA1FD] mb-2" />
                <span className="text-sm font-bold text-gray-700">Upload your files</span>
            </div>
        </div>

      </div>

      {/* Submit Button */}
      <div className="p-4 bg-white border-t border-gray-100 sticky bottom-0">
          <button className="w-full bg-[#1e5faf] text-white py-3.5 rounded-lg font-bold text-base shadow-md hover:bg-[#164e96] active:bg-[#0e3a64] transition-colors">
              Submit
          </button>
      </div>

    </div>
  );
};

export default HomeworkDetailsPage;