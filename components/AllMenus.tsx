import React from 'react';
import {
  Mail, CalendarCheck, Shield, Award, BookOpen, MessageSquare,
  ClipboardList, Book, CalendarClock, FileText, Calendar,
  RefreshCw, Image as ImageIcon, Newspaper, MessageCircle, Video, Laptop,
  Brain, User, FileCheck, ThumbsUp, Coins, Pill, Library,
  Bus, PenTool
} from 'lucide-react';

// Define the type for menu item
interface MenuItem {
  name: string;
  icon: React.ElementType;
}

interface MenuSection {
  title: string;
  items: MenuItem[];
}

const MENU_DATA: MenuSection[] = [
  {
    title: "RECENTLY USED",
    items: [
      { name: "Mail Box", icon: Mail },
      { name: "Attendance", icon: CalendarCheck },
      { name: "School Visit", icon: Shield },
      { name: "Achievements", icon: Award },
    ]
  },
  {
    title: "ACADEMICS",
    items: [
      { name: "Achievements", icon: Award },
      { name: "Attendance", icon: CalendarCheck },
      { name: "Homework", icon: BookOpen },
      { name: "Remarks", icon: MessageSquare },
      { name: "Results", icon: ClipboardList },
      { name: "Syllabus", icon: Book },
      { name: "Time Table", icon: CalendarClock },
    ]
  },
  {
    title: "COMMUNICATION",
    items: [
      { name: "Apply Leaves", icon: PenTool },
      { name: "Calendar", icon: Calendar },
      { name: "Circulars", icon: RefreshCw },
      { name: "Image Gallery", icon: ImageIcon },
      { name: "Mail Box", icon: Mail },
      { name: "School News", icon: Newspaper },
      { name: "SMS History", icon: MessageCircle },
    ]
  },
  {
    title: "DIGITAL LEARNING",
    items: [
      { name: "E-Connect", icon: Video },
      { name: "E-Learning", icon: Laptop },
      { name: "Quiz", icon: Brain },
    ]
  },
  {
    title: "PARENT CORNER",
    items: [
      { name: "Attender", icon: User },
      { name: "Consent Form", icon: FileCheck },
      { name: "Feedback", icon: ThumbsUp },
      { name: "Fees", icon: Coins },
      { name: "Infirmary", icon: Pill },
    ]
  },
  {
    title: "OTHERS",
    items: [
      { name: "Library", icon: Library },
      { name: "School Visit", icon: Shield },
      { name: "Transport", icon: Bus },
    ]
  }
];

interface AllMenusProps {
  onNavigate: (page: string) => void;
}

const AllMenus: React.FC<AllMenusProps> = ({ onNavigate }) => {
  return (
    <div className="pb-10 bg-white min-h-[80vh]">
      {/* Alert Section */}
      <div className="px-4 py-5 bg-white">
        <h2 className="text-[15px] font-semibold text-[#0FA1FD] mb-3">You have 1 new alert</h2>
        <div className="bg-[#f0f9ff] rounded-2xl p-5 border border-blue-100 flex justify-between items-center shadow-sm relative overflow-hidden">
          {/* Decorative background circle */}
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-[#0FA1FD] rounded-full opacity-10"></div>
          
          <div className="relative z-10">
            <div className="inline-block bg-white px-2 py-0.5 rounded text-[10px] font-bold text-[#0FA1FD] mb-1.5 shadow-sm border border-blue-100">
              Fees
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-black">₹ 4220</span>
              <span className="text-xs text-slate-600 font-medium mt-0.5">Due Fees</span>
            </div>
          </div>
          <button 
            onClick={() => onNavigate('FEES')}
            className="relative z-10 bg-[#0FA1FD] text-white px-8 py-2 rounded-lg text-sm font-semibold shadow-md active:bg-[#0c8ce0] transition-colors"
          >
            Pay
          </button>
        </div>
      </div>

      {/* Divider */}
      <div className="h-2 bg-[#f0f9ff]"></div>

      {/* Menus Grid */}
      <div className="bg-white pt-4">
        {MENU_DATA.map((section, idx) => (
            <div key={idx} className="mb-8 last:mb-0">
                <h3 className="px-4 mb-4 text-xs font-bold text-[#0FA1FD] opacity-90 uppercase tracking-wider">
                    {section.title}
                </h3>
                <div className="grid grid-cols-4 gap-y-6 gap-x-2 px-2">
                    {section.items.map((item, itemIdx) => (
                        <div 
                          key={itemIdx} 
                          onClick={() => {
                            if (item.name === 'Fees') onNavigate('FEES');
                            if (item.name === 'Apply Leaves') onNavigate('LEAVES');
                            if (item.name === 'Achievements') onNavigate('ACHIEVEMENTS');
                            if (item.name === 'Homework') onNavigate('HOMEWORK');
                            if (item.name === 'Syllabus') onNavigate('SYLLABUS');
                            if (item.name === 'Remarks') onNavigate('REMARKS');
                            if (item.name === 'Time Table') onNavigate('TIME_TABLE');
                            if (item.name === 'Results') onNavigate('RESULTS');
                            if (item.name === 'Attendance') onNavigate('ATTENDANCE');
                            if (item.name === 'Calendar') onNavigate('CALENDAR');
                            if (item.name === 'Circulars') onNavigate('CIRCULARS');
                            if (item.name === 'Image Gallery') onNavigate('IMAGE_GALLERY');
                            if (item.name === 'Mail Box') onNavigate('MAIL_BOX');
                            if (item.name === 'SMS History') onNavigate('SMS_HISTORY');
                            if (item.name === 'Attender') onNavigate('ATTENDER');
                            if (item.name === 'Feedback') onNavigate('FEEDBACK');
                            if (item.name === 'Infirmary') onNavigate('INFIRMARY');
                            if (item.name === 'Library') onNavigate('LIBRARY');
                            if (item.name === 'School Visit') onNavigate('SCHOOL_VISIT');
                            if (item.name === 'Transport') onNavigate('TRANSPORT');
                            if (item.name === 'Quiz') onNavigate('QUIZ');
                          }}
                          className="flex flex-col items-center group cursor-pointer"
                        >
                            <div className="w-[52px] h-[52px] rounded-full bg-[#f0f9ff] flex items-center justify-center text-[#0FA1FD] mb-2 shadow-sm border border-blue-50 group-hover:bg-[#0FA1FD] group-hover:text-white transition-all duration-200">
                                <item.icon size={24} strokeWidth={1.5} />
                            </div>
                            <span className="text-[11px] text-slate-700 font-medium text-center leading-tight max-w-[70px] group-hover:text-[#0FA1FD] transition-colors">
                                {item.name}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        ))}
      </div>
    </div>
  );
};

export default AllMenus;