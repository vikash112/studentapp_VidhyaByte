import React from 'react';
import { Search, Bell, Code } from 'lucide-react';
import { User } from '../types';

interface HeaderProps {
  user: User;
  onOpenXML: () => void;
  onNotificationClick: () => void;
  onProfileClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onOpenXML, onNotificationClick, onProfileClick }) => {
  return (
    <header className="bg-[#0FA1FD] text-white px-4 py-3 sticky top-0 z-50 shadow-md">
      <div className="flex items-center justify-between">
        <div 
          className="flex items-center space-x-3 cursor-pointer active:opacity-80 transition-opacity"
          onClick={onProfileClick}
        >
          <div className="relative">
            <img 
              src={user.avatarUrl} 
              alt={user.name} 
              className="w-10 h-10 rounded-full border-2 border-white object-cover"
            />
            <div className="absolute -bottom-1 -right-1 bg-black rounded-full p-0.5 border border-white">
              <svg width="8" height="8" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 3h18v18H3z" fill="none"/>
                <path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4zm0 5h16v2H4z" fill="currentColor"/>
              </svg>
            </div>
          </div>
          <div>
            <h1 className="font-bold text-base leading-tight truncate max-w-[180px] text-white">
              {user.name}
            </h1>
            <p className="text-xs text-white/90 mt-0.5 font-medium">
              {user.classSection} • {user.admissionNo}
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
           {/* Developer Button */}
           <button 
            onClick={onOpenXML}
            className="text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-1.5 rounded-full transition-all"
            title="View Android XML"
          >
            <Code size={18} />
          </button>
          
          <button className="text-white opacity-90 hover:opacity-100">
            <Search size={22} />
          </button>
          <button 
            onClick={onNotificationClick}
            className="text-white opacity-90 hover:opacity-100 relative"
          >
            <Bell size={22} />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-white rounded-full"></span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;