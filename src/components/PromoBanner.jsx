import React from 'react';
import { Gift } from 'lucide-react';

const PromoBanner = () => {
  return (
    <section className="py-12 px-4">
      <div className="container mx-auto">
        <div className="relative rounded-3xl overflow-hidden p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 group">
          
          {/* Background Gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary opacity-90 transition-opacity duration-300"></div>
          
          {/* Glow Effect */}
          <div className="absolute -top-[50%] -left-[20%] w-[500px] h-[500px] bg-white/20 rounded-full blur-[100px] animate-pulse"></div>

          {/* Content */}
          <div className="relative z-10 flex items-center gap-6">
            <div className="hidden md:flex w-20 h-20 rounded-full bg-white/20 items-center justify-center backdrop-blur-md">
              <Gift className="w-10 h-10 text-white" />
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
                Free Delivery on Your First Order
              </h2>
              <p className="text-white/90 text-lg">
                No code required. Just sign up and order.
              </p>
            </div>
          </div>

          {/* CTA */}
          <button 
            onClick={() => console.log("Claimed Offer")}
            className="relative z-10 px-8 py-4 bg-white text-secondary font-bold rounded-full shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            Claim Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;
