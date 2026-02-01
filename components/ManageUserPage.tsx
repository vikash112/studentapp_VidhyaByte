import React from 'react';
import { ChevronLeft, Plus, Trash2 } from 'lucide-react';

interface ManageUserPageProps {
  onBack: () => void;
}

const ManageUserPage: React.FC<ManageUserPageProps> = ({ onBack }) => {
  const users = [
    {
      id: '1',
      name: 'ALANKRIT CHAURASIA',
      classSection: 'II-D',
      schoolName: 'Little Flowers Public Sr. Secondary School',
      avatarUrl: 'https://images.unsplash.com/photo-1540479859555-17af45c78602?w=150&h=150&fit=crop&q=80',
      isActive: true
    }
  ];

  return (
    <div className="min-h-screen bg-[#f8fbff] flex flex-col relative">
      {/* Header */}
      <div className="bg-[#0e3a64] text-white px-4 py-4 flex items-center shadow-md sticky top-0 z-50">
        <button onClick={onBack} className="mr-4 hover:bg-white/20 p-1 rounded-full transition-colors">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-lg font-bold">Manage User</h1>
      </div>

      {/* Content */}
      <div className="flex-1 p-4">
        {users.map((user) => (
          <div key={user.id} className="bg-white rounded-xl border border-gray-300 p-4 mb-4 flex items-start justify-between shadow-sm relative overflow-hidden">
            <div className="flex gap-4">
              {/* Avatar with Status Dot */}
              <div className="relative">
                <div className="w-14 h-14 rounded-lg overflow-hidden border border-gray-200">
                  <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
                </div>
                {user.isActive && (
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
                )}
              </div>

              {/* Details */}
              <div className="flex flex-col justify-center">
                <h3 className="text-black font-bold text-base uppercase mb-1">{user.name}</h3>
                <div className="flex items-center text-xs text-gray-800 font-medium">
                  <span>{user.classSection}</span>
                  <span className="mx-2 text-gray-400 text-[8px]">•</span>
                  <span className="text-gray-600 line-clamp-1 max-w-[180px]">{user.schoolName}</span>
                </div>
              </div>
            </div>

            {/* Delete Action */}
            <button className="bg-red-50 p-2 rounded-full text-red-500 hover:bg-red-100 transition-colors">
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>

      {/* Floating Add Button */}
      <div className="absolute bottom-8 right-6">
        <button className="bg-white border border-[#0e3a64] text-[#0e3a64] px-6 py-2.5 rounded-full shadow-lg flex items-center gap-2 font-bold text-sm hover:bg-blue-50 transition-colors">
          <Plus size={20} />
          ADD
        </button>
      </div>
    </div>
  );
};

export default ManageUserPage;