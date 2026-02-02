import React, { useState, useEffect } from 'react';
import { Star, Clock, MapPin, ChevronRight, ChevronLeft, Search, Plus, Minus, Store } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const CUISINES = [
  { id: 'dashboard', name: 'Food Dashboard', icon: '🏪', count: 0 },
  { id: 'varieties', name: 'Varieties', icon: '🍲', count: 124 },
  { id: 'thai', name: 'Thai', icon: '🍜', count: 45 },
  { id: 'burger', name: 'Burger', icon: '🍔', count: 28 },
  { id: 'biryani', name: 'Biryani', icon: '🍚', count: 52 },
  { id: 'pizza', name: 'Pizza', icon: '🍕', count: 32 },
];

const RESTAURANTS = [
  { 
    id: 1, 
    name: 'Fast Food', 
    rating: 4.5, 
    time: '30-40 min', 
    location: 'Fast Food', 
    image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=500&auto=format&fit=crop',
    isNew: true,
    tags: ['Burger', 'Fast Food']
  },
  { 
    id: 2, 
    name: 'Food House', 
    rating: 4.5, 
    time: '40-50 min', 
    location: 'road 12, Tejgaon', 
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=500&auto=format&fit=crop',
    isNew: true,
    tags: ['Biryani', 'Thai']
  },
];

