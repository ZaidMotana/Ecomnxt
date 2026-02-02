import React, { useState, useEffect } from 'react';
import { X, User, Mail, Lock, Eye, EyeOff, Share2, Check } from 'lucide-react';

const AuthModal = ({ isOpen, onClose, initialMode = 'login', onLogin, onContinueAsGuest, showToast }) => {
  const [mode, setMode] = useState(initialMode); // 'login' | 'join'
  const [isVisible, setIsVisible] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  // Form States
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    referCode: '',
    agreeTerms: false,
    rememberMe: false
  });

  // Handle visibility for animation
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 10);
      // Reset state on open
      setMode(initialMode);
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
        referCode: '',
        agreeTerms: false,
        rememberMe: false
      });
      return () => clearTimeout(timer);
    }
  }, [isOpen, initialMode]);

  // Handle ESC key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 300);
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Basic Validation
    if (mode === 'login' && (!formData.phone || !formData.password)) {
      if (showToast) showToast('Please fill in all fields', 'error');
      return; 
    }

    if (mode === 'join') {
      if (!formData.firstName || !formData.phone || !formData.password || !formData.confirmPassword) {
         if (showToast) showToast('Please fill in all required fields', 'error');
         return;
      }
      if (formData.password !== formData.confirmPassword) {
         if (showToast) showToast('Passwords do not match', 'error');
         return;
      }
    }

    // Mock User Creation / Retrieval
    let mockUser;

    if (mode === 'join') {
       mockUser = {
        id: 'u_' + Date.now(),
        firstName: formData.firstName,
        lastName: formData.lastName,
        phone: formData.phone,
        email: formData.email,
        password: formData.password // Storing password for demo purposes
      };
      
      // Save to mock DB
      const existingDb = JSON.parse(localStorage.getItem('ecomm_users_db') || '{}');
      if (existingDb[formData.phone]) {
         if (showToast) showToast('User already exists with this phone number', 'error');
         return;
      }
      existingDb[formData.phone] = mockUser;
      localStorage.setItem('ecomm_users_db', JSON.stringify(existingDb));

    } else {
      // Login Mode
      const existingDb = JSON.parse(localStorage.getItem('ecomm_users_db') || '{}');
      const foundUser = existingDb[formData.phone];

      if (foundUser) {
        if (foundUser.password !== formData.password) {
           if (showToast) showToast('Invalid password', 'error');
           return;
        }
        mockUser = foundUser;
      } else {
        // For demo, if user doesn't exist, we could auto-create or show error.
        // User requested strict flow.
        if (showToast) showToast('User not found. Please Sign Up first.', 'error');
        return;
      }
    }

    // Simulate API call
    setTimeout(() => {
      if (onLogin) {
        onLogin(mockUser);
      } else {
        handleClose();
      }
    }, 800);
  };

  if (!isOpen) return null;

  return (
    <div className={`fixed inset-0 z-[200] flex items-center justify-center p-4 transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
        onClick={handleClose}
      ></div>

      {/* Modal */}
      <div className={`
        relative w-full ${mode === 'join' ? 'max-w-4xl' : 'max-w-md'} 
        bg-gray-900 border border-white/10 rounded-3xl shadow-2xl overflow-hidden
        transform transition-all duration-300 flex flex-col md:flex-row
        ${isVisible ? 'scale-100 translate-y-0' : 'scale-95 translate-y-8'}
      `}>
        
        {/* Close Button */}
        <button 
          onClick={handleClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full hover:bg-white/5 text-gray-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Content Container */}
        <div className="w-full p-6 md:p-8 overflow-y-auto max-h-[90vh]">
          
          {/* Header Logo */}
          <div className="flex justify-center mb-6">
             <div className="w-16 h-16 bg-white/5 rounded-xl flex items-center justify-center border border-white/10">
                {/* Placeholder for Dhalgarwad logo - using EcommNxt stylized E */}
                <span className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-primary to-secondary">E</span>
             </div>
          </div>

          <h2 className="text-2xl font-bold text-white mb-6">
            {mode === 'login' ? 'Sign In' : 'Sign Up'}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            
            {mode === 'join' && (
              <>
                {/* Row 1: Names */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs text-gray-400 ml-1">First name</label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                        <User className="w-4 h-4" />
                      </div>
                      <input 
                        type="text" 
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        placeholder="Ex: Jhon"
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-secondary/50 transition-all"
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-gray-400 ml-1">Last name</label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                        <User className="w-4 h-4" />
                      </div>
                      <input 
                        type="text" 
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        placeholder="Ex: Doe"
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-secondary/50 transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* Row 2: Email & Phone */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs text-gray-400 ml-1">E-mail</label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                        <Mail className="w-4 h-4" />
                      </div>
                      <input 
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Enter Email"
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-secondary/50 transition-all"
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-gray-400 ml-1">Phone</label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 flex items-center gap-2 border-r border-white/10 pr-2">
                        <span>🇮🇳</span> <span className="text-xs font-medium">+91</span>
                      </div>
                      <input 
                        type="tel" 
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="Phone"
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-20 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-secondary/50 transition-all"
                      />
                    </div>
                  </div>
                </div>
              </>
            )}

            {mode === 'login' && (
               <div className="space-y-1">
                <label className="text-xs text-gray-400 ml-1">Phone</label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 flex items-center gap-2 border-r border-white/10 pr-2">
                    <span>🇮🇳</span> <span className="text-xs font-medium">+91</span>
                  </div>
                  <input 
                    type="tel" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Phone"
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-20 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-secondary/50 transition-all"
                  />
                </div>
              </div>
            )}

            {/* Passwords */}
            <div className={`grid grid-cols-1 ${mode === 'join' ? 'md:grid-cols-2' : ''} gap-4`}>
              <div className="space-y-1">
                <label className="text-xs text-gray-400 ml-1">Password</label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input 
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder={mode === 'join' ? "8 + Character" : "Enter your password"}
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

              {mode === 'join' && (
                <div className="space-y-1">
                  <label className="text-xs text-gray-400 ml-1">Confirm password</label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                      <Lock className="w-4 h-4" />
                    </div>
                    <input 
                      type={showConfirmPassword ? "text" : "password"}
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      placeholder="8 + Character"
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
              )}
            </div>

            {mode === 'join' && (
               <div className="space-y-1">
                <label className="text-xs text-gray-400 ml-1">Refer Code(optional)</label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                    <Share2 className="w-4 h-4" />
                  </div>
                  <input 
                    type="text" 
                    name="referCode"
                    value={formData.referCode}
                    onChange={handleInputChange}
                    placeholder="Enter refer code"
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-secondary/50 transition-all"
                  />
                </div>
              </div>
            )}

            {/* Checkboxes & Links */}
            <div className="flex items-center justify-between pt-2">
              {mode === 'join' ? (
                <label className="flex items-center gap-2 cursor-pointer group">
                  <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${formData.agreeTerms ? 'bg-secondary border-secondary' : 'border-gray-500 group-hover:border-white'}`}>
                    {formData.agreeTerms && <Check className="w-3 h-3 text-white" />}
                  </div>
                  <input 
                    type="checkbox" 
                    name="agreeTerms"
                    checked={formData.agreeTerms}
                    onChange={handleInputChange}
                    className="hidden"
                  />
                  <span className="text-sm text-gray-400">I agree with the <span className="text-secondary hover:underline">terms & policy</span></span>
                </label>
              ) : (
                 <label className="flex items-center gap-2 cursor-pointer group">
                  <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${formData.rememberMe ? 'bg-secondary border-secondary' : 'border-gray-500 group-hover:border-white'}`}>
                    {formData.rememberMe && <Check className="w-3 h-3 text-white" />}
                  </div>
                  <input 
                    type="checkbox" 
                    name="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleInputChange}
                    className="hidden"
                  />
                  <span className="text-sm text-gray-400">Remember me</span>
                </label>
              )}

              {mode === 'login' && (
                <button type="button" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Forgot password?
                </button>
              )}
            </div>

            {/* Submit Button */}
            <button 
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-bold shadow-lg shadow-primary/25 hover:shadow-primary/40 transform hover:-translate-y-0.5 transition-all mt-4"
            >
              {mode === 'join' ? 'Sign Up' : 'Sign In'}
            </button>

            {/* Continue as Guest */}
            <button 
              type="button"
              onClick={() => onContinueAsGuest && onContinueAsGuest()}
              className="w-full mt-3 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-medium text-gray-200 transition-colors"
            >
              Continue as Guest
            </button>

            {/* Toggle Mode */}
            <div className="text-center mt-4">
              <span className="text-gray-400 text-sm">
                {mode === 'join' ? 'Already have an account? ' : "Don't have an account? "}
              </span>
              <button 
                type="button"
                onClick={() => setMode(mode === 'join' ? 'login' : 'join')}
                className="text-secondary font-medium text-sm hover:underline"
              >
                {mode === 'join' ? 'Sign In' : 'Sign Up'}
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
