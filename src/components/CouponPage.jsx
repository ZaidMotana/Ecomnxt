import React, { useState } from 'react';
import { Ticket, Copy, Check } from 'lucide-react';

const CouponPage = () => {
  const [copiedId, setCopiedId] = useState(null);

  const coupons = [
    {
      id: 1,
      code: 'WELCOME50',
      discount: '50% OFF',
      desc: 'Get 50% off on your first order',
      minPurchase: 'Min purchase ₹200',
      validity: 'Valid until 31 Dec 2024',
      color: 'from-blue-600 to-blue-400'
    },
    {
      id: 2,
      code: 'FOODIE20',
      discount: '20% OFF',
      desc: 'Flat 20% off on all food items',
      minPurchase: 'Min purchase ₹500',
      validity: 'Valid until 30 Jun 2024',
      color: 'from-[#f72585] to-[#b5179e]'
    },
    {
      id: 3,
      code: 'FREEDEL',
      discount: 'Free Delivery',
      desc: 'Free delivery on orders above ₹1000',
      minPurchase: 'Min purchase ₹1000',
      validity: 'Valid until 31 Mar 2024',
      color: 'from-emerald-500 to-emerald-300'
    }
  ];

  const handleCopy = (code, id) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-24 pb-12 px-4 md:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Coupons & Offers</h1>
          <p className="text-gray-400">Best deals for you</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {coupons.map((coupon) => (
            <div 
              key={coupon.id}
              className="relative bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 transition-all group"
            >
              {/* Left Side Decoration */}
              <div className={`absolute left-0 top-0 bottom-0 w-2 bg-gradient-to-b ${coupon.color}`}></div>
              
              <div className="p-5 pl-7 flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <h3 className={`text-2xl font-black bg-gradient-to-r ${coupon.color} bg-clip-text text-transparent`}>
                    {coupon.discount}
                  </h3>
                  <p className="text-white font-medium">{coupon.desc}</p>
                  <div className="flex flex-wrap gap-3 text-xs text-gray-400 mt-2">
                    <span className="bg-black/30 px-2 py-1 rounded">{coupon.minPurchase}</span>
                    <span>{coupon.validity}</span>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-3">
                  <div className="bg-white/10 border border-white/10 border-dashed rounded-lg px-3 py-1 text-white font-mono tracking-wider">
                    {coupon.code}
                  </div>
                  <button 
                    onClick={() => handleCopy(coupon.code, coupon.id)}
                    className="flex items-center gap-2 text-sm font-medium text-[#f72585] hover:text-white transition-colors"
                  >
                    {copiedId === coupon.id ? (
                      <>
                        <Check size={16} />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy size={16} />
                        Copy Code
                      </>
                    )}
                  </button>
                </div>
              </div>
              
              {/* Circles for ticket effect */}
              <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-[#0a0a0a] rounded-full"></div>
              <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-[#0a0a0a] rounded-full"></div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default CouponPage;
