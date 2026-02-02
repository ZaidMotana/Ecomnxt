import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  X, 
  User, 
  ShoppingBag, 
  MapPin, 
  Globe, 
  Ticket, 
  HelpCircle, 
  MessageSquare, 
  FileText, 
  Wallet, 
  Award, 
  Gift, 
  Truck, 
  Store, 
  LogOut,
  Sun,
  Moon 
} from 'lucide-react';

const SideMenu = ({ 
  isOpen, 
  closeMenu, 
  onLogoutClick,
  onHelpClick,
  onLiveChatClick,
  user,
  theme,
  onThemeToggle
}) => {
  const navigate = useNavigate();

  // Handle ESC key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        closeMenu();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeMenu]);

  const handleNavigate = (path) => {
    navigate(path);
    closeMenu();
  };

  const handleOrders = () => {
    navigate('/orders');
    closeMenu();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddress = () => {
    navigate('/address');
    closeMenu();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleWallet = () => {
    if (!user) {
      navigate('/login');
    } else {
      navigate('/wallet');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    closeMenu();
  };

  const MENU_ITEMS = [
    { id: 1, label: 'Profile', icon: User, path: '/profile' },
    { id: 2, label: 'My Orders', icon: ShoppingBag, action: handleOrders },
    { id: 3, label: 'My Address', icon: MapPin, action: handleAddress },
    { id: 4, label: 'Language', icon: Globe, action: () => console.log('Language clicked') },
    { id: 5, label: 'Coupon', icon: Ticket, path: '/coupons' },
    { id: 6, label: 'Help & Support', icon: HelpCircle, path: '/help-and-support' },
    { id: 7, label: 'Live Chat', icon: MessageSquare, action: () => { onLiveChatClick(); closeMenu(); } },
    { id: 8, label: 'Refund Policy', icon: FileText, path: '/refund-policy' },
    { id: 9, label: 'Wallet', icon: Wallet, action: handleWallet },
    { id: 10, label: 'Loyalty Points', icon: Award, path: '/loyalty-points' },
    { id: 11, label: 'Refer & Earn', icon: Gift, path: '/refer-earn' },
    { id: 12, label: 'Join as a Delivery Man', icon: Truck, path: '/join-delivery' },
    { id: 13, label: 'Join as a Store', icon: Store, path: '/join-seller' },
    { id: 14, label: 'Logout', icon: LogOut, action: onLogoutClick, isLogout: true },
  ];

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] transition-opacity duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={closeMenu}
      ></div>

      {/* Drawer */}
      <div className={`fixed top-0 right-0 h-full w-[320px] bg-[#0a0a0a] border-l border-white/10 z-[70] shadow-2xl transform transition-transform duration-300 flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        
        {/* Sticky Header */}
        <div className="p-5 border-b border-white/5 flex items-center justify-between sticky top-0 bg-[#0a0a0a] z-10 backdrop-blur-md">
          <h2 className="text-xl font-bold text-white tracking-wide">Menu</h2>
          <button 
            onClick={closeMenu}
            className="p-2 rounded-full hover:bg-white/10 transition-colors group"
          >
            <X className="w-6 h-6 text-gray-400 group-hover:text-white" />
          </button>
        </div>

        <div className="px-5 py-4 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full flex items-center justify-center bg-[#3f37c9]/10 text-[#3f37c9]">
              {theme === 'dark' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </div>
            <span className="text-sm font-medium text-gray-300">Dark Mode</span>
          </div>
          <button
            onClick={onThemeToggle}
            className={`${theme === 'dark' ? 'bg-[#f72585]' : 'bg-gray-700'} w-12 h-6 rounded-full p-1 transition-colors duration-200`}
          >
            <div className={`${theme === 'dark' ? 'translate-x-6' : 'translate-x-0'} w-4 h-4 rounded-full bg-white shadow-sm transform transition-transform duration-200`} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-2 custom-scrollbar">
          {MENU_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => item.action ? item.action() : handleNavigate(item.path)}
              className="w-full flex items-center gap-4 px-6 py-4 hover:bg-white/5 transition-all duration-200 group border-b border-white/[0.02]"
            >
              {/* Icon Container */}
              <div className={`
                w-10 h-10 rounded-xl flex items-center justify-center shadow-lg transition-transform group-hover:scale-105
                ${item.isLogout ? 'bg-[#f72585] shadow-[#f72585]/20' : 'bg-[#3f37c9] shadow-[#3f37c9]/20'}
              `}>
                <item.icon className="w-5 h-5 text-white" />
              </div>
              
              {/* Label */}
              <span className={`text-sm font-medium transition-colors ${item.isLogout ? 'text-[#f72585]' : 'text-gray-300 group-hover:text-white'}`}>
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </>
  );
};

export default SideMenu;