const FOOD_ITEMS = [
  // Screenshot items
  { id: 101, name: 'Entomatadas', cuisine: 'varieties', rating: 0.0, time: '30-40 min', price: '₹95', originalPrice: '₹100', discount: '5% OFF', image: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?q=80&w=500&auto=format&fit=crop', description: 'Delicious entomatadas with sauce.', storeId: 2, storeName: 'Food House' },
  { id: 102, name: 'Chicken dum biryani', cuisine: 'biryani', rating: 0.0, time: '40-50 min', price: '₹190', originalPrice: '₹200', discount: '5% OFF', image: 'https://images.unsplash.com/photo-1630855863342-16311d301c56?q=80&w=500&auto=format&fit=crop', description: 'Authentic dum biryani.', storeId: 2, storeName: 'Food House' },
  { id: 103, name: 'Chicken Biryani', cuisine: 'biryani', rating: 0.0, time: '35-45 min', price: '₹238', originalPrice: '₹250', discount: '5% OFF', image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=500&auto=format&fit=crop', description: 'Classic chicken biryani.', storeId: 2, storeName: 'Food House' },
  { id: 104, name: 'Enchiladas Potosinas', cuisine: 'varieties', rating: 0.0, time: '20-30 min', price: '₹10', originalPrice: '₹0', discount: '', image: 'https://images.unsplash.com/photo-1505253758473-96b7015fcd40?q=80&w=500&auto=format&fit=crop', description: 'Traditional enchiladas.', storeId: 2, storeName: 'Food House' },
  
  // Existing/Other items mapped to new cuisines
  { id: 201, name: 'Margherita Pizza', cuisine: 'pizza', rating: 4.3, time: '25-35 min', price: '₹250', image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?q=80&w=500&auto=format&fit=crop', description: 'Classic cheese and tomato pizza.', storeId: 1, storeName: 'Fast Food' },
  { id: 301, name: 'Classic Chicken Burger', cuisine: 'burger', rating: 4.1, time: '20-30 min', price: '₹180', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=500&auto=format&fit=crop', description: 'Juicy chicken patty.', storeId: 1, storeName: 'Fast Food' },
  { id: 401, name: 'Pad Thai', cuisine: 'thai', rating: 4.4, time: '35-45 min', price: '₹220', image: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?q=80&w=500&auto=format&fit=crop', description: 'Stir-fried rice noodle dish.', storeId: 2, storeName: 'Food House' },
];

const FoodPage = ({ onAddToCart, onUpdateQuantity, cartItems }) => {
  const [activeSubCategory, setActiveSubCategory] = useState('dashboard');
  const [activeTab, setActiveTab] = useState('items'); // 'items' or 'restaurants'
  const [searchTerm, setSearchTerm] = useState('');
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Handle reset from Home button
  useEffect(() => {
    if (location.state?.reset) {
      setActiveSubCategory('dashboard');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location.state]);

  // Reset tab when category changes
  useEffect(() => {
    setActiveTab('items');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeSubCategory]);

  const getQuantity = (itemId) => {
    if (!cartItems) return 0;
    const item = cartItems.find(i => i.id === itemId);
    return item ? item.quantity || 1 : 0;
  };

  const renderItemCard = (item) => (
    <div key={item.id} className="bg-white/5 border border-white/5 rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-300 group">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={item.image} 
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 flex flex-col gap-2">
           {item.discount && (
             <span className="px-3 py-1 bg-red-500 text-white text-xs font-bold rounded-full shadow-lg">
               {item.discount}
             </span>
           )}
        </div>
        <button 
          className="absolute top-3 right-3 p-2 rounded-full bg-black/50 text-white hover:bg-red-500 transition-colors backdrop-blur-sm"
        >
          <div className="w-4 h-4">❤️</div>
        </button>
      </div>
      
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-lg font-bold text-white mb-1 group-hover:text-primary transition-colors">{item.name}</h3>
            <p className="text-xs text-gray-400">{item.storeName}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center gap-1 text-yellow-400">
            <Star className="w-3 h-3 fill-current" />
            <span className="text-xs font-bold">{item.rating.toFixed(1)}</span>
          </div>
          <span className="text-gray-600 text-xs">•</span>
          <span className="text-gray-400 text-xs">({Math.floor(Math.random() * 50)})</span>
        </div>

        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-white">{item.price}</span>
            {item.originalPrice && item.originalPrice !== '₹0' && (
              <span className="text-sm text-gray-500 line-through">{item.originalPrice}</span>
            )}
          </div>
          
          {getQuantity(item.id) === 0 ? (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart({ ...item, quantity: 1 });
              }}
              className="h-8 px-4 text-xs bg-primary text-white rounded-lg flex items-center gap-1.5 font-bold uppercase tracking-wider hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all shrink-0"
            >
              <Plus className="w-3 h-3" /> Add
            </button>
          ) : (
            <div className="flex items-center bg-green-500/10 rounded-lg border border-green-500/20 overflow-hidden h-8 shrink-0">
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  onUpdateQuantity(item.id, getQuantity(item.id) - 1);
                }}
                className="w-8 h-full flex items-center justify-center text-green-500 hover:bg-green-500/20 transition-colors"
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="w-8 h-full flex items-center justify-center text-white text-sm font-bold border-x border-green-500/20">
                {getQuantity(item.id)}
              </span>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  onUpdateQuantity(item.id, getQuantity(item.id) + 1);
                }}
                className="w-8 h-full flex items-center justify-center text-green-500 hover:bg-green-500/20 transition-colors"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderStoreCard = (store) => (
    <div key={store.id} className="bg-white/5 border border-white/5 rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-300 group">
      <div className="relative h-28 overflow-hidden">
        <img 
          src={store.image} 
          alt={store.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {store.isNew && (
           <span className="absolute top-3 left-3 px-3 py-1 bg-red-500 text-white text-xs font-bold rounded-full shadow-lg">
             NEW
           </span>
        )}
        <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
           <div className="flex items-center justify-between">
              <span className="px-2 py-1 bg-white/20 backdrop-blur-md rounded text-xs font-bold text-white flex items-center gap-1">
                 <Clock className="w-3 h-3" /> {store.time}
              </span>
           </div>
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-bold text-white mb-1">{store.name}</h3>
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-3">
          <MapPin className="w-4 h-4" />
          <span>{store.location}</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-yellow-400 bg-yellow-400/10 px-2 py-1 rounded">
             <Star className="w-3 h-3 fill-current" />
             <span className="text-xs font-bold">{store.rating}</span>
          </div>
          <button className="px-4 py-2 bg-primary text-white text-xs font-bold rounded-lg hover:bg-primary/80 transition-colors">
            Visit
          </button>
        </div>
      </div>
    </div>
  );

  const RecommendedRestaurantsSection = () => {
    return (
      <div className="w-full h-full flex flex-col">
        <h3 className="text-sm font-bold text-white flex items-center gap-2 uppercase tracking-wider opacity-80 mb-3 shrink-0 border-b border-white/5 pb-2">
          Recommend Restaurants
        </h3>
        <div className="flex-1 overflow-y-auto custom-scrollbar space-y-3 pr-1">
          {RESTAURANTS.length > 0 ? RESTAURANTS.map(store => (
            <div 
              key={store.id}
              className="group flex gap-3 p-3 rounded-xl bg-[#1a1a1a] hover:bg-[#222] transition-all cursor-pointer border border-white/5 hover:border-primary/30"
            >
              <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-900 shrink-0 relative">
                <img src={store.image} alt={store.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
              </div>
              <div className="flex-1 min-w-0 flex flex-col justify-center">
                <h4 className="text-white text-sm font-semibold truncate leading-tight mb-1">{store.name}</h4>
                <p className="text-gray-400 text-[11px] truncate mb-1.5">{store.location}</p>
                <div className="flex items-center gap-3">
                   <div className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-green-500/20 text-green-400 text-[10px] font-bold border border-green-500/20">
                     <Star className="w-2.5 h-2.5 fill-current" /> {store.rating}
                   </div>
                   <div className="flex items-center gap-1 text-[10px] text-gray-500">
                     <Clock className="w-3 h-3" />
                     <span>{store.time}</span>
                   </div>
                </div>
              </div>
            </div>
          )) : (
            <div className="p-6 text-center bg-[#111] rounded-lg border border-white/5 border-dashed">
              <Store className="w-6 h-6 text-gray-600 mx-auto mb-2" />
              <p className="text-gray-500 text-xs">No restaurants found</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderCategoryView = () => {
    const categoryName = CUISINES.find(c => c.id === activeSubCategory)?.name;
    const categoryItems = FOOD_ITEMS.filter(item => item.cuisine === activeSubCategory);
    
    // For now, we show all stores in "Restaurants" tab as per "available in which stores" logic, 
    // but ideally we filter stores that have items of this category.
    // Let's filter stores based on tags matching category name roughly or just show all for demo if tags don't match.
    const categoryStores = RESTAURANTS.filter(store => 
       store.tags.some(tag => tag.toLowerCase() === activeSubCategory.toLowerCase()) || activeSubCategory === 'varieties'
    );

    return (
      <div className="animate-fade-in">
        <div className="flex items-center gap-3 mb-8">
          <button 
            onClick={() => setActiveSubCategory('dashboard')}
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
          >
            <ChevronRight className="w-5 h-5 rotate-180" />
          </button>
          <h2 className="text-2xl font-bold text-white">{categoryName}</h2>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 border-b border-white/10 mb-8">
          <button
            onClick={() => setActiveTab('items')}
            className={`pb-4 text-sm font-medium transition-colors relative ${
              activeTab === 'items' ? 'text-primary' : 'text-gray-400 hover:text-white'
            }`}
          >
            Items ({categoryItems.length})
            {activeTab === 'items' && (
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-t-full"></span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('restaurants')}
            className={`pb-4 text-sm font-medium transition-colors relative ${
              activeTab === 'restaurants' ? 'text-primary' : 'text-gray-400 hover:text-white'
            }`}
          >
            Restaurants ({categoryStores.length})
            {activeTab === 'restaurants' && (
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-t-full"></span>
            )}
          </button>
        </div>

        {/* Content */}
        {activeTab === 'items' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {categoryItems.map(renderItemCard)}
            {categoryItems.length === 0 && (
              <div className="col-span-full py-12 text-center text-gray-500">
                No items found in this category.
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categoryStores.map(renderStoreCard)}
            {categoryStores.length === 0 && (
              <div className="col-span-full py-12 text-center text-gray-500">
                No restaurants found for this category.
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="flex min-h-screen bg-[#0a0a0a] pt-20">
      {/* Toggle Button - Fixed at Left Edge */}
      <button 
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className={`
          fixed left-0 top-1/2 -translate-y-1/2 z-50 
          w-4 h-16 bg-white/5 hover:bg-primary/20 backdrop-blur-md 
          border-y border-r border-white/10 rounded-r-lg 
          flex items-center justify-center transition-all duration-300
          shadow-lg
        `}
        title={isSidebarOpen ? "Close Categories" : "Open Categories"}
      >
        <div className="text-gray-400 hover:text-white transition-colors">
          {isSidebarOpen ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
        </div>
      </button>
      {/* Left Sidebar */}
      <div className={`fixed top-20 bottom-0 overflow-y-auto border-r border-white/5 bg-[#0a0a0a] z-10 hidden lg:block custom-scrollbar transition-all duration-300 ${isSidebarOpen ? 'w-64 opacity-100' : 'w-0 opacity-0 pointer-events-none'}`}>
        <div className="p-4">
          <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 px-2">Categories</h2>
          <div className="space-y-1">
            {CUISINES.map((cuisine) => (
              <button
                key={cuisine.id}
                onClick={() => setActiveSubCategory(cuisine.id)}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200
                  ${activeSubCategory === cuisine.id 
                    ? 'bg-gradient-to-r from-[#3f37c9] to-[#f72585] text-white shadow-lg shadow-primary/25' 
                    : 'text-gray-400 hover:bg-white/5 hover:text-white'}
                `}
              >
                <span className="text-xl">{cuisine.icon}</span>
                <span>{cuisine.name}</span>
                {cuisine.count > 0 && (
                  <span className="ml-auto text-xs opacity-60">{cuisine.count}</span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className={`flex-1 ${isSidebarOpen ? 'lg:ml-64' : 'lg:ml-0'} p-4 md:p-8`}>
    <div className="flex items-center justify-between px-2 overflow-hidden mb-6">
      <h1 className="text-3xl font-bold text-white tracking-tight">Food Shop</h1>
    </div>
        {activeSubCategory !== 'dashboard' ? renderCategoryView() : (
          <div className="space-y-12">
            <div className="hidden lg:grid grid-cols-12 gap-6 items-stretch">
              <div className="col-span-9 flex flex-col gap-6">
                <div className="relative w-full">
                  <input 
                    type="text"
                    placeholder="Search for items..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 rounded-full bg-white/5 border border-white/10 focus:border-primary/50 focus:bg-white/10 text-white placeholder-gray-500 outline-none transition-all"
                  />
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                </div>
                <div className="relative w-full h-64 rounded-3xl overflow-hidden shadow-2xl">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#3f37c9] to-[#f72585] opacity-90"></div>
                  <img 
                    src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop" 
                    alt="Banner" 
                    className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-50"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                  <div className="absolute bottom-0 left-0 p-6 md:p-10">
                    <span className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider mb-3 border border-white/10">
                      Fresh & Fast
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-2">
                      Delicious Food Near You
                    </h2>
                    <p className="text-white/80 text-lg max-w-xl">
                      Get hot meals delivered quickly.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-span-3">
                <div className="bg-[#111] rounded-xl p-4 border border-white/5 h-full shadow-lg overflow-hidden">
                  <RecommendedRestaurantsSection />
                </div>
              </div>
            </div>
            <div className="lg:hidden space-y-6">
              <div className="relative w-full h-48 md:h-64 rounded-3xl overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-r from-[#3f37c9] to-[#f72585] opacity-90"></div>
                <img 
                  src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop" 
                  alt="Banner" 
                  className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-50"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6 md:p-10">
                  <span className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider mb-3 border border-white/10">
                    Fresh & Fast
                  </span>
                  <h2 className="text-3xl md:text-5xl font-bold text-white mb-2">
                    Delicious Food Near You
                  </h2>
                  <p className="text-white/80 text-lg max-w-xl">
                    Get hot meals delivered quickly.
                  </p>
                </div>
              </div>
              <div className="relative w-full">
                <input 
                  type="text"
                  placeholder="Search for items..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-full bg-white/5 border border-white/10 focus:border-primary/50 focus:bg-white/10 text-white placeholder-gray-500 outline-none transition-all"
                />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              </div>
              <div className="bg-[#111] rounded-xl p-4 border border-white/5 max-h-96 overflow-y-auto custom-scrollbar shadow-lg">
                <RecommendedRestaurantsSection />
              </div>
            </div>

            <div className="mb-8">
              <h2 className="text-xl font-bold text-white tracking-wide uppercase mb-4">Food Dashboard</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-6 lg:grid-cols-4 xl:grid-cols-5">
                {FOOD_ITEMS.filter(i => i.name.toLowerCase().includes(searchTerm.toLowerCase())).map(item => renderItemCard(item))}
              </div>
            </div>

            {/* Special Offer */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-bold text-white">Special Offer</h2>
                  <span className="text-green-500 text-xs font-bold bg-green-500/10 px-2 py-0.5 rounded">%</span>
                </div>
                <button className="text-sm text-primary hover:text-white transition-colors">See All</button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-6 lg:grid-cols-4">
                {FOOD_ITEMS.slice(0, 3).map(renderItemCard)}
              </div>
            </div>

            {/* Best Stores Nearby */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white">Best Stores Nearby</h2>
                <button className="text-sm text-primary hover:text-white transition-colors">See All</button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {RESTAURANTS.map(renderStoreCard)}
              </div>
            </div>

            {/* Most Popular Items */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                   <h2 className="text-xl font-bold text-white">Most Popular Items</h2>
                   <span className="text-orange-500">🔥</span>
                </div>
                <button className="text-sm text-primary hover:text-white transition-colors">See All</button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {FOOD_ITEMS.slice(0, 4).map(renderItemCard)}
              </div>
            </div>

            {/* New on Dhalgarwad (App) */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white">New on EcommNxt</h2>
                <button className="text-sm text-primary hover:text-white transition-colors">See All</button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {RESTAURANTS.map(renderStoreCard)}
              </div>
            </div>
            
            {/* Popular Restaurants */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white">Popular Restaurants</h2>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {RESTAURANTS.map(renderStoreCard)}
              </div>
            </div>

            {/* Popular Items Nearby */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white">Popular Items Nearby</h2>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                 {FOOD_ITEMS.slice(0, 4).map(item => (
                   <div key={`pop-${item.id}`} className="flex items-center gap-4 p-3 rounded-xl bg-white/5 border border-white/5 hover:border-primary/50 transition-all">
                      <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover" />
                      <div className="flex-1">
                        <h4 className="text-sm font-bold text-white line-clamp-1">{item.name}</h4>
                        <div className="flex items-center gap-1 text-yellow-400 text-xs mb-1">
                           <Star className="w-3 h-3 fill-current" />
                           <span>{item.rating.toFixed(1)}</span>
                        </div>
                        <div className="flex justify-between items-center">
                           <span className="text-sm font-bold text-white">{item.price}</span>
                           {getQuantity(item.id) === 0 ? (
                             <button
                               onClick={(e) => {
                                 e.stopPropagation();
                                 onAddToCart({ ...item, quantity: 1 });
                               }}
                               className="h-7 px-3 text-[10px] bg-primary text-white rounded-lg flex items-center gap-1.5 font-bold uppercase tracking-wider hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all shrink-0"
                             >
                               <Plus className="w-2.5 h-2.5" /> Add
                             </button>
                           ) : (
                             <div className="flex items-center bg-green-500/10 rounded-lg border border-green-500/20 overflow-hidden h-7 shrink-0">
                               <button 
                                 onClick={(e) => {
                                   e.stopPropagation();
                                   onUpdateQuantity(item.id, getQuantity(item.id) - 1);
                                 }}
                                 className="w-7 h-full flex items-center justify-center text-green-500 hover:bg-green-500/20 transition-colors"
                               >
                                 <Minus className="w-2.5 h-2.5" />
                               </button>
                               <span className="w-6 h-full flex items-center justify-center text-white text-xs font-bold border-x border-green-500/20">
                                 {getQuantity(item.id)}
                               </span>
                               <button 
                                 onClick={(e) => {
                                   e.stopPropagation();
                                   onUpdateQuantity(item.id, getQuantity(item.id) + 1);
                                 }}
                                 className="w-7 h-full flex items-center justify-center text-green-500 hover:bg-green-500/20 transition-colors"
                               >
                                 <Plus className="w-2.5 h-2.5" />
                               </button>
                             </div>
                           )}
                        </div>
                      </div>
                   </div>
                 ))}
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};

export default FoodPage;
