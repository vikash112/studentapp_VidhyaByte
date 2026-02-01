import React, { useState } from 'react';
import { ChevronLeft, X, User, Code } from 'lucide-react';

interface AttenderPageProps {
  onBack: () => void;
  onOpenXML: () => void;
}

interface Attender {
  id: string;
  relation: string;
  name: string;
  details: string[];
  imageUrl: string;
  isSelf?: boolean;
}

const AttenderPage: React.FC<AttenderPageProps> = ({ onBack, onOpenXML }) => {
  const [selectedAttender, setSelectedAttender] = useState<Attender | null>(null);

  // Mock data representing the screenshot content
  const attenders: Attender[] = [
    {
      id: '1',
      relation: 'Student',
      name: 'ALANKRIT CHAURASIA',
      details: ['|| • 22339'],
      imageUrl: 'https://images.unsplash.com/photo-1540479859555-17af45c78602?w=150&h=150&fit=crop&q=80', // Child-like avatar
      isSelf: true
    },
    {
      id: '2',
      relation: 'Father',
      name: 'RAJESH KUMAR',
      details: ['ABHAY', '9990114875', 'NA'],
      imageUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&q=80'
    },
    {
      id: '3',
      relation: 'Mother',
      name: 'SHASHI BALA',
      details: ['9555076226', 'NA'],
      imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&q=80'
    },
    {
      id: '4',
      relation: 'CHACHA',
      name: 'Vikash kumar',
      details: ['8920179062', 'vikash12580@gmail.com'],
      imageUrl: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=150&h=150&fit=crop&q=80'
    }
  ];

  return (
    <div className="min-h-screen bg-[#f0f9ff] flex flex-col relative">
      {/* Header */}
      <div className="bg-[#0e3a64] text-white px-4 py-4 flex items-center justify-between shadow-md sticky top-0 z-40">
        <div className="flex items-center">
            <button onClick={onBack} className="mr-4 hover:bg-white/20 p-1 rounded-full transition-colors">
            <ChevronLeft size={24} />
            </button>
            <h1 className="text-lg font-bold">Attender</h1>
        </div>
        <button 
            onClick={onOpenXML}
            className="text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-1.5 rounded-full transition-all"
        >
            <Code size={20} />
        </button>
      </div>

      {/* List Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-10">
        {attenders.map((person) => (
            <div key={person.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                {/* Section Header */}
                <div className="px-4 pt-4 pb-2">
                    <h2 className="text-black font-medium text-base">{person.relation}</h2>
                    <div className="h-px bg-gray-100 w-full mt-2"></div>
                </div>
                
                {/* Card Body */}
                <div className="px-4 pb-4 pt-2 flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        {/* Avatar */}
                        <div className="w-14 h-14 rounded-lg overflow-hidden border border-gray-200 shrink-0">
                             <img src={person.imageUrl} alt={person.name} className="w-full h-full object-cover" />
                        </div>
                        
                        {/* Info */}
                        <div>
                            <h3 className="text-black font-bold text-sm uppercase mb-0.5">{person.name}</h3>
                            <div className="flex flex-col">
                                {person.details.map((line, idx) => (
                                    <span key={idx} className={`text-xs ${line.includes('@') ? 'text-gray-600' : 'text-gray-500'} font-medium`}>
                                        {line}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* QR Code Button */}
                    <button 
                        onClick={() => setSelectedAttender(person)}
                        className="p-1 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                         {/* Placeholder QR Code Image */}
                         <img 
                            src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${person.id}`} 
                            alt="QR" 
                            className="w-10 h-10 opacity-70"
                         />
                    </button>
                </div>
            </div>
        ))}
      </div>

      {/* QR MODAL */}
      {selectedAttender && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm animate-fade-in">
            <div className="relative w-full max-w-sm">
                
                {/* Close Button (Outside Top Right) */}
                <button 
                    onClick={() => setSelectedAttender(null)}
                    className="absolute -top-12 right-0 bg-white text-gray-500 rounded-full p-2 shadow-lg hover:bg-gray-100 hover:text-red-500 transition-colors z-50"
                >
                    <X size={20} />
                </button>

                {/* Modal Card */}
                <div className="bg-white rounded-2xl shadow-2xl p-8 flex flex-col items-center animate-scale-up">
                    <h3 className="text-gray-800 font-medium text-base mb-6">Scan the QR code to authorise</h3>
                    
                    {/* Large QR Code */}
                    <div className="w-56 h-56 mb-6">
                        <img 
                            src={`https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${selectedAttender.name}`} 
                            alt="Large QR" 
                            className="w-full h-full"
                        />
                    </div>

                    <h2 className="text-black font-bold text-lg text-center mb-2 uppercase">
                        {selectedAttender.name}
                    </h2>

                    {selectedAttender.isSelf && (
                        <div className="border border-[#06b6d4] text-[#06b6d4] px-3 py-0.5 rounded text-xs font-medium lowercase">
                            self
                        </div>
                    )}
                </div>
            </div>
        </div>
      )}

    </div>
  );
};

export default AttenderPage;