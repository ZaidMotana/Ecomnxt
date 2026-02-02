import React from 'react';
import { Award, Gift } from 'lucide-react';

const LoyaltyPointsPage = ({ user }) => {
  const points = user?.loyaltyPoints || 0;

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-24 pb-12 px-4 md:px-8 text-white">
      <div className="max-w-2xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold">Loyalty Points</h1>
        
        <div className="bg-[#1a1a1a] border border-[#ffd700]/30 rounded-3xl p-8 flex flex-col items-center justify-center text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[#ffd700]/5"></div>
          <Award className="w-16 h-16 mb-4 text-[#ffd700]" />
          <p className="text-gray-400 font-medium mb-1 z-10">Available Points</p>
          <h2 className="text-5xl font-bold text-[#ffd700] z-10">{points}</h2>
          <button className="mt-6 px-6 py-2 rounded-full bg-[#ffd700] text-black font-bold text-sm hover:bg-[#ffe033] transition-colors z-10">
            Convert to Wallet Money
          </button>
        </div>

        <div className="space-y-4">
          <h3 className="font-bold text-lg">History</h3>
          <div className="text-center py-10 text-gray-500 bg-white/5 rounded-2xl">
            No history available
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoyaltyPointsPage;
