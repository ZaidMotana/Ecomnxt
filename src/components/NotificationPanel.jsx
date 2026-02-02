import React, { useEffect } from 'react';
import { Bell, X } from 'lucide-react';

const NotificationPanel = ({ isOpen, onClose }) => {
  // Handle ESC key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <>
      {/* Invisible backdrop to handle outside clicks */}
      <div 
        className="fixed inset-0 z-[60]" 
        onClick={onClose}
      ></div>

      {/* Panel */}
      <div className="absolute top-16 right-0 md:right-20 w-80 bg-gray-900 border border-white/10 rounded-2xl shadow-2xl z-[70] animate-fade-in-up origin-top-right overflow-hidden">
        <div className="p-4 border-b border-white/5 flex items-center justify-between bg-white/5">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-secondary" />
            <h3 className="font-bold text-white text-sm">Notifications</h3>
          </div>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-8 flex flex-col items-center justify-center text-center space-y-3 min-h-[200px]">
          <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center">
            <Bell className="w-6 h-6 text-gray-500" />
          </div>
          <p className="text-gray-400 text-sm">No new notifications</p>
          <p className="text-xs text-gray-600">We'll let you know when something important arrives.</p>
        </div>
      </div>
    </>
  );
};

export default NotificationPanel;
