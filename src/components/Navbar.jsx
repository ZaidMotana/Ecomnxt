import React, { useState, useRef, useEffect } from 'react';
import { MapPin, Bell, ShoppingCart, Menu, ChevronDown, Store, Truck, User } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const Navbar = ({ 
  selectedLocation, 
  openLocationPopup, 
  openSideMenu, 
  cartCount = 0, 
  onLoginClick, 
  onLogoClick,
  onCartClick,
  onNotificationClick,
  isNotificationOpen,
  user,
  onLogoutClick
}) => {
  const [showCartToast, setShowCartToast] = useState(false);
  const [isJoinDropdownOpen, setIsJoinDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsJoinDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-gray-950/80 backdrop-blur-md border-b border-white/5">
      <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
        {/* Left: Logo */}
        <div 
          onClick={onLogoClick}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg shadow-primary/20 group-hover:shadow-primary/40 transition-all duration-300">
             <span className="font-bold text-xl text-white !text-white">E</span>
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 group-hover:to-white [.light_&]:from-primary [.light_&]:to-secondary [.light_&]:group-hover:to-primary transition-all">
            EcommNxt
          </span>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-4 md:gap-6">
          {/* Location Selector */}
          <button 
            onClick={openLocationPopup}
            className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 hover:border-primary/50 transition-all duration-300 group"
          >
            <MapPin className="w-4 h-4 text-secondary group-hover:text-primary transition-colors" />
            <span className="text-sm font-medium text-gray-300 group-hover:text-white">{selectedLocation}</span>
          </button>

          {/* Home Button */}
          <button 
            onClick={() => {
              const isFoodModule = location.pathname.startsWith('/food');
              const targetPath = isFoodModule ? '/food' : '/grocery';
              navigate(targetPath, { state: { reset: Date.now() } });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 hover:border-primary/50 transition-all duration-300 group"
          >
            <Store className="w-4 h-4 text-secondary group-hover:text-primary transition-colors" />
            <span className="text-sm font-medium text-gray-300 group-hover:text-white">Home</span>
          </button>

          {/* Notification */}
          <button 
            onClick={onNotificationClick}
            className={`relative p-2 rounded-full hover:bg-white/5 transition-colors group ${isNotificationOpen ? 'bg-white/10 text-white' : ''}`}
          >
            <Bell className={`w-5 h-5 transition-colors ${isNotificationOpen ? 'text-white' : 'text-gray-400 group-hover:text-white'}`} />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-secondary shadow-[0_0_8px_rgba(247,37,133,0.8)]"></span>
          </button>

          {/* Auth Section */}
          {user ? (
            <div className="hidden md:flex items-center gap-4">
              <Link to="/profile" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-primary/20">
                  {user.firstName ? user.firstName[0].toUpperCase() : 'U'}
                </div>
                <span className="text-sm font-medium text-white">
                  Hi, {user.firstName}
                </span>
              </Link>
              <button 
                onClick={onLogoutClick}
                className="text-xs font-medium text-gray-400 hover:text-white transition-colors"
              >
                Logout
              </button>
            </div>
          ) : (
            <>
              {/* Join Us Dropdown */}
              <div className="relative hidden md:block" ref={dropdownRef}>
                <button 
                  onClick={() => setIsJoinDropdownOpen(!isJoinDropdownOpen)}
                  className="flex items-center gap-2 px-5 py-2 rounded-full border border-secondary/50 text-secondary hover:bg-secondary hover:text-white hover:shadow-[0_0_15px_rgba(247,37,133,0.4)] transition-all duration-300 text-sm font-medium"
                >
                  Join Us
                  <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isJoinDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Dropdown Menu */}
                {isJoinDropdownOpen && (
                  <div className="absolute top-full right-0 mt-2 w-60 bg-gray-900 border border-white/10 rounded-xl shadow-xl overflow-hidden animate-fade-in-up z-50">
                    <Link 
                      to="/join-seller" 
                      onClick={() => setIsJoinDropdownOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 text-sm text-gray-300 hover:bg-white/5 hover:text-white transition-colors group border-b border-white/5"
                    >
                      <div className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center group-hover:bg-secondary group-hover:text-white transition-colors">
                        <Store className="w-4 h-4 text-secondary group-hover:text-white" />
                      </div>
                      <span>Become a Seller</span>
                    </Link>
                    <Link 
                      to="/join-delivery" 
                      onClick={() => setIsJoinDropdownOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 text-sm text-gray-300 hover:bg-white/5 hover:text-white transition-colors group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center group-hover:bg-secondary group-hover:text-white transition-colors">
                        <Truck className="w-4 h-4 text-secondary group-hover:text-white" />
                      </div>
                      <span>Become a Delivery Man</span>
                    </Link>
                  </div>
                )}
              </div>

              {/* Login */}
              <button 
                onClick={onLoginClick}
                className="hidden md:block text-sm font-medium text-gray-400 hover:text-white transition-colors cursor-pointer"
              >
                Login
              </button>
            </>
          )}

          {/* Cart */}
          <div className="relative">
            <button 
              onClick={onCartClick}
              className="p-2 rounded-full hover:bg-white/5 transition-colors group relative cursor-pointer"
            >
              <ShoppingCart className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-secondary text-white text-xs font-bold flex items-center justify-center shadow-[0_0_8px_rgba(247,37,133,0.8)]">
                  {cartCount}
                </span>
              )}
            </button>
            
            {/* Empty Cart Toast - kept if needed for other scenarios, but usually drawer opens now */}
            {showCartToast && (
              <div className="absolute top-full right-0 mt-2 px-4 py-2 bg-gray-900 border border-white/10 rounded-lg shadow-xl text-xs text-white whitespace-nowrap animate-fade-in-up">
                Your cart is empty
              </div>
            )}
          </div>

          {/* Menu Button */}
          <button 
            onClick={openSideMenu}
            className="p-2 rounded-full hover:bg-white/5 transition-colors group"
          >
            <Menu className="w-6 h-6 text-gray-400 group-hover:text-white transition-colors" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
