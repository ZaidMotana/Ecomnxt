import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, 
  Calendar, 
  Wallet, 
  ShoppingBag, 
  Award, 
  Moon, 
  Bell, 
  Lock, 
  Edit2, 
  Trash2, 
  ChevronRight,
  LogOut
} from 'lucide-react';

const ProfilePage = ({ user, onLogout }) => {
  const navigate = useNavigate();
  
  // Local state for toggles
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(true);
  
  // Load toggle preferences
  useEffect(() => {
    const savedNotif = localStorage.getItem('ecomm_notifications');
    if (savedNotif !== null) setNotifications(JSON.parse(savedNotif));
    
    // Dark mode is enforced by requirements, but we can toggle a dummy state
  }, []);

  // Redirect if not logged in
  useEffect(() => {
    if (!user) {
      navigate('/');
    }
  }, [user, navigate]);

  if (!user) return null;

  // Default values if missing from user object
  const userData = {
    fullName: user.firstName ? `${user.firstName} ${user.lastName || ''}` : 'User Name',
    email: user.email || 'user@example.com',
    phone: user.phone || '+91 XXXXX XXXXX',
    joinedDate: user.joinedDate || 'Jan 2024',
    walletBalance: user.walletBalance || '₹0.00',
    totalOrders: user.totalOrders || 0,
    loyaltyPoints: user.loyaltyPoints || 0,
    avatar: user.firstName ? user.firstName[0].toUpperCase() : 'U'
  };

  const handleNotificationToggle = () => {
    const newState = !notifications;
    setNotifications(newState);
    localStorage.setItem('ecomm_notifications', JSON.stringify(newState));
  };

  const handleDeleteAccount = () => {
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      onLogout();
      navigate('/');
    }
  };

  const ActionRow = ({ icon: Icon, label, value, onClick, isToggle, toggleState, isDestructive }) => (
    <button 
      onClick={onClick}
      className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all duration-200 group
        ${isDestructive 
          ? 'bg-red-500/5 border-red-500/10 hover:bg-red-500/10' 
          : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/10'
        }
      `}
    >
      <div className="flex items-center gap-4">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center
          ${isDestructive ? 'bg-red-500/10 text-red-500' : 'bg-[#3f37c9]/10 text-[#3f37c9]'}
        `}>
          <Icon size={20} />
        </div>
        <span className={`font-medium ${isDestructive ? 'text-red-500' : 'text-gray-200'}`}>
          {label}
        </span>
      </div>

      {isToggle ? (
        <div className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 ${toggleState ? 'bg-[#f72585]' : 'bg-gray-700'}`}>
          <div className={`w-4 h-4 rounded-full bg-white shadow-sm transform transition-transform duration-200 ${toggleState ? 'translate-x-6' : 'translate-x-0'}`} />
        </div>
      ) : (
        <div className="flex items-center gap-2">
          {value && <span className="text-sm text-gray-500">{value}</span>}
          <ChevronRight size={18} className="text-gray-500" />
        </div>
      )}
    </button>
  );

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-24 pb-12 px-4 md:px-8">
      <div className="max-w-2xl mx-auto space-y-8">
        
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">My Profile</h1>
          <p className="text-gray-400">Manage your account settings and preferences</p>
        </div>

        {/* Profile Card */}
        <div className="bg-gradient-to-br from-[#3f37c9]/20 to-[#f72585]/20 border border-white/10 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#3f37c9] to-[#f72585] flex items-center justify-center text-4xl font-bold text-white shadow-xl shadow-[#3f37c9]/30 border-4 border-[#0a0a0a]">
            {userData.avatar}
          </div>
          <div className="flex-1 space-y-2">
            <h2 className="text-2xl font-bold text-white">{userData.fullName}</h2>
            <div className="flex flex-col md:flex-row gap-2 md:gap-6 text-gray-400 text-sm">
              <span>{userData.phone}</span>
              <span className="hidden md:block">•</span>
              <span>{userData.email}</span>
            </div>
          </div>
          <button 
            className="px-6 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 text-white text-sm font-medium transition-colors"
            onClick={() => console.log('Edit Profile')}
          >
            Edit
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Joined', value: userData.joinedDate, icon: Calendar },
            { label: 'Wallet', value: userData.walletBalance, icon: Wallet },
            { label: 'Orders', value: userData.totalOrders, icon: ShoppingBag },
            { label: 'Points', value: userData.loyaltyPoints, icon: Award },
          ].map((stat, index) => (
            <div key={index} className="bg-white/5 border border-white/5 rounded-2xl p-4 flex flex-col items-center justify-center gap-2 text-center hover:bg-white/10 transition-colors">
              <stat.icon className="w-6 h-6 text-[#f72585]" />
              <span className="text-sm text-gray-400">{stat.label}</span>
              <span className="text-lg font-bold text-white">{stat.value}</span>
            </div>
          ))}
        </div>

        {/* Actions Section */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-white px-1">Settings</h3>
          <div className="space-y-3">
            <ActionRow 
              icon={Moon} 
              label="Dark Mode" 
              isToggle 
              toggleState={darkMode}
              onClick={() => setDarkMode(!darkMode)}
            />
            <ActionRow 
              icon={Bell} 
              label="Notifications" 
              isToggle 
              toggleState={notifications}
              onClick={handleNotificationToggle}
            />
            <ActionRow 
              icon={Lock} 
              label="Change Password" 
              onClick={() => console.log('Change Password')}
            />
            <ActionRow 
              icon={Edit2} 
              label="Edit Profile Details" 
              onClick={() => console.log('Edit Profile Details')}
            />
          </div>
        </div>

        {/* Danger Zone */}
        <div className="pt-8 border-t border-white/10">
          <ActionRow 
            icon={Trash2} 
            label="Delete Account" 
            isDestructive
            onClick={handleDeleteAccount}
          />
        </div>

      </div>
    </div>
  );
};

export default ProfilePage;
