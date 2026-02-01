import React from 'react';
import { ChevronLeft, RefreshCw, Code } from 'lucide-react';

export interface NotificationItem {
  id: string;
  title: string;
  category: string;
  date: string;
  fullDate?: string;
  refNo?: string;
  content?: string;
  attachment?: { name: string; type: 'pdf' | 'img' };
  isNew?: boolean;
}

interface NotificationsPageProps {
  onBack: () => void;
  onSelect: (item: NotificationItem) => void;
  onOpenXML: () => void;
}

export const MOCK_NOTIFICATIONS: NotificationItem[] = [
  {
    id: '1',
    title: 'ONLINE CLASSES - NURSERY TO VIII (2025-26)',
    category: 'Student Circular',
    date: '10 Jan',
    fullDate: '10 Jan 2026',
    refNo: 'CIR.NO.:LFPS/2767/2025',
    content: `Dear Parents,

Please note that there will be online study sessions for the students of classes Nursery to VIII on 12th and 13th January, 2026 due to cold wave.

Kindly ensure that your ward joins all the Online study sessions as per e-connect via school app.`,
    attachment: { name: 'ONLINE_CLASSES__NU...', type: 'pdf' },
    isNew: true
  },
  {
    id: '2',
    title: 'ONLINE CLASSES - NURSERY TO VIII (2025-26)',
    category: 'Student Circular',
    date: '10 Jan',
    fullDate: '10 Jan 2026',
    refNo: 'CIR.NO.:LFPS/2767/2025',
    content: 'Duplicate notification content for demo purposes.',
    isNew: true
  },
  {
    id: '3',
    title: 'ONLINE CLASSES - NURSERY TO VIII (2025-26)',
    category: 'Student Circular',
    date: '10 Jan',
    fullDate: '10 Jan 2026',
    refNo: 'CIR.NO.:LFPS/2767/2025',
    content: 'Duplicate notification content for demo purposes.',
    isNew: true
  },
  {
    id: '4',
    title: 'CHANGED ARRIVAL TIMINGS - 2025-26',
    category: 'Student Circular',
    date: '09 Jan',
    fullDate: '09 Jan 2026',
    refNo: 'CIR.NO.:LFPS/2765/2025',
    content: 'Dear Parents, due to dense fog, the arrival timings have been changed to 9:00 AM.',
    isNew: true
  }
];

const NotificationsPage: React.FC<NotificationsPageProps> = ({ onBack, onSelect, onOpenXML }) => {
  return (
    <div className="min-h-screen bg-[#f8fbff] flex flex-col relative">
      {/* Header */}
      <div className="bg-[#0e3a64] text-white px-4 py-4 flex items-center justify-between shadow-md sticky top-0 z-50">
        <div className="flex items-center">
            <button onClick={onBack} className="mr-4 hover:bg-white/20 p-1 rounded-full transition-colors">
            <ChevronLeft size={24} />
            </button>
            <h1 className="text-lg font-bold">Notifications</h1>
        </div>
        <button 
            onClick={onOpenXML}
            className="text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-1.5 rounded-full transition-all"
        >
            <Code size={20} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 pb-20">
        <h2 className="text-gray-900 font-bold text-base mb-4">New Notifications ({MOCK_NOTIFICATIONS.length})</h2>
        
        <div className="space-y-3">
            {MOCK_NOTIFICATIONS.map((item) => (
                <div 
                    key={item.id} 
                    onClick={() => onSelect(item)}
                    className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 flex gap-4 cursor-pointer hover:bg-gray-50 transition-colors"
                >
                    {/* Icon */}
                    <div className="shrink-0 pt-1">
                        <div className="w-10 h-10 bg-cyan-50 rounded-full flex items-center justify-center text-[#06b6d4]">
                            <RefreshCw size={20} />
                        </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                        <h3 className="text-gray-900 font-bold text-sm leading-snug mb-1">
                            {item.title}
                        </h3>
                        <div className="flex justify-between items-end">
                            <span className="text-gray-500 text-xs font-medium">{item.category}</span>
                            <span className="text-gray-400 text-xs">{item.date}</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default NotificationsPage;