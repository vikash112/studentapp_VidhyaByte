import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, X, Code } from 'lucide-react';

interface CalendarPageProps {
  onBack: () => void;
  onOpenXML: () => void;
}

type ViewType = 'MONTHLY' | 'YEARLY';

interface EventItem {
  id: string;
  date: string;       // e.g. "20"
  month: string;      // e.g. "January" or "Jan"
  fullDate: string;   // e.g. "Tuesday, 20 January"
  title: string;
  description: string;
  category: 'EVENTS/ACTIVITIES' | 'HOLIDAYS';
  year?: string;
}

const CalendarPage: React.FC<CalendarPageProps> = ({ onBack, onOpenXML }) => {
  const [activeView, setActiveView] = useState<ViewType>('MONTHLY');
  const [selectedDate, setSelectedDate] = useState<number>(26);
  const [showModal, setShowModal] = useState(false);
  const [modalEvents, setModalEvents] = useState<EventItem[]>([]);

  // --- MOCK DATA FOR MONTHLY VIEW (JANUARY 2026) ---
  const monthlyEvents: EventItem[] = [
    {
      id: '1', date: '13', month: 'January', fullDate: 'Tuesday, 13 January',
      title: 'Lohri/Makar Sankranti Celebration (Nur-II)',
      description: 'Lohri/Makar Sankranti Celebration (Nur-II)',
      category: 'EVENTS/ACTIVITIES'
    },
    {
      id: '2', date: '14', month: 'January', fullDate: 'Wednesday, 14 January',
      title: 'Makar Sankranti',
      description: 'Makar Sankranti',
      category: 'HOLIDAYS'
    },
    {
      id: '3', date: '20', month: 'January', fullDate: 'Tuesday, 20 January',
      title: 'Republic Day Craft Activities (I,II)',
      description: 'Republic DayCraft Activities (I,II)',
      category: 'EVENTS/ACTIVITIES'
    },
    {
      id: '4', date: '22', month: 'January', fullDate: 'Thursday, 22 January',
      title: 'Special Assembly on Maa Saraswati Poojan (Nur-II)',
      description: 'Special Assembly on Maa Saraswati Poojan (Nur-II)',
      category: 'EVENTS/ACTIVITIES'
    },
    {
      id: '5', date: '23', month: 'January', fullDate: 'Friday, 23 January',
      title: 'Basant Panchami Celebration/Subhash Chandra Bose Jayanti',
      description: 'Basant Panchami Celebration/Subhash Chandra Bose Jayanti Celebration (Nur-II)',
      category: 'EVENTS/ACTIVITIES'
    },
    {
      id: '6', date: '24', month: 'January', fullDate: 'Saturday, 24 January',
      title: 'Republic Day Celebration (Nur-XII)',
      description: 'Republic Day Celebration (Nur-XII)',
      category: 'EVENTS/ACTIVITIES'
    },
    {
      id: '7', date: '26', month: 'January', fullDate: 'Monday, 26 January',
      title: 'REPUBLIC DAY',
      description: 'REPUBLIC DAY',
      category: 'HOLIDAYS'
    }
  ];

  // --- MOCK DATA FOR YEARLY VIEW ---
  const yearlyData = [
    {
      month: 'APRIL 2025',
      bgGradient: 'from-orange-100 to-green-100', // mimic spring illustration
      events: [
        { id: 'y1', day: '07, Apr', title: 'World Health DayColouring Sheet (Health is Wealth) Teacher', type: 'EVENTS/ACTIVITIES', category: 'EVENTS/ACTIVITIES' },
        { id: 'y2', day: '10, Apr', title: 'Mahavir Jayanti (NUR-XII)', type: 'HOLIDAYS', category: 'HOLIDAYS' },
        { id: 'y3', day: '12, Apr', title: 'Hanuman Jayanti/Baisakhi Celebration_Nur-II', type: 'EVENTS/ACTIVITIES', category: 'EVENTS/ACTIVITIES' },
        { id: 'y4', day: '14, Apr', title: 'AMBEDKAR JAYANTI (NUR-XII)', type: 'HOLIDAYS', category: 'HOLIDAYS' },
        { id: 'y5', day: '18, Apr', title: 'GOOD FRIDAY (NUR-XII)', type: 'HOLIDAYS', category: 'HOLIDAYS' },
        { id: 'y6', day: '22, Apr', title: 'Eco-Club_Earth Day Theme: OUR POWER, OUR PLANET_Nur-II', type: 'EVENTS/ACTIVITIES', category: 'EVENTS/ACTIVITIES' },
      ]
    },
    {
      month: 'MAY 2025',
      bgGradient: 'from-blue-100 to-yellow-100', // mimic summer/outdoors
      events: [
        { id: 'y7', day: '01, May', title: 'Labour Day Celebration_Nur-II', type: 'EVENTS/ACTIVITIES', category: 'EVENTS/ACTIVITIES' },
        { id: 'y8', day: '05, May', title: 'Health Club_Teacher\'s Talk on world Hand Hygiene Day_Nur-II', type: 'EVENTS/ACTIVITIES', category: 'EVENTS/ACTIVITIES' },
        { id: 'y9', day: '07, May', title: 'Hindi Literary Club_Rabindranath Tagore Jayanti_Nur-II', type: 'EVENTS/ACTIVITIES', category: 'EVENTS/ACTIVITIES' },
        { id: 'y10', day: '08, May', title: 'Mother\'s Day Celebration_Nur-II', type: 'EVENTS/ACTIVITIES', category: 'EVENTS/ACTIVITIES' },
        { id: 'y11', day: '10, May', title: 'Foundation Day Celebration_Nur-XII (50th Anniversary)', type: 'EVENTS/ACTIVITIES', category: 'EVENTS/ACTIVITIES' },
        { id: 'y12', day: '12, May', title: 'BUDHA PURNIMA', type: 'HOLIDAYS', category: 'HOLIDAYS' },
      ]
    }
  ];

  // --- CALENDAR WIDGET LOGIC ---
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const startingDay = 4; // Jan 1 2026 is Thursday
  const daysInMonth = 31;
  const eventDates = [13, 14, 16, 20, 22, 23, 24, 26]; // Dates with blue bubbles

  const generateCalendarDays = () => {
    const days = [];
    for (let i = 0; i < startingDay; i++) days.push(null);
    for (let i = 1; i <= daysInMonth; i++) days.push(i);
    return days;
  };
  const calendarDays = generateCalendarDays();

  const handleDateClick = (day: number | null) => {
    if (!day) return;
    
    setSelectedDate(day);
    const events = monthlyEvents.filter(e => parseInt(e.date) === day);
    
    if (events.length > 0) {
      setModalEvents(events);
      setShowModal(true);
    } else {
      setModalEvents([]);
      setShowModal(false);
    }
  };

  const getDayName = (day: number) => {
    // Simple logic for Jan 2026
    // Jan 1 2026 is Thursday (4 in array 0-6)
    // (day + startingDay - 1) % 7
    const dayIndex = (day + startingDay - 1) % 7;
    return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][dayIndex];
  };

  return (
    <div className="min-h-screen bg-[#f8fbff] flex flex-col relative">
      {/* Header */}
      <div className="bg-[#0e3a64] text-white px-4 py-4 flex items-center justify-between shadow-md sticky top-0 z-50">
        <div className="flex items-center">
            <button onClick={onBack} className="mr-4 hover:bg-white/20 p-1 rounded-full transition-colors">
            <ChevronLeft size={24} />
            </button>
            <h1 className="text-lg font-bold">Calendar</h1>
        </div>
        <button 
            onClick={onOpenXML}
            className="text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-1.5 rounded-full transition-all"
        >
            <Code size={20} />
        </button>
      </div>

      {/* Tabs */}
      <div className="bg-white flex border-b border-gray-200">
        <button 
            onClick={() => setActiveView('MONTHLY')}
            className={`flex-1 py-3.5 text-sm font-bold text-center border-b-2 transition-colors ${
                activeView === 'MONTHLY' ? 'border-[#0e3a64] text-[#0e3a64]' : 'border-transparent text-gray-500'
            }`}
        >
            Monthly
        </button>
        <button 
            onClick={() => setActiveView('YEARLY')}
            className={`flex-1 py-3.5 text-sm font-bold text-center border-b-2 transition-colors ${
                activeView === 'YEARLY' ? 'border-[#0e3a64] text-[#0e3a64]' : 'border-transparent text-gray-500'
            }`}
        >
            Yearly
        </button>
      </div>

      {/* CONTENT: MONTHLY VIEW */}
      {activeView === 'MONTHLY' && (
        <div className="flex-1 overflow-y-auto p-4 pb-10">
            {/* Calendar Widget */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-6">
                <div className="flex items-center justify-between mb-6">
                    <button className="bg-[#0e3a64] text-white p-1.5 rounded-lg">
                        <ChevronLeft size={20} />
                    </button>
                    <span className="text-[#0e3a64] font-bold text-base">January 2026</span>
                    <button className="bg-[#0e3a64] text-white p-1.5 rounded-lg">
                        <ChevronRight size={20} />
                    </button>
                </div>
                <div className="grid grid-cols-7 gap-y-4 text-center">
                    {weekDays.map(day => (
                        <div key={day} className="text-gray-400 text-xs font-medium uppercase">{day}</div>
                    ))}
                    {calendarDays.map((day, idx) => {
                        const hasEvent = day && eventDates.includes(day);
                        const isSelected = day === selectedDate;
                        return (
                           <div key={idx} className="flex justify-center">
                               {day ? (
                                   <button 
                                     onClick={() => handleDateClick(day)}
                                     className={`w-9 h-9 flex items-center justify-center rounded-full text-sm font-medium transition-all ${
                                        isSelected 
                                          ? 'bg-[#0FA1FD] text-white shadow-md' 
                                          : hasEvent
                                            ? 'bg-[#0FA1FD] text-white' 
                                            : 'text-gray-700 hover:bg-gray-100'
                                     }`}
                                   >
                                       {day}
                                   </button>
                               ) : (
                                   <span></span>
                               )}
                           </div>
                        );
                    })}
                </div>
            </div>

            {/* Events Header */}
            <h3 className="text-[#0e3a64] font-bold text-base mb-3">Events</h3>

            {/* Monthly Event List */}
            <div className="space-y-4">
                {monthlyEvents.map(event => (
                    <div key={event.id} className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-100">
                        {/* Date Header */}
                        <div className="bg-[#0FA1FD] px-4 py-2 flex items-center space-x-2 text-white">
                            <CalendarIcon size={16} />
                            <span className="font-bold text-sm">{event.fullDate}</span>
                        </div>
                        {/* Content */}
                        <div className="p-4 relative">
                            <h4 className="font-bold text-gray-800 text-sm mb-1 pr-32">{event.title}</h4>
                            <p className="text-gray-500 text-xs mb-1">{event.description}</p>
                            
                            {/* Pill */}
                            <div className="absolute top-4 right-4">
                                <span className="border border-[#0e3a64] text-[#0e3a64] text-[10px] font-bold px-2 py-1 rounded-full uppercase">
                                    {event.category}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      )}

      {/* CONTENT: YEARLY VIEW */}
      {activeView === 'YEARLY' && (
        <div className="flex-1 overflow-y-auto pb-10">
            <div className="space-y-6">
                {yearlyData.map((monthData, idx) => (
                    <div key={idx} className="bg-white pb-2">
                        {/* Month Banner */}
                        <div className={`h-32 bg-gradient-to-r ${monthData.bgGradient} relative mb-4 overflow-hidden`}>
                             {/* Decorative Elements (Simplified Illustration) */}
                             <div className="absolute bottom-0 left-0 right-0 h-10 bg-[#4ade80]/20 rounded-t-[50%] transform scale-x-150"></div>
                             <div className="absolute bottom-0 left-10 w-20 h-20 bg-green-300/30 rounded-full"></div>
                             <div className="absolute top-4 right-4 w-16 h-16 bg-yellow-300/30 rounded-full"></div>
                             <div className="absolute bottom-4 right-10 w-12 h-12 bg-pink-300/30 rounded-full"></div>
                             
                             <div className="absolute top-3 left-4 bg-white px-3 py-1 rounded shadow-sm z-10">
                                 <span className="text-gray-800 font-bold text-xs uppercase">{monthData.month}</span>
                             </div>
                        </div>

                        {/* Events Timeline */}
                        <div className="px-4 space-y-3">
                            {monthData.events.map((event) => (
                                <div key={event.id} className="flex gap-3">
                                    {/* Left Date */}
                                    <div className="w-14 pt-2 text-right shrink-0">
                                        <span className="text-gray-800 font-bold text-xs">{event.day}</span>
                                    </div>
                                    
                                    {/* Right Card */}
                                    <div className="flex-1 bg-[#0FA1FD] rounded-lg p-3 text-white shadow-sm relative overflow-hidden">
                                        <div className="relative z-10">
                                            <p className="text-[10px] font-bold uppercase opacity-80 mb-1">{event.type}</p>
                                            <h4 className="font-bold text-sm leading-snug">{event.title}</h4>
                                        </div>
                                        {/* Decorative Circle overlay */}
                                        <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-white/10 rounded-full"></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
      )}

      {/* EVENT MODAL (Bottom Sheet) */}
      {showModal && (
        <div className="fixed inset-0 z-[60] flex flex-col justify-end">
             {/* Backdrop */}
             <div className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" onClick={() => setShowModal(false)}></div>
             
             {/* Modal Content */}
             <div className="relative z-10 w-full animate-slide-up">
                {/* Floating Close Button */}
                <div className="flex justify-center mb-4">
                    <button 
                        onClick={() => setShowModal(false)}
                        className="bg-white text-gray-800 p-2 rounded-full shadow-lg hover:bg-gray-50 transition-colors"
                    >
                        <X size={24} />
                    </button>
                </div>

                {/* Card */}
                <div className="bg-white rounded-t-2xl shadow-2xl overflow-hidden min-h-[250px] bg-[#f0f9ff]">
                    {/* Header */}
                    <div className="bg-[#0e3a64] px-4 py-3 flex items-center gap-2 text-white">
                        <CalendarIcon size={20} />
                        <span className="font-bold text-base">
                            {selectedDate} Jan 2026 ({getDayName(selectedDate)})
                        </span>
                    </div>
                    
                    {/* Events List for that day */}
                    <div className="p-0">
                        {modalEvents.length > 0 ? modalEvents.map((event, idx) => (
                            <div key={idx} className="bg-white p-4 border-b border-gray-100 last:border-0">
                                <h3 className="font-bold text-[#0e3a64] text-base mb-1">{event.title}</h3>
                                <div className="inline-block border border-[#0e3a64] rounded-full px-3 py-1 text-[10px] text-[#0e3a64] font-bold uppercase mb-2">
                                  {event.category}
                                </div>
                                <p className="text-gray-500 text-sm leading-relaxed">{event.description}</p>
                            </div>
                        )) : (
                           <div className="p-8 text-center text-gray-500">
                             No events for this day
                           </div>
                        )}
                    </div>
                </div>
             </div>
        </div>
      )}

    </div>
  );
};

export default CalendarPage;