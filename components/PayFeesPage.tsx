import React, { useState } from 'react';
import { ChevronLeft, ChevronDown, CheckSquare, Square, Info, X } from 'lucide-react';

interface PayFeesPageProps {
  onBack: () => void;
  onNavigateToPayment: (amount: number) => void;
}

const PayFeesPage: React.FC<PayFeesPageProps> = ({ onBack, onNavigateToPayment }) => {
  const [selectedMonths, setSelectedMonths] = useState<number[]>([1, 2]); 
  
  // Dialog States
  const [showFeeBreakdownModal, setShowFeeBreakdownModal] = useState(false);
  const [showDisclaimerModal, setShowDisclaimerModal] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const unpaidInstallments = [
    { id: 1, month: 'Jan (25-26)', shortMonth: 'JAN-26', date: '01 Jan 2026', amount: 4220 },
    { id: 2, month: 'Feb (25-26)', shortMonth: 'FEB-26', date: '01 Feb 2026', amount: 4220 },
    { id: 3, month: 'Mar (25-26)', shortMonth: 'MAR-26', date: '01 Mar 2026', amount: 4220 },
  ];

  const paidInstallments = [
    { id: 4, month: 'Sep (25-26)', date: '01-09-2025', amount: 4420 },
    { id: 5, month: '01-04-2025', date: '01-04-2025', amount: 4000 },
    { id: 6, month: 'Dec (25-26)', date: '01-12-2025', amount: 4220 },
    { id: 7, month: 'June (25-26)', date: '01-06-2025', amount: 4220 },
    { id: 8, month: 'Aug (25-26)', date: '01-08-2025', amount: 4420 },
  ];

  const toggleMonth = (id: number) => {
    if (selectedMonths.includes(id)) {
      setSelectedMonths(selectedMonths.filter(m => m !== id));
    } else {
      setSelectedMonths([...selectedMonths, id]);
    }
  };

  const totalDue = unpaidInstallments
    .filter(inst => selectedMonths.includes(inst.id))
    .reduce((sum, inst) => sum + inst.amount, 0);

  // Fee Breakdown Logic
  const baseBreakdown = [
    { name: 'SMART LAB/I.T.C.', amount: 200 },
    { name: 'Medical Insurance Fee', amount: 50 },
    { name: 'TUITION FEE', amount: 3620 },
    { name: 'DEVELOPMENT FEE', amount: 350 },
  ];

  const multiplier = totalDue > 0 ? totalDue / 4220 : 0; 
  
  const selectedMonthLabels = unpaidInstallments
    .filter(inst => selectedMonths.includes(inst.id))
    .map(inst => inst.shortMonth)
    .join(', ');

  const handleContinue = () => {
    if (agreed) {
        setShowDisclaimerModal(false);
        onNavigateToPayment(totalDue);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fbff] flex flex-col relative">
      {/* Header */}
      <div className="bg-[#0FA1FD] text-white px-4 py-4 flex items-center shadow-md sticky top-0 z-40">
        <button onClick={onBack} className="mr-4 hover:bg-white/20 p-1 rounded-full transition-colors">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-lg font-bold">Pay Fees</h1>
      </div>

      <div className="flex-1 overflow-y-auto p-4 pb-24">
        
        {/* Fee Payment Section */}
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-black font-bold text-base">Fee Payment</h2>
            <div className="bg-white border border-gray-200 rounded-lg px-3 py-1.5 flex items-center space-x-2 shadow-sm">
                <div className="text-xs text-gray-500 flex flex-col">
                    <span className="text-[9px] uppercase tracking-wider">Session</span>
                    <span className="font-bold text-gray-800">2025-26</span>
                </div>
                <ChevronDown size={14} className="text-gray-400" />
            </div>
        </div>

        {/* Due Fee Card */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6 shadow-sm">
            <span className="text-red-400 text-xs font-medium mb-3 block">Due Fee</span>
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center border border-blue-100 text-[#0e3a64]">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="2" y="5" width="20" height="14" rx="2" />
                            <line x1="2" y1="10" x2="22" y2="10" />
                        </svg>
                    </div>
                    <span className="text-2xl font-bold text-black">₹ {totalDue} <Info size={14} className="inline text-gray-400 ml-1" /></span>
                </div>
                <button 
                  onClick={() => totalDue > 0 && setShowDisclaimerModal(true)}
                  className={`bg-[#0e3a64] text-white px-6 py-2.5 rounded-lg font-bold text-sm shadow-md active:bg-[#092b4d] transition-colors ${totalDue === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                    Pay Now
                </button>
            </div>
        </div>

        {/* Unpaid Installments */}
        <h3 className="text-red-400 font-bold text-sm mb-3">Unpaid Installments</h3>
        <div className="space-y-3 mb-6">
            {unpaidInstallments.map(inst => (
                <div 
                    key={inst.id}
                    className={`bg-white border rounded-xl p-4 flex flex-col transition-all ${
                        selectedMonths.includes(inst.id) ? 'border-red-100 shadow-sm' : 'border-gray-100'
                    }`}
                >
                    <div className="flex justify-between items-start mb-2">
                        <div 
                          className="flex items-center space-x-3 cursor-pointer"
                          onClick={() => toggleMonth(inst.id)}
                        >
                            <div className={`text-[#0FA1FD]`}>
                                {selectedMonths.includes(inst.id) ? <CheckSquare size={20} /> : <Square size={20} className="text-gray-300" />}
                            </div>
                            <span className="font-bold text-gray-800 text-sm">{inst.month}</span>
                        </div>
                        <span className="text-[#0FA1FD] font-bold text-base">₹ {inst.amount}</span>
                    </div>
                    <div className="flex justify-between items-center pl-8">
                        <span className="text-red-400 text-xs font-medium">Date: {inst.date}</span>
                        <button 
                          onClick={() => {
                             if(selectedMonths.includes(inst.id)) {
                                 setShowFeeBreakdownModal(true);
                             }
                          }}
                          className="text-xs text-gray-800 font-medium flex items-center hover:text-[#0FA1FD]"
                        >
                            Fee Details <span className="text-[10px] ml-0.5">&gt;&gt;</span>
                        </button>
                    </div>
                </div>
            ))}
        </div>

        {/* Paid Installments */}
        <h3 className="text-green-600 font-bold text-sm mb-3">Paid Installments</h3>
        <div className="space-y-3">
            {paidInstallments.map(inst => (
                <div key={inst.id} className="bg-white border border-green-50 rounded-xl p-4 flex flex-col">
                    <div className="flex justify-between items-start mb-2">
                        <span className="font-bold text-gray-800 text-sm">{inst.month}</span>
                        <span className="text-[#0FA1FD] font-bold text-base">₹ {inst.amount}</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-green-600 text-xs font-medium">Date: {inst.date}</span>
                        <span className="text-xs text-green-600 font-medium">Fee Status: Paid</span>
                    </div>
                </div>
            ))}
        </div>
      </div>

      {/* 1. FEE BREAKDOWN MODAL */}
      {showFeeBreakdownModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" onClick={() => setShowFeeBreakdownModal(false)}></div>
          <div className="bg-white w-full max-w-sm rounded-xl shadow-2xl overflow-hidden relative z-10 animate-scale-up">
            <div className="p-5 max-h-[60vh] overflow-y-auto">
                <div className="space-y-4">
                  {baseBreakdown.map((item, idx) => (
                     <div key={idx} className="border-b border-gray-100 pb-3 last:border-0 last:pb-0">
                        <div className="flex justify-between items-start mb-1.5">
                            <span className="text-xs font-bold text-gray-800 uppercase tracking-wide">{item.name}</span>
                            <span className="text-[10px] text-gray-400 font-semibold">{selectedMonthLabels || 'N/A'}</span>
                        </div>
                        <span className="text-[#0FA1FD] text-sm font-semibold">
                          Total fee : {(item.amount * multiplier).toFixed(2)}
                        </span>
                     </div>
                  ))}
                </div>
                <div className="mt-6 bg-red-50 rounded-lg p-3 flex justify-between items-center border border-red-100">
                    <span className="text-gray-900 font-bold text-sm">Sub Total</span>
                    <span className="text-red-500 font-bold text-base">₹ {totalDue}</span>
                </div>
            </div>
            <div className="p-4 bg-gray-50 border-t border-gray-100">
                 <div className="bg-[#e0f7fa] rounded-lg p-3.5 flex justify-between items-center mb-4 text-[#006064]">
                     <span className="font-bold text-sm">Total Payable Amount</span>
                     <span className="font-bold text-base">₹ {totalDue}</span>
                 </div>
                 <button onClick={() => setShowFeeBreakdownModal(false)} className="w-full bg-[#1e40af] text-white py-3.5 rounded-lg font-bold text-sm shadow-lg">
                    Select
                 </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. DISCLAIMER MODAL */}
      {showDisclaimerModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-6">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" onClick={() => setShowDisclaimerModal(false)}></div>
            <div className="bg-white w-full max-w-sm rounded-xl shadow-2xl relative z-10 p-6 animate-scale-up">
                <button 
                  onClick={() => setShowDisclaimerModal(false)}
                  className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 bg-gray-100 rounded-full p-1"
                >
                    <X size={16} />
                </button>
                
                <h3 className="text-red-500 font-bold text-base mb-4">Disclaimer</h3>
                
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                    Kindly read the <button onClick={() => setShowTermsModal(true)} className="text-[#0e3a64] font-bold underline">Terms & Conditions</button> for payment of fee before proceeding to make the payment. Clicking on agree will imply your acceptance of these Terms and Conditions.
                </p>

                <div className="flex space-x-6 mb-6">
                    <button onClick={() => setAgreed(false)} className="flex items-center space-x-2">
                        <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${!agreed ? 'border-[#0e3a64]' : 'border-gray-300'}`}>
                            {!agreed && <div className="w-3 h-3 rounded-full bg-[#0e3a64]"></div>}
                        </div>
                        <span className="text-sm font-medium text-gray-700">Disagree</span>
                    </button>
                    <button onClick={() => setAgreed(true)} className="flex items-center space-x-2">
                        <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${agreed ? 'border-[#0e3a64]' : 'border-gray-300'}`}>
                            {agreed && <div className="w-3 h-3 rounded-full bg-[#0e3a64]"></div>}
                        </div>
                        <span className="text-sm font-medium text-gray-700">Agree</span>
                    </button>
                </div>

                <button 
                    onClick={handleContinue}
                    className={`w-full py-3 rounded-lg font-bold text-sm text-white transition-colors shadow-md ${agreed ? 'bg-[#0e3a64] hover:bg-[#092b4d]' : 'bg-gray-300 cursor-not-allowed'}`}
                    disabled={!agreed}
                >
                    Continue
                </button>
            </div>
        </div>
      )}

      {/* 3. TERMS MODAL (Stacked on top of disclaimer) */}
      {showTermsModal && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-6">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" onClick={() => setShowTermsModal(false)}></div>
            <div className="bg-white w-full max-w-sm rounded-xl shadow-2xl relative z-10 max-h-[80vh] flex flex-col animate-scale-up">
                <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                    <h3 className="font-bold text-lg text-black">Terms & Conditions</h3>
                    <button 
                        onClick={() => setShowTermsModal(false)}
                        className="text-gray-400 hover:text-gray-600 bg-gray-100 rounded-full p-1"
                    >
                        <X size={16} />
                    </button>
                </div>
                
                <div className="p-6 overflow-y-auto">
                    <ul className="list-disc pl-4 space-y-4 text-sm text-gray-700 leading-relaxed">
                        <li>
                            Any reason or any clause of Little Flowers Public Sr. Secondary School.
                        </li>
                        <li>
                            The transaction charges for the Debit Card would be- Debit Card below 2000- 0.60% & Debit Card above 2000- 0.80%
                        </li>
                        <li>
                            The transaction charges for the Credit Card would be 0.85% & for Corporate Card...
                        </li>
                    </ul>
                </div>
            </div>
          </div>
      )}

    </div>
  );
};

export default PayFeesPage;