import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Home, Briefcase, Map, Save, ArrowLeft } from 'lucide-react';

const AddAddressPage = ({ user }) => {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    label: 'Home',
    addressText: '',
    contactName: '',
    contactNumber: '',
    street: '',
    house: '',
    floor: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Prefill user data
    setFormData(prev => ({
      ...prev,
      contactName: user.firstName ? `${user.firstName} ${user.lastName || ''}`.trim() : '',
      contactNumber: user.phone || ''
    }));
  }, [user, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleLabelSelect = (label) => {
    setFormData(prev => ({ ...prev, label }));
  };

  const handleSave = () => {
    // Validation
    const newErrors = {};
    if (!formData.addressText.trim()) newErrors.addressText = 'Address is required';
    if (!formData.contactName.trim()) newErrors.contactName = 'Contact name is required';
    if (!formData.contactNumber.trim()) newErrors.contactNumber = 'Contact number is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Save
    const allAddresses = JSON.parse(localStorage.getItem('ecomm_addresses') || '{}');
    const userAddresses = allAddresses[user.id] || [];
    
    const newAddress = {
      ...formData,
      id: Date.now().toString()
    };

    allAddresses[user.id] = [...userAddresses, newAddress];
    localStorage.setItem('ecomm_addresses', JSON.stringify(allAddresses));

    navigate('/address');
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-24 pb-12 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button 
            onClick={() => navigate('/address')}
            className="p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-2xl font-bold text-white">Add New Address</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          
          {/* LEFT SECTION */}
          <div className="space-y-6">
            
            {/* Map Placeholder */}
            <div className="w-full h-64 bg-white/5 border border-white/10 rounded-2xl flex flex-col items-center justify-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#3f37c9]/10 to-transparent opacity-50"></div>
              <MapPin className="w-10 h-10 text-[#f72585] mb-2 z-10 animate-bounce" />
              <p className="text-gray-400 text-sm z-10 font-medium">Pin Location on Map</p>
              <div className="absolute bottom-4 right-4 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-xs text-white border border-white/10 flex items-center gap-1 cursor-not-allowed">
                <Map size={12} />
                Locate Me
              </div>
            </div>

            {/* Label Selector */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-gray-400">Label</label>
              <div className="flex gap-3">
                {['Home', 'Office', 'Others'].map(label => (
                  <button
                    key={label}
                    onClick={() => handleLabelSelect(label)}
                    className={`px-6 py-2 rounded-full text-sm font-medium border transition-all duration-200
                      ${formData.label === label 
                        ? 'bg-[#3f37c9] border-[#3f37c9] text-white shadow-lg shadow-[#3f37c9]/20' 
                        : 'bg-transparent border-white/10 text-gray-400 hover:border-white/30 hover:text-white'
                      }
                    `}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Delivery Address Input */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400">Delivery Address <span className="text-[#f72585]">*</span></label>
              <textarea
                name="addressText"
                value={formData.addressText}
                onChange={handleChange}
                placeholder="Enter complete address..."
                rows="3"
                className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#3f37c9] focus:ring-1 focus:ring-[#3f37c9] transition-all
                  ${errors.addressText ? 'border-red-500/50' : 'border-white/10'}
                `}
              />
              {errors.addressText && <p className="text-red-500 text-xs">{errors.addressText}</p>}
            </div>

          </div>

          {/* RIGHT SECTION (FORM) */}
          <div className="bg-white/[0.02] border border-white/5 rounded-3xl p-6 md:p-8 space-y-6 h-fit">
            <h2 className="text-lg font-bold text-white mb-4">Contact & Building Details</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400">Contact Person Name <span className="text-[#f72585]">*</span></label>
                <input
                  type="text"
                  name="contactName"
                  value={formData.contactName}
                  onChange={handleChange}
                  className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#3f37c9] focus:ring-1 focus:ring-[#3f37c9] transition-all ${errors.contactName ? 'border-red-500/50' : 'border-white/10'}`}
                />
                {errors.contactName && <p className="text-red-500 text-xs">{errors.contactName}</p>}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400">Contact Number <span className="text-[#f72585]">*</span></label>
                <input
                  type="text"
                  name="contactNumber"
                  value={formData.contactNumber}
                  onChange={handleChange}
                  className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#3f37c9] focus:ring-1 focus:ring-[#3f37c9] transition-all ${errors.contactNumber ? 'border-red-500/50' : 'border-white/10'}`}
                />
                {errors.contactNumber && <p className="text-red-500 text-xs">{errors.contactNumber}</p>}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400">Street Number</label>
              <input
                type="text"
                name="street"
                value={formData.street}
                onChange={handleChange}
                placeholder="e.g. Street 4"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#3f37c9] focus:ring-1 focus:ring-[#3f37c9] transition-all"
              />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400">House / Flat No.</label>
                <input
                  type="text"
                  name="house"
                  value={formData.house}
                  onChange={handleChange}
                  placeholder="e.g. 102"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#3f37c9] focus:ring-1 focus:ring-[#3f37c9] transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400">Floor</label>
                <input
                  type="text"
                  name="floor"
                  value={formData.floor}
                  onChange={handleChange}
                  placeholder="e.g. 1st"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#3f37c9] focus:ring-1 focus:ring-[#3f37c9] transition-all"
                />
              </div>
            </div>

            <div className="pt-6">
              <button
                onClick={handleSave}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-[#3f37c9] to-[#f72585] text-white font-bold text-lg shadow-lg shadow-[#3f37c9]/30 hover:shadow-[#3f37c9]/50 hover:scale-[1.01] transition-all flex items-center justify-center gap-2"
              >
                <Save size={20} />
                Save Location
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default AddAddressPage;
