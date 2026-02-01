import React from 'react';
import { MessageSquareText, Download, FileText } from 'lucide-react';
import { Notice } from '../types';

interface NoticeCardProps {
  notice: Notice;
}

const NoticeCard: React.FC<NoticeCardProps> = ({ notice }) => {
  return (
    <div className="bg-white p-4 mb-3 border-b border-blue-50 last:border-0 shadow-sm">
      {/* Header: Icon, Category, Time */}
      <div className="flex items-start mb-2">
        <div className="mr-3 mt-1 relative">
            {/* Custom Icon resembling the screenshot */}
            <div className="w-8 h-8 rounded-lg bg-[#f0f9ff] text-[#0FA1FD] flex items-center justify-center">
                <MessageSquareText size={20} />
            </div>
            {notice.isNew && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#0FA1FD] rounded-full border border-white"></span>
            )}
        </div>
        <div className="flex-1">
            <div className="flex justify-between items-start">
                <div>
                    <span className="text-[#0FA1FD] font-bold text-sm block">{notice.category}</span>
                    <span className="text-slate-500 text-xs font-medium">
                        {notice.date} {notice.timestamp ? `• ${notice.timestamp}` : ''}
                    </span>
                </div>
            </div>
        </div>
      </div>

      {/* Title & Body */}
      <div className="mb-3 pl-11">
        <h3 className="font-bold text-black text-[15px] mb-1 leading-snug uppercase">
            {notice.title}
        </h3>
        <p className="text-slate-600 text-[13px] leading-relaxed line-clamp-2">
            {notice.preview}
            <button className="text-[#0FA1FD] ml-1 font-medium hover:underline">Read more</button>
        </p>
      </div>

      {/* Attachment */}
      {notice.attachment && (
        <div className="ml-11 mt-3 bg-[#f0f9ff] rounded-lg p-3 flex items-center justify-between border border-blue-100 group cursor-pointer hover:bg-blue-50 transition-colors">
            <div className="flex items-center overflow-hidden mr-2">
                <div className="bg-[#0FA1FD] text-white p-1 rounded mr-2 flex-shrink-0">
                    <FileText size={14} className="fill-current" />
                </div>
                <span className="text-sm text-gray-900 truncate font-medium group-hover:text-[#0FA1FD]">
                    {notice.attachment.name}
                </span>
            </div>
            <button className="text-[#0FA1FD] p-1 hover:bg-blue-100 rounded-full">
                <Download size={18} />
            </button>
        </div>
      )}
    </div>
  );
};

export default NoticeCard;