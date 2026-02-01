import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronDown, Upload, X } from 'lucide-react';

interface ComposeMailPageProps {
  onBack: () => void;
}

const ComposeMailPage: React.FC<ComposeMailPageProps> = ({ onBack }) => {
  const [communicationType, setCommunicationType] = useState('');
  const [recipient, setRecipient] = useState('');
  
  const [isCommTypeOpen, setIsCommTypeOpen] = useState(false);
  const [isRecipientOpen, setIsRecipientOpen] = useState(false);

  const commTypeRef = useRef<HTMLDivElement>(null);
  const recipientRef = useRef<HTMLDivElement>(null);

  const commTypes = [
    "Complaint",
    "Suggestion",
    "Others",
    "Notice / Information",
    "Result",
    "Activity",
    "H.Y. EXAM QUESTION PAPER",
    "MOCK TEST",
    "PRE BOARD - I EXAMINATION"
  ];

  const recipients = [
    "VICE PRINCIPAL",
    "CLASS INCHARGE",
    "FEES HELP LINE",
    "ADMISSION HELPLINE",
    "INSURANCE HELP LINE",
    "Class Teacher",
    "Principal",
    "Subject Teacher"
  ];

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (commTypeRef.current && !commTypeRef.current.contains(event.target as Node)) {
        setIsCommTypeOpen(false);
      }
      if (recipientRef.current && !recipientRef.current.contains(event.target as Node)) {
        setIsRecipientOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="bg-[#0e3a64] text-white px-4 py-4 flex items-center shadow-md sticky top-0 z-50">
        <button onClick={onBack} className="mr-4 hover:bg-white/20 p-1 rounded-full transition-colors">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-lg font-bold">Compose</h1>
      </div>

      <div className="flex-1 overflow-y-auto p-5 pb-24">
        <form className="space-y-6">
            
            {/* Communication Type */}
            <div className="relative group" ref={commTypeRef}>
                <label className="absolute -top-2.5 left-2 bg-white px-1 text-xs font-semibold text-[#0e3a64] z-10">
                    Communication Type<span className="text-red-500">*</span>
                </label>
                <div 
                    className="relative w-full p-3.5 border border-gray-300 rounded-lg bg-white cursor-pointer flex items-center justify-between"
                    onClick={() => {
                        setIsCommTypeOpen(!isCommTypeOpen);
                        setIsRecipientOpen(false);
                    }}
                >
                    <span className={`text-sm ${communicationType ? 'text-gray-800' : 'text-gray-400'}`}>
                        {communicationType || "Select communication type"}
                    </span>
                    <ChevronDown size={16} className={`text-gray-400 transition-transform ${isCommTypeOpen ? 'rotate-180' : ''}`} />
                </div>
                
                {/* Custom Dropdown List */}
                {isCommTypeOpen && (
                    <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-100 rounded-lg shadow-xl z-30 max-h-60 overflow-y-auto">
                        {commTypes.map((type) => (
                            <div 
                                key={type}
                                onClick={() => {
                                    setCommunicationType(type);
                                    setIsCommTypeOpen(false);
                                }}
                                className="px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 cursor-pointer border-b border-gray-50 last:border-0"
                            >
                                {type}
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* To */}
            <div className="relative group" ref={recipientRef}>
                <label className="absolute -top-2.5 left-2 bg-white px-1 text-xs font-semibold text-[#0e3a64] z-10">
                    To<span className="text-red-500">*</span>
                </label>
                <div 
                    className="relative w-full p-3.5 border border-gray-300 rounded-lg bg-white cursor-pointer flex items-center justify-between"
                    onClick={() => {
                        setIsRecipientOpen(!isRecipientOpen);
                        setIsCommTypeOpen(false);
                    }}
                >
                    <span className={`text-sm ${recipient ? 'text-gray-800' : 'text-gray-400'}`}>
                        {recipient || "Select recipients"}
                    </span>
                    <ChevronDown size={16} className={`text-gray-400 transition-transform ${isRecipientOpen ? 'rotate-180' : ''}`} />
                </div>

                {/* Custom Dropdown List */}
                {isRecipientOpen && (
                    <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-100 rounded-lg shadow-xl z-30 max-h-60 overflow-y-auto">
                        {recipients.map((item) => (
                            <div 
                                key={item}
                                onClick={() => {
                                    setRecipient(item);
                                    setIsRecipientOpen(false);
                                }}
                                className="px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 cursor-pointer border-b border-gray-50 last:border-0 font-medium"
                            >
                                {item}
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Subject */}
            <div className="relative group">
                <label className="absolute -top-2.5 left-2 bg-white px-1 text-xs font-semibold text-[#0e3a64]">
                    Subject <span className="text-red-500">*</span>
                </label>
                <input 
                    type="text" 
                    placeholder="Enter subject" 
                    className="w-full p-3.5 border border-gray-300 rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#0e3a64]" 
                />
            </div>

            {/* Message */}
            <div className="relative group">
                <label className="absolute -top-2.5 left-2 bg-white px-1 text-xs font-semibold text-[#0e3a64]">
                    Message <span className="text-red-500">*</span>
                </label>
                <textarea 
                    placeholder="Compose your message" 
                    rows={6}
                    className="w-full p-3.5 border border-gray-300 rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#0e3a64] resize-none" 
                ></textarea>
            </div>

            {/* Upload Attachments */}
            <div className="border border-dashed border-gray-300 rounded-xl p-6 flex flex-col items-center justify-center bg-gray-50/50 cursor-pointer hover:bg-gray-100 transition-colors">
                <div className="text-gray-500 mb-2">
                    <Upload size={24} />
                </div>
                <span className="text-sm font-bold text-gray-900">Upload</span>
                <span className="text-sm font-bold text-gray-900">Attachments</span>
            </div>

        </form>
      </div>

      {/* Send Button */}
      <div className="p-4 bg-white border-t border-gray-100 sticky bottom-0">
          <button className="w-full bg-[#1e5faf] text-white py-3.5 rounded-lg font-bold text-base shadow-md hover:bg-[#164e96] active:bg-[#0e3a64] transition-colors">
              Send
          </button>
      </div>
    </div>
  );
};

export default ComposeMailPage;