import React from 'react';
import { User } from '../types';
import { 
  User as UserIcon, 
  Headphones, 
  RefreshCw, 
  Settings, 
  Info, 
  Star, 
  Power, 
  Globe, 
  Facebook, 
  Instagram, 
  Twitter, 
  Youtube, 
  UserPlus 
} from 'lucide-react';

interface ProfileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: string) => void;
  user: User;
}

const ProfileMenu: React.FC<ProfileMenuProps> = ({ isOpen, onClose, onNavigate, user }) => {
  if (!isOpen) return null;

  const handleMenuClick = (action: string) => {
      onClose();
      if (action === 'PROFILE') {
          onNavigate('PROFILE');
      } else if (action === 'MANAGE_USER') {
          onNavigate('MANAGE_USER');
      }
      // Add other navigations here if needed
  };

  const menuItems = [
    { icon: UserIcon, label: 'My Profile', color: 'text-[#0FA1FD]', action: 'PROFILE' },
    { icon: Headphones, label: 'School Contacts', color: 'text-[#0FA1FD]', action: 'CONTACTS' },
    { icon: RefreshCw, label: 'Refresh', color: 'text-[#0FA1FD]', action: 'REFRESH' },
    { icon: Settings, label: 'Settings', color: 'text-[#0FA1FD]', action: 'SETTINGS' },
    { icon: Info, label: 'About Us', color: 'text-[#0FA1FD]', action: 'ABOUT' },
    { icon: Star, label: 'Rate Us', color: 'text-[#0FA1FD]', action: 'RATE' },
  ];

  return (
    <div className="fixed inset-0 z-[60] flex flex-col justify-end">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-[2px] transition-opacity" 
        onClick={onClose} 
      />
      
      {/* Modal Content */}
      <div className="bg-white w-full rounded-t-[30px] p-6 relative z-10 animate-slide-up pb-8 shadow-2xl">
        {/* Handle Bar */}
        <div className="w-16 h-1.5 bg-[#0e3a64] rounded-full mx-auto mb-8 opacity-20" />

        {/* User Info Row */}
        <div className="flex items-center justify-between mb-6 px-2">
           <div className="relative">
              <div className="w-20 h-20 rounded-full p-1 border-2 border-[#0e3a64]">
                  <img 
                    src={user.avatarUrl} 
                    alt={user.name} 
                    className="w-full h-full rounded-full object-cover"
                  />
              </div>
           </div>
           
           <button 
             onClick={() => handleMenuClick('MANAGE_USER')}
             className="bg-[#0FA1FD] hover:bg-[#0c8ce0] text-white px-5 py-2.5 rounded-full font-bold shadow-md active:scale-95 transition-all flex items-center gap-2 text-sm"
           >
              <UserPlus size={18} />
              Manage User
           </button>
        </div>

        {/* Menu List */}
        <div className="space-y-2 mb-8">
           {menuItems.map((item, index) => (
             <button 
                key={index} 
                onClick={() => handleMenuClick(item.action)}
                className="w-full flex items-center py-3.5 px-2 hover:bg-blue-50 rounded-xl transition-colors group"
             >
                <div className={`mr-4 ${item.color}`}>
                   <item.icon size={22} strokeWidth={1.5} />
                </div>
                <span className="text-gray-800 font-medium text-base group-hover:text-[#0e3a64]">{item.label}</span>
             </button>
           ))}
           
           <div className="h-px bg-gray-100 my-2"></div>

           {/* Logout Separate */}
           <button className="w-full flex items-center py-3.5 px-2 hover:bg-red-50 rounded-xl transition-colors group">
                <div className="mr-4 text-red-500">
                   <Power size={22} strokeWidth={1.5} />
                </div>
                <span className="text-gray-800 font-medium text-base group-hover:text-red-600">Logout</span>
           </button>
        </div>

        {/* Footer Socials */}
        <div className="pt-2 flex items-center justify-center gap-6 text-gray-400">
           <span className="text-sm font-medium text-gray-800">Follow Us:</span>
           <Globe size={22} className="text-[#0FA1FD] hover:opacity-80 cursor-pointer" />
           <Instagram size={22} className="text-[#0FA1FD] hover:opacity-80 cursor-pointer" />
           <Facebook size={22} className="text-[#0FA1FD] hover:opacity-80 cursor-pointer" />
           <Twitter size={22} className="text-[#0FA1FD] hover:opacity-80 cursor-pointer" />
           <Youtube size={22} className="text-[#0FA1FD] hover:opacity-80 cursor-pointer" />
        </div>
      </div>
    </div>
  );
};

export default ProfileMenu;