import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Plus, Home, Briefcase, Map, Trash2 } from 'lucide-react';

const AddressPage = ({ user }) => {
  const navigate = useNavigate();
  const [addresses, setAddresses] = useState([]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (!user) return; // Guest sees empty state

    // Load addresses for current user
    const allAddresses = JSON.parse(localStorage.getItem('ecomm_addresses') || '{}');
    const userAddresses = allAddresses[user.id] || [];
    setAddresses(userAddresses);
  }, [user]);

  const handleDelete = (index) => {
    if (!user) return;
    if (window.confirm('Delete this address?')) {
      const allAddresses = JSON.parse(localStorage.getItem('ecomm_addresses') || '{}');
      const userAddresses = allAddresses[user.id] || [];
      const newAddresses = userAddresses.filter((_, i) => i !== index);
      
      allAddresses[user.id] = newAddresses;
      localStorage.setItem('ecomm_addresses', JSON.stringify(allAddresses));
      setAddresses(newAddresses);
    }
  };

  const handleAddClick = () => {
    if (!user) {
      navigate('/login');
    } else {
      navigate('/address/add');
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-24 pb-12 px-4 md:px-8">
      <div className="max-w-2xl mx-auto space-y-8">
        
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">My Address</h1>
            <p className="text-gray-400">Manage your delivery locations</p>
          </div>
          {addresses.length > 0 && (
            <button
              onClick={handleAddClick}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#3f37c9] to-[#f72585] text-white font-medium hover:opacity-90 transition-opacity"
            >
              <Plus size={18} />
              <span className="hidden md:inline">Add New</span>
            </button>
          )}
        </div>

        {addresses.length === 0 ? (
          // Empty State
          <div className="flex flex-col items-center justify-center py-20 text-center space-y-6">
            <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center mb-4">
              <MapPin className="w-10 h-10 text-gray-500" />
            </div>
            <div className="space-y-2">
              <h2 className="text-xl font-bold text-white">No saved address found</h2>
              <p className="text-gray-400 max-w-xs mx-auto">
                Please add your address for better experience
              </p>
            </div>
            <button
              onClick={handleAddClick}
              className="px-8 py-3 rounded-full bg-gradient-to-r from-[#3f37c9] to-[#f72585] text-white font-bold shadow-lg shadow-[#3f37c9]/30 hover:shadow-[#3f37c9]/50 transition-all flex items-center gap-2"
            >
              <Plus size={20} />
              Add Address
            </button>
          </div>
        ) : (
          // Address List
          <div className="space-y-4">
            {addresses.map((addr, index) => (
              <div 
                key={index} 
                className="bg-white/5 border border-white/10 rounded-2xl p-5 flex items-start gap-4 hover:bg-white/[0.07] transition-colors group"
              >
                <div className="mt-1 w-10 h-10 rounded-full bg-[#3f37c9]/10 flex items-center justify-center shrink-0 text-[#3f37c9]">
                  {addr.label === 'Home' ? <Home size={20} /> : 
                   addr.label === 'Office' ? <Briefcase size={20} /> : 
                   <MapPin size={20} />}
                </div>
                
                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2 py-0.5 rounded text-xs font-bold bg-white/10 text-white uppercase tracking-wider">
                      {addr.label}
                    </span>
                  </div>
                  <h3 className="font-bold text-white text-lg">{addr.addressText}</h3>
                  <p className="text-gray-400 text-sm">
                    {addr.street && `${addr.street}, `}
                    {addr.house && `House ${addr.house}, `}
                    {addr.floor && `Floor ${addr.floor}`}
                  </p>
                  <div className="pt-2 flex items-center gap-4 text-sm text-gray-500">
                    <span className="text-gray-300 font-medium">{addr.contactName}</span>
                    <span>•</span>
                    <span>{addr.contactNumber}</span>
                  </div>
                </div>

                <button 
                  onClick={() => handleDelete(index)}
                  className="p-2 rounded-full hover:bg-white/10 text-gray-500 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AddressPage;
