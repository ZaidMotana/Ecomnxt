import React, { useState } from 'react';
import { Upload, MapPin, Globe, Clock, Tag, Image as ImageIcon } from 'lucide-react';

const JoinSellerPage = ({ showToast }) => {
  const [activeLang, setActiveLang] = useState('English');
  const [formData, setFormData] = useState({
    storeName: '',
    storeAddress: '',
    vatTax: '',
    deliveryTime: '',
    zone: 'India',
    moduleType: 'Grocery'
  });

  const handleSubmit = () => {
    // In a real app, validation and API call here
    if (showToast) {
      showToast('Store registration request submitted successfully!', 'success');
    }
  };

  const languages = ['English', 'Arabic العربية', 'Swahili - Kiswahili'];

  return (
    <div className="min-h-screen bg-gray-950 pt-24 pb-12 px-4 md:px-6">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl md:text-4xl font-bold text-white">Join as Store</h1>
          <p className="text-gray-400">Expand your business with EcommNxt</p>
        </div>

        {/* Form Container */}
        <div className="bg-gray-900 border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
          
          {/* Language Tabs */}
          <div className="flex border-b border-white/10 overflow-x-auto">
            {languages.map(lang => (
              <button
                key={lang}
                onClick={() => setActiveLang(lang)}
                className={`px-6 py-4 text-sm font-medium whitespace-nowrap transition-colors ${
                  activeLang === lang 
                    ? 'text-secondary border-b-2 border-secondary bg-secondary/5' 
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>

          <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Left Column: Store Details */}
            <div className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs text-gray-400 ml-1">Store Name ({activeLang})</label>
                  <input 
                    type="text" 
                    placeholder={`Store Name (${activeLang})`}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:border-secondary/50 transition-all"
                  />
                </div>
                
                <div className="space-y-1">
                  <label className="text-xs text-gray-400 ml-1">Store Address ({activeLang})</label>
                  <textarea 
                    rows="3"
                    placeholder={`Store Address (${activeLang})`}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:border-secondary/50 transition-all resize-none"
                    defaultValue="D-29, Freedom Fighters Enclave, Neb Sarai, Sainik Farm, New Delhi, Delhi 110068, India"
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Map */}
            <div className="h-64 lg:h-auto min-h-[250px] bg-white/5 rounded-2xl border border-white/10 relative overflow-hidden group">
              <div className="absolute inset-0 flex items-center justify-center">
                 <div className="text-center space-y-2">
                    <MapPin className="w-10 h-10 text-secondary mx-auto animate-bounce" />
                    <p className="text-gray-400 text-sm">Select Location on Map</p>
                 </div>
              </div>
              <div className="absolute top-4 left-4 right-4 flex gap-2">
                 <input 
                    type="text" 
                    placeholder="Search location..."
                    className="flex-1 bg-gray-900/80 backdrop-blur-sm border border-white/10 rounded-lg py-2 px-4 text-sm text-white focus:outline-none focus:border-secondary/50"
                 />
                 <button className="p-2 bg-secondary text-white rounded-lg hover:bg-secondary/80 transition-colors">
                    <MapPin className="w-4 h-4" />
                 </button>
              </div>
            </div>

          </div>

          {/* General Information Section */}
          <div className="border-t border-white/10 p-6 md:p-8">
             <h3 className="flex items-center gap-2 text-lg font-bold text-white mb-6">
               <UserIcon className="w-5 h-5 text-secondary" />
               General Information
             </h3>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* VAT/TAX */}
                <div className="space-y-1">
                  <label className="text-xs text-gray-400 ml-1">VAT/TAX</label>
                  <div className="relative">
                    <input 
                      type="text" 
                      placeholder="VAT/TAX"
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:border-secondary/50 transition-all"
                    />
                  </div>
                </div>

                {/* Delivery Time */}
                <div className="space-y-1">
                  <label className="text-xs text-gray-400 ml-1">Delivery Time</label>
                  <div className="relative flex items-center">
                     <input 
                      type="text" 
                      placeholder="-- : --"
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:border-secondary/50 transition-all"
                    />
                    <span className="absolute right-10 text-sm text-gray-400">minute</span>
                    <Clock className="absolute right-4 w-4 h-4 text-red-500" />
                  </div>
                </div>

                {/* Module Type */}
                 <div className="space-y-1">
                  <label className="text-xs text-gray-400 ml-1">Module</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-secondary/50 transition-all appearance-none cursor-pointer">
                    <option className="bg-gray-900">Grocery</option>
                    <option className="bg-gray-900">Food</option>
                    <option className="bg-gray-900">Pharmacy</option>
                    <option className="bg-gray-900">Ecommerce</option>
                  </select>
                </div>

                {/* Zone */}
                 <div className="space-y-1">
                  <label className="text-xs text-gray-400 ml-1">Zone</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-secondary/50 transition-all appearance-none cursor-pointer">
                    <option className="bg-gray-900">India</option>
                    <option className="bg-gray-900">USA</option>
                    <option className="bg-gray-900">UK</option>
                  </select>
                </div>

             </div>

             {/* Image Uploads */}
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                
                {/* Logo */}
                <div className="space-y-2">
                   <label className="text-xs text-secondary ml-1">Logo (1:1)</label>
                   <div className="border-2 border-dashed border-red-500/30 bg-red-500/5 rounded-2xl h-40 flex flex-col items-center justify-center cursor-pointer hover:bg-red-500/10 transition-colors group">
                      <ImageIcon className="w-8 h-8 text-gray-500 group-hover:text-secondary mb-2 transition-colors" />
                      <span className="text-sm text-gray-400 group-hover:text-white transition-colors">Upload Store Logo</span>
                   </div>
                </div>

                {/* Cover Image */}
                <div className="space-y-2">
                   <label className="text-xs text-secondary ml-1">Cover Image (2:1)</label>
                   <div className="border-2 border-dashed border-red-500/30 bg-red-500/5 rounded-2xl h-40 flex flex-col items-center justify-center cursor-pointer hover:bg-red-500/10 transition-colors group">
                      <ImageIcon className="w-8 h-8 text-gray-500 group-hover:text-secondary mb-2 transition-colors" />
                      <span className="text-sm text-gray-400 group-hover:text-white transition-colors">Upload Store Cover</span>
                   </div>
                </div>

             </div>

          </div>

          {/* Footer Actions */}
          <div className="p-6 md:p-8 border-t border-white/10 flex justify-end gap-4">
             <button className="px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-medium transition-colors">
                Reset
             </button>
             <button 
               onClick={handleSubmit}
               className="px-8 py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-bold shadow-lg shadow-primary/25 hover:shadow-primary/40 transform hover:-translate-y-0.5 transition-all"
             >
                Submit Request
             </button>
          </div>

        </div>
      </div>
    </div>
  );
};

// Helper Icon
const UserIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

export default JoinSellerPage;
