import React, { useState } from 'react';
import { ChevronLeft, ChevronDown, ChevronUp, User, Users, MapPin, Award, FileText, Mail, Phone, Calendar, Droplet, Home } from 'lucide-react';
import { User as UserType } from '../types';

interface ProfilePageProps {
  onBack: () => void;
  user: UserType;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ onBack, user }) => {
  const [expandedSection, setExpandedSection] = useState<string | null>('Student Profile');

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const sections = [
    {
      id: 'Student Profile',
      title: 'Student Profile',
      subtitle: 'Your personal profile details',
      icon: User,
      color: 'text-cyan-500',
      bgColor: 'bg-cyan-50',
      content: (
        <div className="grid grid-cols-1 gap-y-4 text-sm pt-2">
          <div className="flex justify-between border-b border-gray-50 pb-2">
            <span className="text-gray-500 font-medium">Date of Admission</span>
            <span className="text-gray-900 font-bold">25-04-2024</span>
          </div>
          <div className="flex justify-between border-b border-gray-50 pb-2">
            <span className="text-gray-500 font-medium">Date of Birth</span>
            <span className="text-gray-900 font-bold">05-10-2018</span>
          </div>
          <div className="flex justify-between border-b border-gray-50 pb-2">
            <span className="text-gray-500 font-medium">Roll Number</span>
            <span className="text-gray-900 font-bold">3</span>
          </div>
          <div className="flex justify-between border-b border-gray-50 pb-2">
            <span className="text-gray-500 font-medium">PEN Number</span>
            <span className="text-gray-900 font-bold">22948924891</span>
          </div>
          <div className="flex justify-between border-b border-gray-50 pb-2">
            <span className="text-gray-500 font-medium">Aadhaar Number</span>
            <span className="text-gray-900 font-bold">318963954836</span>
          </div>
          <div className="flex justify-between border-b border-gray-50 pb-2">
            <span className="text-gray-500 font-medium">Gender</span>
            <span className="text-gray-900 font-bold">Boy</span>
          </div>
          <div className="flex justify-between border-b border-gray-50 pb-2">
            <span className="text-gray-500 font-medium">Student Type</span>
            <span className="text-gray-900 font-bold uppercase">Day Scholar</span>
          </div>
          <div className="flex justify-between border-b border-gray-50 pb-2">
            <span className="text-gray-500 font-medium">Blood Group</span>
            <span className="text-gray-900 font-bold">B+</span>
          </div>
          <div className="flex justify-between border-b border-gray-50 pb-2">
            <span className="text-gray-500 font-medium">Mode Of Transport</span>
            <span className="text-gray-900 font-bold">Self</span>
          </div>
          <div className="flex justify-between border-b border-gray-50 pb-2">
            <span className="text-gray-500 font-medium">House</span>
            <span className="text-gray-900 font-bold text-red-500">LOTUS</span>
          </div>
          <div className="flex justify-between pt-1">
            <span className="text-gray-500 font-medium">Class Teacher</span>
            <span className="text-gray-900 font-bold uppercase">Deepanshi Prajapati</span>
          </div>
        </div>
      )
    },
    {
      id: 'Parent Details',
      title: 'Parent Details',
      subtitle: 'Your family details',
      icon: Users,
      color: 'text-rose-800',
      bgColor: 'bg-rose-50',
      content: (
        <div className="grid grid-cols-1 gap-y-6 pt-2">
          {/* Father */}
          <div>
             <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Father's Information</h4>
             <div className="bg-gray-50 p-3 rounded-lg space-y-3">
                <div className="flex justify-between">
                    <span className="text-gray-500 text-xs">Name</span>
                    <span className="text-gray-900 font-bold text-sm">RAJESH KUMAR ABHAY</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-gray-500 text-xs">Mobile</span>
                    <span className="text-gray-900 font-bold text-sm">9990114875</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-gray-500 text-xs">Email</span>
                    <span className="text-gray-900 font-bold text-sm">NA</span>
                </div>
             </div>
          </div>

          {/* Mother */}
          <div>
             <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Mother's Information</h4>
             <div className="bg-gray-50 p-3 rounded-lg space-y-3">
                <div className="flex justify-between">
                    <span className="text-gray-500 text-xs">Name</span>
                    <span className="text-gray-900 font-bold text-sm">SHASHI BALA</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-gray-500 text-xs">Mobile</span>
                    <span className="text-gray-900 font-bold text-sm">9555076226</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-gray-500 text-xs">Email</span>
                    <span className="text-gray-900 font-bold text-sm">NA</span>
                </div>
             </div>
          </div>
        </div>
      )
    },
    {
      id: 'Address Information',
      title: 'Address Information',
      subtitle: 'Your address details',
      icon: MapPin,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      content: (
        <div className="space-y-4 pt-2">
            <div>
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Permanent Address</h4>
                <p className="text-sm text-gray-800 font-medium leading-relaxed bg-gray-50 p-3 rounded-lg">
                    H NO. 1/7065 GOVIND MARG, SHIVAJI PARK SHAHDRARA, DELHI, DELHI, INDIA, 110032
                </p>
            </div>
            <div>
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Correspondent Address</h4>
                <p className="text-sm text-gray-800 font-medium leading-relaxed bg-gray-50 p-3 rounded-lg">
                    H NO. 1/7065 GOVIND MARG, SHIVAJI PARK SHAHDRARA, DELHI, DELHI, INDIA, 110032
                </p>
            </div>
        </div>
      )
    },
    {
      id: 'Student Certificates',
      title: 'Student Certificates',
      subtitle: 'Your certificates',
      icon: Award,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      content: (
        <div className="pt-4 pb-2 text-center">
            <div className="inline-block bg-purple-50 p-3 rounded-full mb-2">
                <Award size={24} className="text-purple-400" />
            </div>
            <p className="text-sm text-gray-500 font-medium">No certificates available yet.</p>
        </div>
      )
    },
    {
      id: 'Student Documents',
      title: 'Student Documents',
      subtitle: 'Your documents',
      icon: FileText,
      color: 'text-orange-500',
      bgColor: 'bg-orange-50',
      content: (
        <div className="pt-4 pb-2 text-center">
            <div className="inline-block bg-orange-50 p-3 rounded-full mb-2">
                <FileText size={24} className="text-orange-400" />
            </div>
            <p className="text-sm text-gray-500 font-medium">Data not found</p>
        </div>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-[#f8fbff] flex flex-col">
      {/* Header */}
      <div className="bg-[#0e3a64] text-white px-4 py-4 flex items-center shadow-md sticky top-0 z-50">
        <button onClick={onBack} className="mr-4 hover:bg-white/20 p-1 rounded-full transition-colors">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-lg font-bold">Profile</h1>
      </div>

      <div className="flex-1 overflow-y-auto pb-10">
        {/* User Profile Card */}
        <div className="bg-white p-6 pb-8 shadow-sm mb-4">
            <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl overflow-hidden border-2 border-gray-100 shadow-sm">
                    <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
                </div>
                <div>
                    <h2 className="text-lg font-bold text-gray-900 uppercase leading-tight mb-1">{user.name}</h2>
                    <p className="text-sm text-gray-500 font-medium flex items-center gap-2">
                        {user.classSection} <span className="w-1 h-1 bg-gray-300 rounded-full"></span> {user.admissionNo}
                    </p>
                </div>
            </div>
        </div>

        {/* Accordion List */}
        <div className="px-4 space-y-3">
            {sections.map((section) => {
                const isExpanded = expandedSection === section.id;
                return (
                    <div 
                        key={section.id} 
                        className={`bg-white rounded-xl border transition-all duration-300 overflow-hidden ${isExpanded ? 'border-blue-200 shadow-md ring-1 ring-blue-50' : 'border-gray-100 shadow-sm'}`}
                    >
                        <button 
                            onClick={() => toggleSection(section.id)}
                            className="w-full flex items-center justify-between p-4 hover:bg-gray-50/50 transition-colors"
                        >
                            <div className="flex items-center gap-4">
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${section.bgColor} ${section.color}`}>
                                    <section.icon size={22} />
                                </div>
                                <div className="text-left">
                                    <h3 className="text-sm font-bold text-gray-900">{section.title}</h3>
                                    <p className="text-xs text-gray-500">{section.subtitle}</p>
                                </div>
                            </div>
                            <div className={`transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}>
                                <ChevronDown size={20} className="text-gray-400" />
                            </div>
                        </button>

                        {/* Content */}
                        <div 
                            className={`px-4 bg-white transition-all duration-300 ease-in-out ${isExpanded ? 'max-h-[800px] pb-5 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}
                        >
                            <div className="h-px w-full bg-gray-100 mb-4"></div>
                            {section.content}
                        </div>
                    </div>
                );
            })}
        </div>

        {/* Bottom Illustration Area */}
        <div className="mt-8 flex justify-end px-6 opacity-80">
             <div className="relative">
                 {/* Decorative elements similar to screenshot */}
                 <div className="w-32 h-32 relative">
                     <div className="absolute bottom-0 right-0">
                        {/* Abstract Person Illustration Representation */}
                        <svg width="120" height="140" viewBox="0 0 100 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M50 120 V80 M50 80 L30 100 M50 80 L70 100" stroke="#0e3a64" strokeWidth="4" strokeLinecap="round" />
                            <path d="M50 80 L50 40" stroke="#0e3a64" strokeWidth="4" />
                            <path d="M50 50 L30 60 M50 50 L70 60" stroke="#0e3a64" strokeWidth="4" strokeLinecap="round" />
                            <circle cx="50" cy="30" r="10" stroke="#0e3a64" strokeWidth="4" />
                            {/* Document Background */}
                            <rect x="10" y="10" width="80" height="100" rx="4" fill="#E0F2FE" fillOpacity="0.5" stroke="#0FA1FD" strokeWidth="1" strokeDasharray="4 4" />
                        </svg>
                     </div>
                     <div className="absolute bottom-4 -left-4 bg-[#0FA1FD] rounded-full p-1.5 shadow-md border-2 border-white">
                         <div className="text-white">
                             <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                                 <polyline points="20 6 9 17 4 12"></polyline>
                             </svg>
                         </div>
                     </div>
                 </div>
             </div>
        </div>

      </div>
    </div>
  );
};

export default ProfilePage;