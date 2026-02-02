import React from 'react';
import { Share2, Copy } from 'lucide-react';

const ReferEarnPage = () => {
  const code = "ECOM123";

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-24 pb-12 px-4 md:px-8 text-white">
      <div className="max-w-md mx-auto text-center space-y-8">
        <h1 className="text-3xl font-bold">Refer & Earn</h1>
        
        <div className="bg-gradient-to-br from-[#3f37c9]/20 to-[#f72585]/20 border border-white/10 rounded-3xl p-8 space-y-6">
          <div className="w-20 h-20 mx-auto rounded-full bg-white/10 flex items-center justify-center">
            <Share2 className="w-10 h-10 text-white" />
          </div>
          
          <div className="space-y-2">
            <h2 className="text-xl font-bold">Invite your friends</h2>
            <p className="text-gray-400 text-sm">
              Share your code with friends and earn ₹50 when they place their first order.
            </p>
          </div>

          <div className="bg-black/40 rounded-xl p-4 flex items-center justify-between border border-white/10">
            <span className="font-mono text-lg tracking-wider">{code}</span>
            <button 
              onClick={() => navigator.clipboard.writeText(code)}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors text-[#f72585]"
            >
              <Copy size={20} />
            </button>
          </div>

          <button className="w-full py-3 rounded-xl bg-[#3f37c9] text-white font-bold hover:bg-[#3f37c9]/80 transition-colors">
            Share Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReferEarnPage;
