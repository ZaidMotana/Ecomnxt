import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ShoppingCart, Utensils, Pill, ShoppingBag, Truck } from 'lucide-react';

const MODULES = [
  { id: 'grocery', name: 'Grocery', icon: ShoppingCart, path: '/grocery', color: 'from-green-500 to-emerald-700' },
  { id: 'food', name: 'Food', icon: Utensils, path: '/food', color: 'from-orange-500 to-red-600' },
  { id: 'pharmacy', name: 'Pharmacy', icon: Pill, path: '/pharmacy', color: 'from-blue-500 to-cyan-600' },
  { id: 'ecommerce', name: 'Ecommerce', icon: ShoppingBag, path: '/ecommerce', color: 'from-purple-500 to-indigo-600' },
  { id: 'parcel', name: 'Parcel', icon: Truck, path: '/parcel', color: 'from-yellow-500 to-amber-600' },
];

const ModuleSwitcher = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname.startsWith(path);

  // Hide on Landing Page
  if (location.pathname === '/') return null;

  return (
    <div className="fixed right-0 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-3 p-3 bg-gray-900/90 backdrop-blur-md border border-white/10 rounded-l-2xl shadow-2xl transition-all duration-300 w-20 hover:w-64 group">
      {MODULES.map((module) => {
        const active = isActive(module.path);
        return (
          <button
            key={module.id}
            onClick={() => navigate(module.path)}
            className={`
              relative flex items-center p-3 rounded-xl transition-all duration-300 overflow-hidden
              ${active
                ? `bg-gradient-to-r ${module.color} text-white shadow-lg`
                : 'text-gray-400 hover:text-white hover:bg-white/10'}
            `}
          >
            {/* Icon */}
            <div className="min-w-[24px] flex items-center justify-center">
               <module.icon className={`w-6 h-6 ${active ? 'text-white' : ''}`} />
            </div>

            {/* Text Label - Revealed on Hover */}
            <span className={`
              ml-4 font-bold text-base whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-300 delay-75 transform translate-x-4 group-hover:translate-x-0
              ${active ? 'text-white' : 'text-gray-300'}
            `}>
              {module.name}
            </span>

            {/* Active Indicator (Left Bar) */}
            {active && (
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-white rounded-r-full"></div>
            )}
          </button>
        );
      })}
    </div>
  );
};

export default ModuleSwitcher;
