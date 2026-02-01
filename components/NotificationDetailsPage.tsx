import React from 'react';
import { ChevronLeft, Paperclip, FileText } from 'lucide-react';
import { NotificationItem } from './NotificationsPage';

interface NotificationDetailsPageProps {
  item: NotificationItem;
  onBack: () => void;
}

const NotificationDetailsPage: React.FC<NotificationDetailsPageProps> = ({ item, onBack }) => {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="bg-[#0e3a64] text-white px-4 py-4 flex items-center shadow-md sticky top-0 z-50">
        <button onClick={onBack} className="mr-4 hover:bg-white/20 p-1 rounded-full transition-colors">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-lg font-bold">Circulars Details</h1>
      </div>

      <div className="flex-1 overflow-y-auto p-5 pb-24">
        
        {/* Title Section */}
        <div className="mb-4">
            <h2 className="text-black font-bold text-lg leading-tight mb-2 uppercase">
                {item.title}
            </h2>
            <div className="flex items-center text-xs text-gray-600 font-medium space-x-2">
                <span>{item.fullDate}</span>
                <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                <span>{item.refNo}</span>
            </div>
        </div>

        <div className="h-px bg-gray-200 w-full mb-6"></div>

        {/* Content Body */}
        <div className="text-black text-sm leading-relaxed space-y-4 font-medium">
            {item.content?.split('\n\n').map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
            ))}
        </div>

        {/* Attachments Section */}
        {item.attachment && (
            <div className="mt-8">
                <div className="flex items-center gap-2 mb-3 text-gray-600">
                    <Paperclip size={16} className="rotate-45" />
                    <span className="text-sm font-medium">Attachments</span>
                </div>
                
                <div className="inline-block border border-gray-200 rounded-lg overflow-hidden bg-gray-50 max-w-[120px]">
                    <div className="h-20 flex items-center justify-center bg-white border-b border-gray-200 relative">
                        <div className="relative">
                            <FileText size={36} className="text-red-500 opacity-20" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-[8px] font-bold text-red-500 bg-white px-1 shadow-sm border border-red-100">PDF</span>
                            </div>
                        </div>
                    </div>
                    <div className="px-2 py-1.5 bg-gray-400">
                        <p className="text-white text-[10px] truncate text-center font-medium">
                            {item.attachment.name}
                        </p>
                    </div>
                </div>
            </div>
        )}

      </div>
    </div>
  );
};

export default NotificationDetailsPage;