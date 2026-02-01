import React, { useState } from 'react';
import { ChevronLeft, Search, SquarePen, Check, FolderOpen, HelpCircle, Code } from 'lucide-react';

interface MailBoxPageProps {
  onBack: () => void;
  onCompose: () => void;
  onOpenXML: () => void;
}

type TabType = 'INBOX' | 'OUTBOX';

interface MailItem {
  id: string;
  sender: string;
  role?: string; // e.g. 'Information', 'SMS', 'Notice'
  subject: string; // The specific type/subject line
  preview: string;
  date: string;
  avatarInitials?: string;
  isSchool?: boolean; // To show school logo
}

const MOCK_INBOX: MailItem[] = [
  {
    id: '1',
    sender: 'LFPSSS',
    role: 'Information',
    subject: 'Information',
    preview: 'Please note that tomorrow will be...',
    date: '28 Dec 2025',
    isSchool: true
  },
  {
    id: '2',
    sender: 'LFPSSS',
    role: 'Information',
    subject: 'Information',
    preview: 'Please note that tomorrow will be...',
    date: '28 Dec 2025',
    isSchool: true
  },
  {
    id: '3',
    sender: 'LFPSSS',
    role: 'SMS',
    subject: 'SMS',
    preview: 'Dear Student Please use the follo...',
    date: '16 Dec 2025',
    isSchool: true
  },
  {
    id: '4',
    sender: 'DEEPANSHI PRAJAPATI',
    role: 'Notice',
    subject: 'Notice',
    preview: 'Dear Parents, Please note that as...',
    date: '15 Dec 2025',
    avatarInitials: 'DP'
  },
  {
    id: '5',
    sender: 'LFPSSS',
    role: 'REPORT- SPECIAL MORNING AS...',
    subject: 'REPORT- SPECIAL MORNING AS...',
    preview: 'KINDLY FIND THE ATTACHMENT ...',
    date: '12 Dec 2025',
    isSchool: true
  },
  {
    id: '6',
    sender: 'LFPSSS',
    role: 'REPORT- SPECIAL MORNING AS...',
    subject: 'REPORT- SPECIAL MORNING AS...',
    preview: 'KINDLY FIND THE ATTACHMENT ...',
    date: '12 Dec 2025',
    isSchool: true
  },
  {
    id: '7',
    sender: 'LFPSSS',
    role: 'TILL DATE PENDING FEE SMS',
    subject: 'TILL DATE PENDING FEE SMS',
    preview: 'Dear Parents, Your wards fee am...',
    date: '12 Dec 2025',
    isSchool: true
  }
];

const MailBoxPage: React.FC<MailBoxPageProps> = ({ onBack, onCompose, onOpenXML }) => {
  const [activeTab, setActiveTab] = useState<TabType>('INBOX');

  return (
    <div className="min-h-screen bg-[#f8fbff] flex flex-col relative">
      {/* Header */}
      <div className="bg-[#0e3a64] text-white px-4 py-4 flex items-center justify-between shadow-md sticky top-0 z-40">
        <div className="flex items-center">
            <button onClick={onBack} className="mr-4 hover:bg-white/20 p-1 rounded-full transition-colors">
            <ChevronLeft size={24} />
            </button>
            <h1 className="text-lg font-bold">Mail Box</h1>
        </div>
        <div className="flex items-center space-x-2">
            <button 
                onClick={onOpenXML}
                className="hover:bg-white/20 p-1.5 rounded-full transition-colors text-white/80 hover:text-white"
            >
                <Code size={20} />
            </button>
            <button className="hover:bg-white/20 p-1.5 rounded-full transition-colors">
                <Search size={22} />
            </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white flex border-b border-gray-200">
        <button 
            onClick={() => setActiveTab('INBOX')}
            className={`flex-1 py-3.5 text-sm font-bold text-center border-b-2 transition-colors ${
                activeTab === 'INBOX' ? 'border-[#0e3a64] text-[#0e3a64]' : 'border-transparent text-gray-500'
            }`}
        >
            Inbox
        </button>
        <button 
            onClick={() => setActiveTab('OUTBOX')}
            className={`flex-1 py-3.5 text-sm font-bold text-center border-b-2 transition-colors ${
                activeTab === 'OUTBOX' ? 'border-[#0e3a64] text-[#0e3a64]' : 'border-transparent text-gray-500'
            }`}
        >
            Outbox
        </button>
      </div>

      <div className="flex-1 overflow-y-auto pb-24">
        {activeTab === 'INBOX' ? (
            <div className="divide-y divide-gray-100 bg-white">
                {MOCK_INBOX.map((mail) => (
                    <div key={mail.id} className="p-4 flex gap-4 hover:bg-gray-50 transition-colors cursor-pointer">
                        {/* Avatar */}
                        <div className="relative shrink-0">
                            <div className="w-12 h-12 rounded-full overflow-hidden border border-gray-200 flex items-center justify-center bg-white shadow-sm">
                                {mail.isSchool ? (
                                    <div className="w-full h-full bg-[#0e3a64] flex items-center justify-center text-white text-[10px] font-bold text-center leading-none p-1">
                                        LOGO
                                    </div>
                                ) : (
                                    <img 
                                      src={`https://ui-avatars.com/api/?name=${mail.sender}&background=random`} 
                                      alt={mail.sender}
                                      className="w-full h-full object-cover"
                                    />
                                )}
                            </div>
                            {/* Blue check badge */}
                            <div className="absolute -bottom-1 -right-1 bg-[#0FA1FD] rounded-full p-0.5 border-2 border-white text-white">
                                <Check size={10} strokeWidth={4} />
                            </div>
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-start mb-0.5">
                                <h3 className="font-bold text-gray-900 text-sm truncate pr-2">{mail.sender}</h3>
                                <span className="text-[10px] text-gray-400 font-medium shrink-0">{mail.date}</span>
                            </div>
                            <h4 className="text-xs font-semibold text-gray-700 mb-1 truncate">{mail.subject}</h4>
                            <p className="text-xs text-gray-500 truncate">{mail.preview}</p>
                        </div>
                    </div>
                ))}
            </div>
        ) : (
            <div className="h-full flex flex-col items-center justify-center p-6">
                <div className="bg-white rounded-2xl shadow-sm p-8 flex flex-col items-center justify-center w-full max-w-sm aspect-square text-center">
                    <div className="relative mb-6">
                            <div className="w-28 h-28 bg-[#f8f9fa] rounded-full flex items-center justify-center relative">
                            <FolderOpen size={64} className="text-[#0FA1FD] fill-[#0FA1FD]/10 relative z-10" strokeWidth={1.5} />
                            <div className="absolute -right-2 -bottom-2 bg-white rounded-full p-2 shadow-sm border border-gray-100 z-20">
                                    <HelpCircle size={28} className="text-[#0e3a64]" />
                            </div>
                            </div>
                    </div>
                    <h3 className="text-gray-900 font-bold text-lg mb-2 uppercase tracking-wide">Data Not Found!</h3>
                    <p className="text-gray-500 text-sm">Kindly check again for latest updates</p>
                </div>
            </div>
        )}
      </div>

      {/* Floating Compose Button */}
      <div className="absolute bottom-6 right-6">
        <button 
            onClick={onCompose}
            className="bg-white border border-[#0e3a64] text-[#0e3a64] px-6 py-3 rounded-full shadow-lg flex items-center gap-2 font-bold text-sm hover:bg-blue-50 transition-colors"
        >
            <SquarePen size={18} />
            Compose
        </button>
      </div>
    </div>
  );
};

export default MailBoxPage;