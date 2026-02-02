import React, { useState } from 'react';
import { User, Mail, Phone, Lock, Eye, EyeOff, Upload, Image as ImageIcon } from 'lucide-react';

const JoinDeliveryManPage = ({ showToast }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (showToast) {
      showToast('Delivery Man registration request submitted successfully!', 'success');
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 pt-24 pb-12 px-4 md:px-6">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl md:text-4xl font-bold text-white">Join as Delivery Man</h1>
          <p className="text-gray-400">Join our delivery fleet and earn</p>
        </div>

        {/* Form Container */}
        <div className="bg-gray-900 border border-white/10 rounded-3xl overflow-hidden shadow-2xl p-6 md:p-8">
          
          <div className="text-center mb-8">
            <h2 className="text-xl font-bold text-white mb-2">Delivery Man Registration</h2>
            <p className="text-sm text-gray-500">Complete registration process to serve as delivery man</p>
          </div>

          {/* Photo Upload */}
          <div className="flex justify-center mb-10">
            <div className="relative w-40 h-40">
              <div className="absolute inset-0 border-2 border-dashed border-red-500/30 bg-red-500/5 rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:bg-red-500/10 transition-colors group">
                 <ImageIcon className="w-8 h-8 text-gray-500 group-hover:text-secondary mb-2 transition-colors" />
                 <span className="text-xs text-gray-400 group-hover:text-white text-center px-2 transition-colors">Upload deliveryman photo</span>
              </div>
            </div>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Personal Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* First Name */}
              <div className="space-y-1">
                <label className="text-xs text-gray-400 ml-1">First name</label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                    <User className="w-4 h-4" />
                  </div>
                  <input 
                    type="text" 
                    placeholder="First name"
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-secondary/50 transition-all"
                  />
                </div>
              </div>

              {/* Last Name */}
              <div className="space-y-1">
                <label className="text-xs text-gray-400 ml-1">Last name</label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                    <User className="w-4 h-4" />
                  </div>
                  <input 
                    type="text" 
                    placeholder="Last name"
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-secondary/50 transition-all"
                  />
                </div>
              </div>

              {/* Phone */}
              <div className="space-y-1">
                <label className="text-xs text-gray-400 ml-1">Phone</label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 flex items-center gap-2 border-r border-white/10 pr-2">
                    <span>🇮🇳</span> <span className="text-xs font-medium">+91</span>
                  </div>
                  <input 
                    type="tel" 
                    placeholder="Phone"
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-20 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-secondary/50 transition-all"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-1">
                <label className="text-xs text-gray-400 ml-1">E-mail</label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input 
                    type="email" 
                    placeholder="E-mail"
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-secondary/50 transition-all"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1">
                <label className="text-xs text-gray-400 ml-1">Password</label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input 
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-10 text-white placeholder-gray-500 focus:outline-none focus:border-secondary/50 transition-all"
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div className="space-y-1">
                <label className="text-xs text-gray-400 ml-1">Confirm password</label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input 
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="8+ Character"
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-10 text-white placeholder-gray-500 focus:outline-none focus:border-secondary/50 transition-all"
                  />
                  <button 
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

            </div>

            {/* Delivery Man Info Section */}
            <div className="pt-8 border-t border-white/10">
              <h3 className="flex items-center gap-2 text-lg font-bold text-white mb-6">
                 <UserIcon className="w-5 h-5 text-secondary" />
                 Delivery Man Information
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 {/* Identity Type */}
                 <div className="space-y-1">
                  <label className="text-xs text-gray-400 ml-1">Identity Type</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-secondary/50 transition-all appearance-none cursor-pointer">
                    <option className="bg-gray-900">Passport</option>
                    <option className="bg-gray-900">Driving License</option>
                    <option className="bg-gray-900">NID</option>
                  </select>
                </div>

                {/* Identity Number */}
                <div className="space-y-1">
                  <label className="text-xs text-gray-400 ml-1">Identity Number</label>
                  <input 
                    type="text" 
                    placeholder="Ex: DH-23434-LS"
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:border-secondary/50 transition-all"
                  />
                </div>

                {/* Identity Image */}
                <div className="col-span-1 md:col-span-2 space-y-2">
                   <label className="text-xs text-secondary ml-1">Identity Image</label>
                   <div className="border-2 border-dashed border-red-500/30 bg-red-500/5 rounded-2xl h-32 flex flex-col items-center justify-center cursor-pointer hover:bg-red-500/10 transition-colors group">
                      <Upload className="w-8 h-8 text-gray-500 group-hover:text-secondary mb-2 transition-colors" />
                      <span className="text-sm text-gray-400 group-hover:text-white transition-colors">Upload Identity Image</span>
                   </div>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end pt-6">
               <button className="px-8 py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-bold shadow-lg shadow-primary/25 hover:shadow-primary/40 transform hover:-translate-y-0.5 transition-all">
                  Submit
               </button>
            </div>

          </form>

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

export default JoinDeliveryManPage;
