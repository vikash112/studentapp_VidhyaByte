import React, { useState } from 'react';
import { ChevronLeft, Bus, Phone, Navigation, MapPin, User, Gauge, AlertTriangle, Settings, X, Code } from 'lucide-react';

interface TransportPageProps {
  onBack: () => void;
  onOpenXML: () => void;
}

const TransportPage: React.FC<TransportPageProps> = ({ onBack, onOpenXML }) => {
  const [showChangeStopModal, setShowChangeStopModal] = useState(false);

  return (
    <div className="min-h-screen bg-[#f8fbff] flex flex-col relative">
      {/* Header */}
      <div className="bg-[#0e3a64] text-white px-4 py-4 flex items-center justify-between shadow-md sticky top-0 z-50">
        <div className="flex items-center">
            <button onClick={onBack} className="mr-4 hover:bg-white/20 p-1 rounded-full transition-colors">
            <ChevronLeft size={24} />
            </button>
            <h1 className="text-lg font-bold">Transport</h1>
        </div>
        <button 
            onClick={onOpenXML}
            className="text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-1.5 rounded-full transition-all"
        >
            <Code size={20} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto pb-24">
        
        {/* Map Section */}
        <div className="h-64 relative bg-gray-200 overflow-hidden group">
            {/* Mock Map Background */}
            <div className="absolute inset-0 opacity-30" style={{
                backgroundImage: 'radial-gradient(#cbd5e1 2px, transparent 2px)',
                backgroundSize: '20px 20px'
            }}></div>
            
            {/* Roads (CSS shapes) */}
            <div className="absolute top-1/2 left-0 w-full h-4 bg-white transform -translate-y-1/2"></div>
            <div className="absolute top-0 left-1/2 h-full w-4 bg-white transform -translate-x-1/2"></div>
            
            {/* Route Line (SVG) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <path d="M 50 150 Q 150 150 200 100 T 350 50" fill="none" stroke="#0FA1FD" strokeWidth="4" strokeDasharray="8 4" className="animate-pulse" />
            </svg>

            {/* Bus Marker */}
            <div className="absolute top-[90px] left-[190px] transform -translate-x-1/2 -translate-y-1/2 z-10">
                <div className="bg-[#0e3a64] text-white p-2 rounded-full shadow-lg border-2 border-white relative">
                    <Bus size={20} />
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border border-white"></div>
                </div>
                <div className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-[10px] font-bold text-center mt-1 shadow-sm whitespace-nowrap">
                    Arriving in 5m
                </div>
            </div>

            {/* Home Marker */}
            <div className="absolute top-[40px] left-[340px] transform -translate-x-1/2 -translate-y-1/2 z-10">
                 <div className="bg-red-500 text-white p-1.5 rounded-full shadow-lg border-2 border-white">
                    <MapPin size={16} />
                </div>
            </div>

            {/* Live Badge */}
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full shadow-sm flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                </span>
                <span className="text-xs font-bold text-gray-800">Live Tracking</span>
            </div>
        </div>

        <div className="p-4 -mt-4 relative z-10">
            {/* Route Card */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-4">
                <div className="flex justify-between items-start mb-3">
                    <div>
                        <h2 className="text-lg font-bold text-[#0e3a64]">Route 12 - Morning</h2>
                        <p className="text-xs text-gray-500">Vasant Kunj to School</p>
                    </div>
                    <button 
                        onClick={() => setShowChangeStopModal(true)}
                        className="text-[#0FA1FD] text-xs font-bold border border-[#0FA1FD] px-3 py-1.5 rounded-lg hover:bg-blue-50 transition-colors flex items-center gap-1"
                    >
                        <Settings size={12} />
                        Change Stop
                    </button>
                </div>
                
                <div className="flex items-center gap-3 bg-blue-50 p-3 rounded-lg border border-blue-100">
                    <div className="bg-[#0FA1FD] text-white p-2 rounded-full">
                        <Navigation size={18} />
                    </div>
                    <div>
                        <span className="text-[10px] text-gray-500 font-bold uppercase">Current Stop</span>
                        <p className="text-sm font-bold text-gray-900">Sector B, Pocket 1</p>
                    </div>
                </div>
            </div>

            {/* Bus & Driver Details */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-4">
                <h3 className="font-bold text-gray-900 text-sm mb-4 flex items-center gap-2">
                    <User size={16} className="text-[#0e3a64]" />
                    Driver & Bus Details
                </h3>

                <div className="flex items-center gap-4 mb-6">
                    <img 
                        src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=100&h=100&fit=crop&q=80" 
                        alt="Driver" 
                        className="w-16 h-16 rounded-full object-cover border-2 border-gray-100"
                    />
                    <div>
                        <h4 className="font-bold text-gray-900">Ramesh Singh</h4>
                        <p className="text-xs text-gray-500 mb-1">Driver</p>
                        <div className="flex items-center gap-1 text-[#0e3a64] font-bold text-xs bg-gray-100 px-2 py-0.5 rounded w-fit">
                            <Phone size={10} /> 98765 43210
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                        <span className="text-gray-500 text-[10px] font-bold uppercase block mb-1">Bus Number</span>
                        <span className="text-gray-900 font-bold text-sm">DL 1PC 2024</span>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                        <span className="text-gray-500 text-[10px] font-bold uppercase block mb-1">Bus Condition</span>
                        <span className="text-green-600 font-bold text-sm flex items-center gap-1">
                            <span className="w-2 h-2 rounded-full bg-green-500"></span> Excellent
                        </span>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                        <span className="text-gray-500 text-[10px] font-bold uppercase block mb-1 flex items-center gap-1">
                             Max Speed <Gauge size={10} />
                        </span>
                        <span className="text-gray-900 font-bold text-sm">40 km/h</span>
                    </div>
                     <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                        <span className="text-gray-500 text-[10px] font-bold uppercase block mb-1">Pickup Time</span>
                        <span className="text-gray-900 font-bold text-sm">07:10 AM</span>
                    </div>
                </div>
            </div>

            {/* SOS / Emergency */}
            <div className="bg-red-50 rounded-xl shadow-sm border border-red-100 p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                     <div className="bg-red-100 p-2.5 rounded-full text-red-600">
                         <AlertTriangle size={24} />
                     </div>
                     <div>
                         <h3 className="font-bold text-red-700 text-sm">Emergency SOS</h3>
                         <p className="text-xs text-red-500">Transport In-charge</p>
                     </div>
                </div>
                <button className="bg-red-600 text-white p-2.5 rounded-lg shadow-md hover:bg-red-700 transition-colors">
                    <Phone size={20} />
                </button>
            </div>

        </div>
      </div>

      {/* Change Stop Modal */}
      {showChangeStopModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
             <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]" onClick={() => setShowChangeStopModal(false)}></div>
             <div className="bg-white w-full max-w-sm rounded-xl shadow-2xl relative z-10 animate-scale-up">
                 <div className="p-5">
                     <div className="flex justify-between items-center mb-4">
                         <h3 className="font-bold text-lg text-gray-900">Change Stop Request</h3>
                         <button onClick={() => setShowChangeStopModal(false)}><X size={20} className="text-gray-400" /></button>
                     </div>
                     
                     <div className="space-y-4 mb-6">
                         <div>
                             <label className="text-xs font-bold text-[#0e3a64] block mb-1.5">New Pickup Point</label>
                             <select className="w-full p-3 border border-gray-300 rounded-lg text-sm text-gray-700 focus:outline-none focus:border-[#0e3a64]">
                                 <option>Select stop...</option>
                                 <option>Sector A, Main Gate</option>
                                 <option>Sector C, Market</option>
                                 <option>Vasant Vihar Depot</option>
                             </select>
                         </div>
                         <div>
                             <label className="text-xs font-bold text-[#0e3a64] block mb-1.5">Reason</label>
                             <textarea rows={3} className="w-full p-3 border border-gray-300 rounded-lg text-sm text-gray-700 focus:outline-none focus:border-[#0e3a64] resize-none" placeholder="Reason for change..."></textarea>
                         </div>
                     </div>

                     <button onClick={() => setShowChangeStopModal(false)} className="w-full bg-[#0e3a64] text-white py-3 rounded-lg font-bold text-sm">
                         Submit Request
                     </button>
                 </div>
             </div>
        </div>
      )}
    </div>
  );
};

export default TransportPage;