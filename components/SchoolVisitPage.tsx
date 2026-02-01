import React, { useState } from 'react';
import { ChevronLeft, Plus, Calendar, ChevronDown, User, FolderOpen, HelpCircle, Code, CheckCircle2, Circle } from 'lucide-react';

interface SchoolVisitPageProps {
  onBack: () => void;
  onOpenXML: () => void;
}

type TabType = 'WALK_IN' | 'APPOINTMENT';
type ViewType = 'LIST' | 'ADD_WALKIN' | 'ADD_APPOINTMENT';

const SchoolVisitPage: React.FC<SchoolVisitPageProps> = ({ onBack, onOpenXML }) => {
  const [activeTab, setActiveTab] = useState<TabType>('WALK_IN');
  const [view, setView] = useState<ViewType>('LIST');
  
  // Form States for Appointment
  const [meetingPurpose, setMeetingPurpose] = useState('');
  const [appointmentDate, setAppointmentDate] = useState('');
  const [guestCount, setGuestCount] = useState('0');
  
  // Selection State for Walk-In
  const [selectedVisitorId, setSelectedVisitorId] = useState<string | null>(null);

  // Mock Visitors for Walk-In
  const visitors = [
    {
      id: '1',
      name: 'RAJESH KUMAR ABHAY',
      relation: 'Father',
      imageUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&q=80'
    },
    {
      id: '2',
      name: 'SHASHI BALA',
      relation: 'Mother',
      imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&q=80'
    },
    {
      id: '3',
      name: 'Vikash kumar',
      relation: 'CHACHA',
      imageUrl: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=150&h=150&fit=crop&q=80'
    }
  ];

  const handleAddClick = () => {
    if (activeTab === 'WALK_IN') {
      setView('ADD_WALKIN');
    } else {
      setView('ADD_APPOINTMENT');
    }
  };

  const handleBackFromForm = () => {
    setView('LIST');
  };

  // --- RENDER: APPOINTMENT FORM ---
  if (view === 'ADD_APPOINTMENT') {
    return (
      <div className="min-h-screen bg-white flex flex-col">
        {/* Header */}
        <div className="bg-[#0e3a64] text-white px-4 py-4 flex items-center shadow-md sticky top-0 z-50">
          <button onClick={handleBackFromForm} className="mr-4 hover:bg-white/20 p-1 rounded-full transition-colors">
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-lg font-bold">Appointment</h1>
        </div>

        <div className="flex-1 overflow-y-auto p-5 pb-24">
            
            {/* Meeting Purpose */}
            <div className="mb-6 relative group">
                <label className="absolute -top-2.5 left-2 bg-white px-1 text-xs font-semibold text-red-500 z-10">
                    Meeting Purpose*
                </label>
                <div className="relative">
                    <select 
                        value={meetingPurpose}
                        onChange={(e) => setMeetingPurpose(e.target.value)}
                        className="w-full p-3.5 border border-gray-300 rounded-lg appearance-none text-sm text-gray-800 focus:outline-none focus:border-[#0e3a64] bg-white"
                    >
                        <option value="">Select meeting purpose</option>
                        <option value="PTM">PTM</option>
                        <option value="Fees">Fees Issue</option>
                        <option value="General">General Discussion</option>
                    </select>
                    <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none text-gray-400">
                        <ChevronDown size={16} />
                    </div>
                </div>
            </div>

            {/* Appointment Date */}
            <div className="mb-6 relative group">
                <label className="absolute -top-2.5 left-2 bg-white px-1 text-xs font-semibold text-red-500 z-10">
                    Appointment Date*
                </label>
                <div className="relative">
                    <input 
                        type="date"
                        value={appointmentDate}
                        onChange={(e) => setAppointmentDate(e.target.value)}
                        className="w-full p-3.5 border border-gray-300 rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#0e3a64]"
                    />
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#0e3a64] pointer-events-none">
                        <Calendar size={18} />
                    </div>
                </div>
            </div>

            {/* Description */}
            <div className="mb-6 relative group">
                <label className="absolute -top-2.5 left-2 bg-white px-1 text-xs font-semibold text-[#0e3a64]">
                    Description
                </label>
                <textarea 
                    placeholder="Enter your description" 
                    rows={4}
                    className="w-full p-3.5 border border-gray-300 rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#0e3a64] resize-none"
                ></textarea>
            </div>

            {/* Accompanying Guest */}
            <div className="mb-6 relative group">
                <label className="absolute -top-2.5 left-2 bg-white px-1 text-xs font-semibold text-[#0e3a64] z-10">
                    Accompanying Guest
                </label>
                <div className="relative">
                    <select 
                        value={guestCount}
                        onChange={(e) => setGuestCount(e.target.value)}
                        className="w-full p-3.5 border border-gray-300 rounded-lg appearance-none text-sm text-gray-800 focus:outline-none focus:border-[#0e3a64] bg-white"
                    >
                        <option value="0">0</option>
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                    </select>
                    <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none text-gray-400">
                        <ChevronDown size={16} />
                    </div>
                </div>
            </div>

        </div>

        {/* Buttons */}
        <div className="p-4 bg-white border-t border-gray-100 sticky bottom-0 flex gap-4">
            <button 
                onClick={handleBackFromForm}
                className="flex-1 bg-gray-200 text-gray-800 py-3.5 rounded-lg font-bold text-sm hover:bg-gray-300 transition-colors"
            >
                Back
            </button>
            <button className="flex-1 bg-[#0e3a64] text-white py-3.5 rounded-lg font-bold text-sm shadow-md hover:bg-[#0b2d4f] transition-colors">
                Submit
            </button>
        </div>
      </div>
    );
  }

  // --- RENDER: ADD WALK-IN (SELECT VISITOR) ---
  if (view === 'ADD_WALKIN') {
     return (
        <div className="min-h-screen bg-[#f8fbff] flex flex-col relative">
           {/* Header with Tabs visible as per screenshot 3 */}
           <div className="bg-[#0e3a64] text-white px-4 py-4 flex items-center justify-between shadow-md sticky top-0 z-50">
                <div className="flex items-center">
                    <button onClick={handleBackFromForm} className="mr-4 hover:bg-white/20 p-1 rounded-full transition-colors">
                    <ChevronLeft size={24} />
                    </button>
                    <h1 className="text-lg font-bold">School Visit</h1>
                </div>
            </div>

            {/* Tabs (Still visible in screenshot 3) */}
            <div className="bg-white flex border-b border-gray-200">
                <div className={`flex-1 py-3.5 text-sm font-bold text-center border-b-2 border-[#0e3a64] text-[#0e3a64]`}>
                    Walk-In
                </div>
                <div className={`flex-1 py-3.5 text-sm font-bold text-center border-b-2 border-transparent text-gray-400`}>
                    Appointment
                </div>
            </div>

            <div className="flex-1 p-4 pb-24">
                <h2 className="text-black font-bold text-sm mb-4">Select Visitor</h2>
                
                <div className="space-y-3">
                    {visitors.map((visitor) => (
                        <div 
                            key={visitor.id}
                            onClick={() => setSelectedVisitorId(visitor.id)}
                            className="bg-white rounded-xl p-3 shadow-sm border border-gray-100 flex items-center gap-3 cursor-pointer"
                        >
                            <div className="text-[#0e3a64]">
                                {selectedVisitorId === visitor.id ? (
                                    <CheckCircle2 size={20} fill="#0e3a64" className="text-white" />
                                ) : (
                                    <Circle size={20} className="text-gray-300" />
                                )}
                            </div>
                            
                            <div className="w-12 h-12 rounded-lg overflow-hidden border border-gray-200 shrink-0">
                                <img src={visitor.imageUrl} alt={visitor.name} className="w-full h-full object-cover" />
                            </div>

                            <div>
                                <h3 className="text-black font-bold text-sm uppercase">{visitor.name}</h3>
                                <p className="text-xs text-gray-500 font-medium">{visitor.relation}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Next Button */}
            <div className="p-4 bg-white border-t border-gray-100 sticky bottom-0">
                 <button className="w-full bg-[#0e3a64] text-white py-3.5 rounded-lg font-bold text-sm shadow-md hover:bg-[#0b2d4f] transition-colors">
                    Next
                </button>
            </div>
        </div>
     );
  }

  // --- RENDER: MAIN LIST VIEW ---
  return (
    <div className="min-h-screen bg-[#f8fbff] flex flex-col relative">
      {/* Header */}
      <div className="bg-[#0e3a64] text-white px-4 py-4 flex items-center justify-between shadow-md sticky top-0 z-50">
        <div className="flex items-center">
            <button onClick={onBack} className="mr-4 hover:bg-white/20 p-1 rounded-full transition-colors">
            <ChevronLeft size={24} />
            </button>
            <h1 className="text-lg font-bold">School Visit</h1>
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
            onClick={() => setActiveTab('WALK_IN')}
            className={`flex-1 py-3.5 text-sm font-bold text-center border-b-2 transition-colors ${
                activeTab === 'WALK_IN' ? 'border-[#0e3a64] text-[#0e3a64]' : 'border-transparent text-gray-500'
            }`}
        >
            Walk-In
        </button>
        <button 
            onClick={() => setActiveTab('APPOINTMENT')}
            className={`flex-1 py-3.5 text-sm font-bold text-center border-b-2 transition-colors ${
                activeTab === 'APPOINTMENT' ? 'border-[#0e3a64] text-[#0e3a64]' : 'border-transparent text-gray-500'
            }`}
        >
            Appointment
        </button>
      </div>

      {/* Content - Empty State */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 pb-20">
        <div className="bg-white rounded-2xl shadow-sm p-8 flex flex-col items-center justify-center w-full max-w-sm aspect-square text-center">
            <div className="relative mb-6">
                 <div className="w-28 h-28 bg-[#f8f9fa] rounded-full flex items-center justify-center relative">
                    {/* Custom Illustration using Lucide icons */}
                    <FolderOpen size={56} className="text-[#0FA1FD] fill-[#0FA1FD]/10" strokeWidth={1.5} />
                    <div className="absolute -right-1 -bottom-1 bg-white rounded-full p-1.5 shadow-sm">
                         <HelpCircle size={28} className="text-[#0e3a64] fill-[#0e3a64]/10" />
                    </div>
                 </div>
            </div>
            <h3 className="text-gray-900 font-bold text-lg mb-2 uppercase tracking-wide">Data Not Found!</h3>
            <p className="text-gray-500 text-sm">Kindly check again for latest updates</p>
        </div>
      </div>

      {/* Floating Add Button */}
      <div className="absolute bottom-6 right-6">
        <button 
            onClick={handleAddClick}
            className="bg-white text-[#0e3a64] px-6 py-2.5 rounded-full font-bold shadow-lg border border-[#0e3a64]/10 flex items-center gap-2 active:bg-gray-50 transition-colors"
        >
            <Plus size={18} />
            Add
        </button>
      </div>
    </div>
  );
};

export default SchoolVisitPage;