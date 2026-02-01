import React from 'react';
import { ChevronLeft, AlertCircle } from 'lucide-react';
import { User } from '../types';

interface PaymentDetailsPageProps {
  onBack: () => void;
  user: User;
  amount: number;
}

const PaymentDetailsPage: React.FC<PaymentDetailsPageProps> = ({ onBack, user, amount }) => {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="bg-[#0e3a64] text-white px-4 py-4 flex items-center shadow-md sticky top-0 z-50">
        <button onClick={onBack} className="mr-4 hover:bg-white/20 p-1 rounded-full transition-colors">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-lg font-bold">Payment Details</h1>
      </div>

      <div className="flex-1 overflow-y-auto p-5 pb-24">
        
        {/* Instructions Card */}
        <div className="border border-gray-200 rounded-lg p-4 mb-6 shadow-sm">
            <h3 className="font-bold text-gray-800 text-sm mb-3">Instructions</h3>
            <div className="text-center mb-2">
                <h4 className="text-red-600 font-bold text-lg mb-1">Online Fees Payment</h4>
                <h4 className="text-red-600 font-bold text-lg">(T&C):</h4>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed text-center">
                "Transaction fee charges would not be refunded/ reversed under any circumstances for any refund/ cancellation..."
            </p>
        </div>

        {/* Form Fields */}
        <form className="space-y-5">
            {/* Name */}
            <div>
                <label className="block text-xs font-semibold text-red-500 mb-1 ml-1">Name *</label>
                <input 
                    type="text" 
                    defaultValue={user.name}
                    className="w-full p-3 border border-gray-300 rounded-lg text-sm text-gray-800 font-medium focus:outline-none focus:border-[#0FA1FD] focus:ring-1 focus:ring-[#0FA1FD]"
                />
            </div>

            {/* Email */}
            <div>
                <label className="block text-xs font-semibold text-red-500 mb-1 ml-1">Email *</label>
                <input 
                    type="email" 
                    placeholder="Enter email address"
                    className="w-full p-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-[#0FA1FD] focus:ring-1 focus:ring-[#0FA1FD]"
                />
            </div>

            <div className="flex items-center space-x-1">
                <AlertCircle size={14} className="text-red-500" />
                <span className="text-xs text-red-500 font-medium">Required</span>
            </div>

            {/* Mobile */}
            <div>
                <label className="block text-xs font-semibold text-red-500 mb-1 ml-1">Mobile *</label>
                <input 
                    type="tel" 
                    defaultValue="9990114875"
                    className="w-full p-3 border border-gray-300 rounded-lg text-sm text-gray-800 font-medium focus:outline-none focus:border-[#0FA1FD] focus:ring-1 focus:ring-[#0FA1FD]"
                />
            </div>

            {/* Billing Address */}
            <div>
                <label className="block text-xs font-semibold text-red-500 mb-1 ml-1">Billing Address *</label>
                <textarea 
                    defaultValue="VAJI PARK SHAHDRARA DELHI DELHI INDIA 110032"
                    rows={2}
                    className="w-full p-3 border border-gray-300 rounded-lg text-sm text-gray-800 font-medium focus:outline-none focus:border-[#0FA1FD] focus:ring-1 focus:ring-[#0FA1FD] resize-none"
                ></textarea>
            </div>

            {/* Pincode */}
            <div>
                <label className="block text-xs font-semibold text-red-500 mb-1 ml-1">Pincode *</label>
                <input 
                    type="text" 
                    defaultValue="110032"
                    className="w-full p-3 border border-gray-300 rounded-lg text-sm text-gray-800 font-medium focus:outline-none focus:border-[#0FA1FD] focus:ring-1 focus:ring-[#0FA1FD]"
                />
            </div>
        </form>
      </div>

      {/* Bottom Button */}
      <div className="p-4 bg-white border-t border-gray-100 sticky bottom-0">
          <button className="w-full bg-[#1e5faf] text-white py-3.5 rounded-lg font-bold text-base shadow-md hover:bg-[#164e96] active:bg-[#0e3a64] transition-colors">
              Pay Now
          </button>
      </div>
    </div>
  );
};

export default PaymentDetailsPage;