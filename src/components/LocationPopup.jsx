import React, { useEffect, useState } from 'react';
import { X, MapPin, ShoppingBasket, Utensils, Pill, ShoppingBag, Package } from 'lucide-react';

const LocationPopup = ({ closePopup, setSelectedLocation }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(closePopup, 300);
  };

  const handleSelectCategory = (locationName) => {
    setSelectedLocation(locationName);
    handleClose();
  };

  const categories = [
    { id: 1, title: 'Grocery', icon: ShoppingBasket, popular: true },
    { id: 2, title: 'Food', icon: Utensils, popular: false },
    { id: 3, title: 'Pharmacy', icon: Pill, popular: false },
    { id: 4, title: 'Ecommerce', icon: ShoppingBag, popular: false },
    { id: 5, title: 'Parcel', icon: Package, popular: false },
  ];

  return (
    <div className={`fixed inset-0 z-[100] flex items-center justify-center p-4 transition-all duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-gray-950/80 backdrop-blur-md"
        onClick={handleClose}
      ></div>

      {/* Modal */}
      <div className={`
        relative w-full max-w-4xl bg-[#0a0a0a] rounded-3xl border border-white/10 shadow-2xl overflow-hidden
        transform transition-all duration-500
        ${isVisible ? 'scale-100 translate-y-0' : 'scale-95 translate-y-8'}
      `}>
        {/* Glow Background */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/20 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="relative z-10 p-8 md:p-12 text-center">
          {/* Close Button */}
          <button 
            onClick={handleClose}
            className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Location Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8">
            <MapPin className="w-4 h-4 text-secondary" />
            <span className="text-sm font-medium text-white">West End, London</span>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Choose Your Category
          </h2>
          <p className="text-gray-400 mb-12 max-w-lg mx-auto">
            Select what you'd like to explore today and we'll show you the best options in your area.
          </p>

          {/* Categories Grid */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6">
            {categories.map((category) => (
              <div 
                key={category.id}
                onClick={() => handleSelectCategory("West End")}
                className={`
                  relative p-6 rounded-2xl bg-white/5 border border-white/5 
                  hover:border-primary/50 hover:bg-white/10 cursor-pointer
                  transition-all duration-300 group
                  ${category.popular ? 'ring-1 ring-secondary/30' : ''}
                `}
              >
                <div className="flex flex-col items-center">
                  <div className={`
                    w-12 h-12 rounded-full flex items-center justify-center mb-3
                    ${category.popular ? 'bg-secondary/20 text-secondary' : 'bg-white/5 text-gray-400 group-hover:text-white'}
                    transition-colors
                  `}>
                    <category.icon className="w-6 h-6" />
                  </div>
                  <span className="font-medium text-white text-sm">{category.title}</span>
                  
                  {category.popular && (
                    <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-secondary"></span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationPopup;
