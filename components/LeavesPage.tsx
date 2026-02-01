import React, { useState } from 'react';
import { ChevronLeft, Plus, Calendar, UploadCloud, ChevronDown } from 'lucide-react';

interface LeavesPageProps {
  onBack: () => void;
}

type ViewState = 'LIST' | 'FORM';

const LeavesPage: React.FC<LeavesPageProps> = ({ onBack }) => {
  const [view, setView] = useState<ViewState>('LIST');

  // Mock Data matching screenshot
  const stats = {
    total: 3,
    pending: 0,
    approved: 3,
    rejected: 0
  };

  const leaves = [
    {
      id: 1,
      startDate: '16 Oct',
      endDate: '16 Oct 2025',
      type: 'Sick Leave',
      status: 'Approved',
      reason: 'due to fever since night.'
    },
    {
      id: 2,
      startDate: '18 Jul',
      endDate: '18 Jul 2025',
      type: 'Sick Leave',
      status: 'Approved',
      reason: 'due to health issue.'
    },
    {
      id: 3,
      startDate: '05 May',
      endDate: '05 May 2025',
      type: 'Other',
      status: 'Approved',
      reason: 'due to some urgent work i m not able to come to school.'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'approved': return 'text-green-600 border-green-600 bg-green-50';
      case 'rejected': return 'text-red-600 border-red-600 bg-red-50';
      case 'pending': return 'text-orange-600 border-orange-600 bg-orange-50';
      default: return 'text-gray-600 border-gray-600 bg-gray-50';
    }
  };

  if (view === 'FORM') {
    return (
      <div className="min-h-screen bg-white flex flex-col">
        {/* Header */}
        <div className="bg-[#0e3a64] text-white px-4 py-4 flex items-center shadow-md sticky top-0 z-50">
          <button onClick={() => setView('LIST')} className="mr-4 hover:bg-white/20 p-1 rounded-full transition-colors">
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-lg font-bold">Apply Leave</h1>
        </div>

        <div className="flex-1 p-5 overflow-y-auto">
          {/* Leave Type */}
          <div className="mb-5 relative group">
            <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs font-semibold text-[#0e3a64]">
              Select Leave Type<span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <select className="w-full p-4 border border-gray-300 rounded-lg appearance-none text-gray-400 text-sm focus:outline-none focus:border-[#0e3a64] bg-white">
                <option>Select leave type</option>
                <option>Sick Leave</option>
                <option>Casual Leave</option>
                <option>Other</option>
              </select>
              <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none text-gray-400">
                <ChevronDown size={16} />
              </div>
            </div>
          </div>

          {/* Dates Row */}
          <div className="flex gap-4 mb-5">
            <div className="flex-1 relative group">
              <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs font-semibold text-[#0e3a64] z-10">
                From Date<span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input type="text" placeholder="Select date" className="w-full p-4 border border-gray-300 rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#0e3a64]" />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#0e3a64]">
                  <Calendar size={18} />
                </div>
              </div>
            </div>
            <div className="flex-1 relative group">
              <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs font-semibold text-[#0e3a64] z-10">
                To Date<span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input type="text" placeholder="Select date" className="w-full p-4 border border-gray-300 rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#0e3a64]" />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#0e3a64]">
                  <Calendar size={18} />
                </div>
              </div>
            </div>
          </div>

          {/* Reason */}
          <div className="mb-6 relative group">
            <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs font-semibold text-[#0e3a64]">
              Reason<span className="text-red-500">*</span>
            </label>
            <textarea 
              placeholder="Write your reason" 
              className="w-full p-4 border border-gray-300 rounded-lg text-sm h-32 resize-none text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#0e3a64]"
            ></textarea>
          </div>

          {/* Upload Box */}
          <div className="border border-dashed border-[#0FA1FD]/30 rounded-xl p-4 flex flex-col items-center justify-center bg-transparent mb-8 cursor-pointer hover:bg-blue-50 transition-colors py-8">
            <div className="text-[#0e3a64] mb-3">
              <UploadCloud size={32} />
            </div>
            <span className="text-xs font-medium text-black">Upload Doc, DOCs, PDF, RTF</span>
          </div>
        </div>

        {/* Apply Button */}
        <div className="p-4 bg-white sticky bottom-0">
            <button className="w-full bg-[#0e3a64] text-white py-3.5 rounded-lg font-bold text-sm shadow-md active:bg-[#092b4d] transition-colors">
                Apply
            </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fbff] flex flex-col">
      {/* Header */}
      <div className="bg-[#0e3a64] text-white px-4 py-4 flex items-center shadow-md sticky top-0 z-50">
        <button onClick={onBack} className="mr-4 hover:bg-white/20 p-1 rounded-full transition-colors">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-lg font-bold">Apply Leaves</h1>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        
        {/* Stats Row */}
        <div className="grid grid-cols-4 gap-2 mb-6">
          <div className="bg-white p-2 rounded-lg border border-gray-100 shadow-sm flex flex-col items-center justify-center py-3">
            <span className="text-[#0FA1FD] font-bold text-lg">{stats.total}</span>
            <span className="text-gray-500 text-[10px] font-medium mt-1">Total</span>
          </div>
          <div className="bg-white p-2 rounded-lg border border-gray-100 shadow-sm flex flex-col items-center justify-center py-3">
            <span className="text-orange-500 font-bold text-lg">{stats.pending}</span>
            <span className="text-gray-500 text-[10px] font-medium mt-1">Pending</span>
          </div>
          <div className="bg-white p-2 rounded-lg border border-gray-100 shadow-sm flex flex-col items-center justify-center py-3">
            <span className="text-green-600 font-bold text-lg">{stats.approved}</span>
            <span className="text-gray-500 text-[10px] font-medium mt-1">Approved</span>
          </div>
          <div className="bg-white p-2 rounded-lg border border-gray-100 shadow-sm flex flex-col items-center justify-center py-3">
            <span className="text-red-600 font-bold text-lg">{stats.rejected}</span>
            <span className="text-gray-500 text-[10px] font-medium mt-1">Rejected</span>
          </div>
        </div>

        {/* Leave List */}
        <div className="space-y-4">
          {leaves.map((leave) => (
            <div key={leave.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="bg-[#eef8ff] px-4 py-3 border-b border-blue-50">
                <span className="text-xs font-semibold text-gray-700">
                  {leave.startDate} - {leave.endDate}
                </span>
              </div>
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-gray-800 text-sm">{leave.type}</h3>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getStatusColor(leave.status)}`}>
                    {leave.status}
                  </span>
                </div>
                <p className="text-gray-500 text-xs leading-relaxed">
                  {leave.reason}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Add Button */}
      <div className="absolute bottom-6 right-6">
         <button 
           onClick={() => setView('FORM')}
           className="bg-white text-[#0e3a64] px-6 py-2.5 rounded-full font-bold shadow-lg border border-[#0e3a64]/10 flex items-center space-x-2 active:bg-gray-50 transition-colors"
         >
           <Plus size={18} />
           <span>Add</span>
         </button>
      </div>
    </div>
  );
};

export default LeavesPage;