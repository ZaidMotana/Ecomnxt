import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Search, Plus, Minus, Check, Clock, ShieldCheck, Percent, ChevronRight, ChevronLeft, Heart, Star, Store, MapPin } from 'lucide-react';
import ModuleSwitcher from './ModuleSwitcher';

const CATEGORIES = [
  { id: 'dashboard', name: 'Pharmacy Dashboard', icon: '⚕️' },
  { id: 'medicines', name: 'Medicines', icon: '💊' },
  { id: 'personal', name: 'Personal Care', icon: '🧴' },
  { id: 'baby', name: 'Baby Care', icon: '👶' },
  { id: 'devices', name: 'Health Devices', icon: '🩺' },
  { id: 'supplements', name: 'Vitamins & Supplements', icon: '🧪' },
  { id: 'ayurveda', name: 'Ayurveda', icon: '🌿' },
  { id: 'sexual', name: 'Sexual Wellness', icon: '💑' },
];

const MOCK_PRODUCTS = [
  // Medicines
  { id: 1, name: 'Crocin 240', price: '₹92', originalPrice: '₹115', discount: '20% OFF', category: 'medicines', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=500&auto=format&fit=crop', rating: 4.5 },
  { id: 2, name: 'Paracetamol', price: '₹30', category: 'medicines', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=500&auto=format&fit=crop' },
  { id: 3, name: 'ADUSOL Cough Syrup', price: '₹180', originalPrice: '₹190', discount: '5% OFF', category: 'medicines', image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?q=80&w=500&auto=format&fit=crop' },
  
  // Personal Care
  { id: 4, name: 'Dettol Antiseptic Liquid', price: '₹238', originalPrice: '₹250', discount: '5% OFF', category: 'personal', image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?q=80&w=500&auto=format&fit=crop' },
  { id: 5, name: 'DESONEX Cream', price: '₹171', originalPrice: '₹190', discount: '10% OFF', category: 'personal', image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=500&auto=format&fit=crop' },
  { id: 6, name: 'Hand Sanitizer', price: '₹50', category: 'personal', image: 'https://images.unsplash.com/photo-1584634731339-252c581abfc5?q=80&w=500&auto=format&fit=crop' },
  
  // Supplements
  { id: 7, name: 'Vitamin-C Tablets', price: '₹29', originalPrice: '₹30', discount: '3% OFF', category: 'supplements', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=500&auto=format&fit=crop' },
  { id: 8, name: 'Multivitamin', price: '₹120', category: 'supplements', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=500&auto=format&fit=crop' },
  
  // Ayurveda
  { id: 9, name: 'Green Oil', price: '₹63', originalPrice: '₹70', discount: '10% OFF', category: 'ayurveda', image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfbc8?q=80&w=500&auto=format&fit=crop' },
  { id: 10, name: 'Dabur Honitus', price: '₹15', originalPrice: '₹16', discount: '2% OFF', category: 'ayurveda', image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?q=80&w=500&auto=format&fit=crop' },
  
  // Devices
  { id: 11, name: 'Digital Thermometer', price: '₹162', originalPrice: '₹170', discount: '5% OFF', category: 'devices', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=500&auto=format&fit=crop' },
  { id: 12, name: 'N95 Mask', price: '₹45', category: 'devices', image: 'https://images.unsplash.com/photo-1586942593568-29361efcd571?q=80&w=500&auto=format&fit=crop' },
  
  // Baby Care
  { id: 13, name: 'Pampers Diapers', price: '₹399', weight: '20 pcs', category: 'baby', image: 'https://images.unsplash.com/photo-1563565375-f3fdf5d6c46c?q=80&w=500&auto=format&fit=crop' },
  { id: 14, name: 'Baby Oil', price: '₹150', weight: '100ml', category: 'baby', image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=500&auto=format&fit=crop' },
  // More Items
  { id: 15, name: 'Digene', price: '₹22', originalPrice: '₹25', discount: '12% OFF', category: 'medicines', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=500&auto=format&fit=crop' },
  { id: 16, name: 'Volini Spray', price: '₹140', originalPrice: '₹160', discount: '12% OFF', category: 'medicines', image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=500&auto=format&fit=crop' },
  { id: 17, name: 'Band-Aid', price: '₹5', category: 'personal', image: 'https://images.unsplash.com/photo-1584634731339-252c581abfc5?q=80&w=500&auto=format&fit=crop' },
  { id: 18, name: 'ORS Pack', price: '₹20', category: 'supplements', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=500&auto=format&fit=crop' },
];

const MOCK_STORES = [
  { id: 1, name: 'HealthPlus Pharmacy', category: 'Chemist & Druggist', image: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?q=80&w=500&auto=format&fit=crop', rating: 4.8, time: '15 mins' },
  { id: 2, name: 'Apollo Pharmacy', category: 'Medical Store', image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?q=80&w=500&auto=format&fit=crop', rating: 4.6, time: '20 mins' },
  { id: 3, name: 'MedPlus', category: 'Pharmacy Chain', image: 'https://images.unsplash.com/photo-1576602976047-174e57a47881?q=80&w=500&auto=format&fit=crop', rating: 4.5, time: '25 mins' },
  { id: 4, name: 'Wellness Forever', category: '24/7 Pharmacy', image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?q=80&w=500&auto=format&fit=crop', rating: 4.7, time: '10 mins' },
  // More Stores
  { id: 5, name: 'CareChemists', category: 'Chemist', image: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?q=80&w=500&auto=format&fit=crop', rating: 4.2, time: '30 mins' },
  { id: 6, name: 'LifeLine Pharmacy', category: 'Medical Store', image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?q=80&w=500&auto=format&fit=crop', rating: 4.4, time: '35 mins' },
  { id: 7, name: '24x7 Meds', category: '24/7 Pharmacy', image: 'https://images.unsplash.com/photo-1576602976047-174e57a47881?q=80&w=500&auto=format&fit=crop', rating: 4.3, time: '40 mins' },
];

const BEST_STORES_NEARBY = [
  { id: 1, name: 'HealthPlus Pharmacy', distance: '2 km', image: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?q=80&w=500&auto=format&fit=crop', rating: 4.8, time: '15 mins' },
  { id: 2, name: 'Apollo Pharmacy', distance: '3.5 km', image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?q=80&w=500&auto=format&fit=crop', rating: 4.6, time: '25 mins' },
  { id: 3, name: 'MedPlus', distance: '5 km', image: 'https://images.unsplash.com/photo-1576602976047-174e57a47881?q=80&w=500&auto=format&fit=crop', rating: 4.5, time: '30 mins' },
  { id: 4, name: 'Wellness Forever', distance: '6 km', image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?q=80&w=500&auto=format&fit=crop', rating: 4.3, time: '35 mins' },
];

const NEW_ON_ECOMNXT = [
  { id: 1, name: 'NetMeds Direct', status: 'Open', distance: '4 km', image: 'https://images.unsplash.com/photo-1576602976047-174e57a47881?q=80&w=500&auto=format&fit=crop', rating: 4.9, time: '20 mins' },
  { id: 2, name: 'PharmEasy Hub', status: 'Closed', distance: '8 km', image: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?q=80&w=500&auto=format&fit=crop', rating: 4.2, time: 'Closed' },
  { id: 3, name: '1mg Express', status: 'Open', distance: '5 km', image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?q=80&w=500&auto=format&fit=crop', rating: 4.7, time: '30 mins' },
];

const POPULAR_ITEMS_NEARBY = [
  { id: 101, name: 'Crocin 240', price: '₹92', discount: '20%', rating: 4.5, image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=500&auto=format&fit=crop', weight: '15 tabs' },
  { id: 102, name: 'Dettol Liquid', price: '₹238', discount: '5%', rating: 4.8, image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?q=80&w=500&auto=format&fit=crop', weight: '500ml' },
  { id: 103, name: 'Vitamin-C', price: '₹29', discount: '', rating: 4.3, image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=500&auto=format&fit=crop', weight: '10 tabs' },
  { id: 104, name: 'Digital Thermometer', price: '₹162', discount: '5%', rating: 4.7, image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=500&auto=format&fit=crop', weight: '1 pc' },
];

const PharmacyPage = ({ location, onAddToCart, onUpdateQuantity, cartItems, activeCategory }) => {
  const navigate = useNavigate();
  const routerLocation = useLocation();
  const [activeSubCategory, setActiveSubCategory] = useState('dashboard');
  const [activeTab, setActiveTab] = useState('item');
  const [searchTerm, setSearchTerm] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Scroll to top when activeSubCategory changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveTab('item');
  }, [activeSubCategory]);

  // Handle Home button click reset
  useEffect(() => {
    if (routerLocation.state?.reset) {
      setActiveSubCategory('dashboard');
    }
  }, [routerLocation.state]);

  const baseFiltered = MOCK_PRODUCTS.filter(product => 
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const filteredProducts = (activeSubCategory === 'dashboard' || activeSubCategory === 'all')
    ? baseFiltered
    : baseFiltered.filter(product => product.category === activeSubCategory);

  const getQuantity = (productId) => {
    const item = cartItems.find(item => item.id === productId);
    return item ? item.quantity || 1 : 0;
  };

  const isLocationSet = location && location !== 'Select Location';

  const ProductCard = ({ product, qty, onAdd, onUpdateQty, variant = 'default', className = '' }) => {
    const isSmall = variant === 'small';

    return (
      <div className={`bg-[#111] rounded-2xl overflow-hidden border border-white/5 hover:shadow-lg hover:border-primary/30 transition-all group flex flex-col h-full ${className}`}>
        {/* Image Area */}
        <div className={`relative ${isSmall ? 'aspect-[4/3]' : 'aspect-square'} overflow-hidden bg-gray-900 shrink-0`}>
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          
          {/* Discount Badge */}
          {product.discount && (
            <div className={`absolute top-2 left-2 ${isSmall ? 'px-1.5 py-0.5 text-[9px]' : 'px-2 py-1 text-[10px]'} bg-secondary text-white font-bold rounded-md shadow-lg z-10`}>
              {product.discount} {product.discount.includes('OFF') ? '' : 'OFF'}
            </div>
          )}

          {/* Heart Button */}
          <button className="absolute top-2 right-2 w-6 h-6 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white hover:bg-[#f72585] transition-colors z-10 opacity-0 group-hover:opacity-100">
             <Heart className="w-3 h-3" />
          </button>

          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>
        
        {/* Info Area */}
        <div className={`flex flex-col flex-1 ${isSmall ? 'p-3 gap-2' : 'p-4 gap-3'}`}>
          <div className="flex-1">
            <h3 className={`font-medium text-white truncate ${isSmall ? 'text-xs' : 'text-sm'} mb-1`}>{product.name}</h3>
            {product.weight && <p className="text-[10px] text-gray-500">{product.weight}</p>}
            {product.rating && (
              <div className="flex items-center gap-1 mt-1">
                 <Star className="w-2.5 h-2.5 text-yellow-500 fill-yellow-500" />
                 <span className="text-[10px] text-gray-400">{product.rating}</span>
              </div>
            )}
          </div>
          
          <div className="flex items-end justify-between gap-2 mt-auto">
            <div className="flex flex-col">
               <span className={`text-white font-bold ${isSmall ? 'text-sm' : 'text-base'}`}>{product.price}</span>
               {product.originalPrice && (
                 <span className="text-gray-600 text-[10px] line-through leading-none">{product.originalPrice}</span>
               )}
            </div>
            
            {qty === 0 ? (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onAdd(product);
                }}
                className={`
                  ${isSmall ? 'h-7 px-3 text-[10px]' : 'h-8 px-4 text-xs'} 
                  bg-primary text-white rounded-lg flex items-center gap-1.5 font-bold uppercase tracking-wider hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all shrink-0
                `}
              >
                <Plus className={`${isSmall ? 'w-2.5 h-2.5' : 'w-3 h-3'}`} /> Add
              </button>
            ) : (
              <div className={`flex items-center bg-green-500/10 rounded-lg border border-green-500/20 overflow-hidden ${isSmall ? 'h-7' : 'h-8'} shrink-0`}>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    onUpdateQty(product.id, qty - 1);
                  }}
                  className={`${isSmall ? 'w-7' : 'w-8'} h-full flex items-center justify-center text-green-500 hover:bg-green-500/20 transition-colors`}
                >
                  <Minus className={`${isSmall ? 'w-2.5 h-2.5' : 'w-3 h-3'}`} />
                </button>
                <span className={`${isSmall ? 'w-6' : 'w-8'} h-full flex items-center justify-center text-white ${isSmall ? 'text-xs' : 'text-sm'} font-bold border-x border-green-500/20`}>
                  {qty}
                </span>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    onUpdateQty(product.id, qty + 1);
                  }}
                  className={`${isSmall ? 'w-7' : 'w-8'} h-full flex items-center justify-center text-green-500 hover:bg-green-500/20 transition-colors`}
                >
                  <Plus className={`${isSmall ? 'w-2.5 h-2.5' : 'w-3 h-3'}`} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const SpecialOfferSection = () => {
    const discountedProducts = MOCK_PRODUCTS.filter(p => p.discount).slice(0, 8);

    if (discountedProducts.length === 0) return null;

    return (
      <div className="mb-16">
        <SectionHeader 
          title="Special Offer" 
          icon={<Percent className="w-5 h-5" />}
          action={
            <button className="text-xs font-bold text-[#f72585] hover:text-white transition-colors uppercase tracking-wider border border-[#f72585]/30 px-3 py-1 rounded-full hover:bg-[#f72585]">
              See All
            </button>
          }
        />

        <div className="relative group">
          <div className="flex overflow-x-auto gap-4 pb-4 scrollbar-hide snap-x snap-mandatory">
            {discountedProducts.map(product => (
               <ProductCard 
                 key={product.id}
                 product={product}
                 qty={getQuantity(product.id)}
                 onAdd={onAddToCart}
                 onUpdateQty={onUpdateQuantity}
                 className="min-w-[200px] w-[200px] snap-start"
               />
            ))}
          </div>
          
          {/* Navigation Arrows (Desktop) */}
          <button className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-black/80 text-white shadow-lg items-center justify-center hidden group-hover:flex hover:bg-[#f72585] transition-colors z-10 border border-white/10">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-8 h-8 rounded-full bg-black/80 text-white shadow-lg items-center justify-center hidden group-hover:flex hover:bg-[#f72585] transition-colors z-10 border border-white/10">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  };

  const SectionHeader = ({ title, icon, action, subtitle }) => (
    <div className="flex items-end justify-between mb-6 border-b border-white/5 pb-4">
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-3">
          <div className="w-1 h-6 bg-primary rounded-full shadow-[0_0_10px_rgba(63,55,201,0.5)]"></div>
          <h2 className="text-xl font-bold text-white tracking-wide uppercase flex items-center gap-2">
            {icon && <span className="text-primary">{icon}</span>}
            {title}
          </h2>
        </div>
        {subtitle && <p className="text-gray-500 text-xs pl-4 ml-1">{subtitle}</p>}
      </div>
      {action && (
        <div className="mb-1">
          {action}
        </div>
      )}
    </div>
  );

  const StoreCard = ({ store, isNew }) => (
    <div className="min-w-[300px] bg-[#111] rounded-2xl p-4 border border-white/5 snap-start hover:border-primary/30 transition-all cursor-pointer group relative overflow-hidden">
      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-white/5 to-transparent rounded-bl-full -mr-10 -mt-10 transition-all group-hover:from-primary/10"></div>
      
      <div className="flex items-center gap-4 relative z-10">
        <div className="relative">
          <img src={store.image} alt={store.name} className="w-16 h-16 rounded-xl object-cover border border-white/10 group-hover:border-primary/50 transition-colors shadow-lg" />
          {isNew && (
            <span className="absolute -top-2 -left-2 bg-blue-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded shadow-lg">
              NEW
            </span>
          )}
          {store.rating && (
            <div className="absolute -bottom-2 -right-2 bg-[#1a1a1a] border border-white/10 flex items-center gap-1 px-1.5 py-0.5 rounded-lg shadow-lg">
              <Star className="w-2 h-2 text-yellow-500 fill-yellow-500" />
              <span className="text-[10px] text-white font-bold">{store.rating}</span>
            </div>
          )}
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="text-white font-bold text-lg truncate group-hover:text-primary transition-colors">{store.name}</h3>
          <p className="text-gray-500 text-xs mb-1 truncate">{store.distance || '2.5 km'} • {store.time || '30 mins'}</p>
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-green-400 bg-green-500/10 px-2 py-0.5 rounded border border-green-500/20">
              {store.status || 'Open Now'}
            </span>
            <span className="text-[10px] text-gray-400 flex items-center gap-1">
              <ShieldCheck className="w-2.5 h-2.5" /> Safety Checked
            </span>
          </div>
        </div>
      </div>
    </div>
  );

  const RecommendedStoresSection = () => {
    if (!isLocationSet) return null;

    return (
      <div className="w-full h-full flex flex-col">
        <h3 className="text-sm font-bold text-white flex items-center gap-2 uppercase tracking-wider opacity-80 mb-3 shrink-0 border-b border-white/5 pb-2">
          Recommended Stores
        </h3>
        
        <div className="flex-1 overflow-y-auto custom-scrollbar space-y-3 pr-1">
          {MOCK_STORES.length > 0 ? MOCK_STORES.map(store => (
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
                <p className="text-gray-400 text-[11px] truncate mb-1.5">{store.category}</p>
                <div className="flex items-center gap-3">
                   <div className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-green-500/20 text-green-400 text-[10px] font-bold border border-green-500/20">
                     <Star className="w-2.5 h-2.5 fill-current" /> {store.rating || 4.5}
                   </div>
                   <div className="flex items-center gap-1 text-[10px] text-gray-500">
                     <Clock className="w-3 h-3" />
                     <span>{store.time || '20 mins'}</span>
                   </div>
                </div>
              </div>
            </div>
          )) : (
            <div className="p-6 text-center bg-[#111] rounded-lg border border-white/5 border-dashed">
              <Store className="w-6 h-6 text-gray-600 mx-auto mb-2" />
              <p className="text-gray-500 text-xs">No stores found</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  const BestStoresSection = () => (
    <div className="mb-12">
      <SectionHeader 
        title="Best Stores Nearby" 
        subtitle="Top rated pharmacies in your area"
        action={
          <button className="text-xs font-bold text-primary hover:text-white transition-colors uppercase tracking-wider border border-primary/30 px-3 py-1 rounded-full hover:bg-primary">
            See All
          </button>
        }
      />
      <div className="flex overflow-x-auto gap-4 pb-4 scrollbar-hide snap-x">
        {BEST_STORES_NEARBY.map(store => (
          <StoreCard key={store.id} store={store} />
        ))}
      </div>
    </div>
  );

  const MostPopularItemsSection = () => (
    <div className="mb-12">
      <SectionHeader 
        title="Most Popular Medicines" 
        subtitle="Trending products near you"
        action={
          <button className="text-xs font-bold text-primary hover:text-white transition-colors uppercase tracking-wider border border-primary/30 px-3 py-1 rounded-full hover:bg-primary">
            See All
          </button>
        }
      />
      <div className={`grid grid-cols-2 sm:grid-cols-4 gap-4 ${!isSidebarOpen ? 'lg:grid-cols-5' : ''}`}>
        {MOCK_PRODUCTS.slice(0, 10).map(product => (
           <ProductCard 
             key={product.id}
             product={product}
             qty={getQuantity(product.id)}
             onAdd={onAddToCart}
             onUpdateQty={onUpdateQuantity}
             variant="small"
           />
        ))}
      </div>
    </div>
  );

  const NewStoresSection = () => (
    <div className="mb-12">
      <SectionHeader 
        title="New on EcommNxt" 
        subtitle="Explore newly added pharmacies"
        action={
          <span className="text-[10px] bg-blue-600 text-white px-2 py-0.5 rounded uppercase font-bold tracking-wider">
            Fresh Arrivals
          </span>
        }
      />
      <div className="flex overflow-x-auto gap-4 pb-4 scrollbar-hide snap-x">
        {NEW_ON_ECOMNXT.map(store => (
          <StoreCard key={store.id} store={store} isNew={true} />
        ))}
      </div>
    </div>
  );

  const PopularStoresSection = () => (
    <div className="mb-12">
      <SectionHeader title="Popular Pharmacies" subtitle="Customer favorites" />
      <div className={`grid grid-cols-2 md:grid-cols-4 gap-4 ${!isSidebarOpen ? 'lg:grid-cols-5' : ''}`}>
        {BEST_STORES_NEARBY.map(store => (
          <div key={store.id} className="bg-[#111] rounded-2xl overflow-hidden border border-white/5 hover:border-primary/50 transition-all cursor-pointer group shadow-lg">
            <div className="h-28 overflow-hidden relative">
              <img src={store.image} alt={store.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm px-2 py-1 rounded-lg text-[10px] text-white flex items-center gap-1 border border-white/10">
                <Star className="w-2.5 h-2.5 fill-yellow-500 text-yellow-500" /> {store.rating}
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-2 left-2 right-2">
                <h3 className="text-white font-bold text-sm truncate shadow-black drop-shadow-md">{store.name}</h3>
              </div>
            </div>
            <div className="p-3 bg-[#161616]">
              <p className="text-gray-400 text-xs truncate flex items-center gap-1">
                <MapPin className="w-3 h-3" /> 123 Main Street
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const PopularItemsNearbySection = () => (
    <div className="mb-12">
      <SectionHeader title="Popular Items Nearby" subtitle="Quick grabs" />
      <div className={`grid grid-cols-2 sm:grid-cols-4 gap-4 ${!isSidebarOpen ? 'lg:grid-cols-5' : ''}`}>
        {POPULAR_ITEMS_NEARBY.map(item => (
           <ProductCard 
             key={item.id}
             product={item}
             qty={getQuantity(item.id)}
             onAdd={onAddToCart}
             onUpdateQty={onUpdateQuantity}
             variant="small"
           />
        ))}
      </div>
    </div>
  );

  const MoreStoresSection = () => (
    <div className="mb-12">
      <SectionHeader 
        title="More Pharmacies" 
        subtitle="All available stores"
        action={
          <div className="flex gap-2">
            {['All', 'Delivery', 'Take Away'].map(filter => (
              <button key={filter} className="px-3 py-1 rounded-full bg-[#1a1a1a] border border-white/10 text-[10px] font-bold text-gray-400 hover:bg-primary hover:text-white hover:border-primary transition-all uppercase tracking-wider">
                {filter}
              </button>
            ))}
          </div>
        }
      />
      <div className="flex overflow-x-auto gap-4 pb-4 scrollbar-hide snap-x">
        {MOCK_STORES.map(store => (
          <StoreCard key={store.id} store={store} />
        ))}
        {BEST_STORES_NEARBY.map(store => (
          <StoreCard key={`more-${store.id}`} store={store} />
        ))}
      </div>
    </div>
  );

  const renderCategoryView = () => {
    const currentCategory = CATEGORIES.find(c => c.id === activeSubCategory);
    
    return (
      <div className="w-full animate-fadeIn">
        {/* Category Header */}
        <div className="flex items-center gap-4 mb-8">
           <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-3xl shadow-lg">
             {currentCategory?.icon}
           </div>
           <div>
             <h2 className="text-3xl font-bold text-white tracking-tight">{currentCategory?.name}</h2>
             <p className="text-gray-400 text-sm mt-1">{filteredProducts.length} items available</p>
           </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-white/10 mb-8">
            <button 
                onClick={() => setActiveTab('item')}
                className={`flex-1 md:flex-none md:w-40 py-4 text-center text-sm font-bold uppercase tracking-wider relative transition-colors ${activeTab === 'item' ? 'text-primary' : 'text-gray-400 hover:text-white'}`}
            >
                Items
                {activeTab === 'item' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-primary shadow-[0_0_10px_rgba(247,37,133,0.5)]"></div>}
            </button>
            <button 
                onClick={() => setActiveTab('stores')}
                className={`flex-1 md:flex-none md:w-40 py-4 text-center text-sm font-bold uppercase tracking-wider relative transition-colors ${activeTab === 'stores' ? 'text-primary' : 'text-gray-400 hover:text-white'}`}
            >
                Stores
                {activeTab === 'stores' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-primary shadow-[0_0_10px_rgba(247,37,133,0.5)]"></div>}
            </button>
        </div>

        {/* Content */}
        {activeTab === 'item' ? (
            <div className={`grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-6 ${isSidebarOpen ? 'lg:grid-cols-3 xl:grid-cols-4' : 'lg:grid-cols-4 xl:grid-cols-5'}`}>
                {filteredProducts.map(product => (
                    <ProductCard 
                        key={product.id}
                        product={product}
                        qty={getQuantity(product.id)}
                        onAdd={onAddToCart}
                        onUpdateQty={onUpdateQuantity}
                        variant="small"
                    />
                ))}
            </div>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                 {[...MOCK_STORES, ...BEST_STORES_NEARBY].map((store, index) => (
                    <StoreCard key={`${store.id}-${index}`} store={store} />
                 ))}
            </div>
        )}
      </div>
    );
  };

  const CategorySlider = () => (
    <div className="mb-8 overflow-x-auto pb-2 scrollbar-hide">
      <div className="flex gap-4 min-w-max">
        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            onClick={() => setActiveSubCategory(cat.id)}
            className={`
              flex flex-col items-center gap-2 p-3 rounded-xl transition-all duration-300 min-w-[80px]
              ${activeSubCategory === cat.id 
                ? 'bg-primary text-white shadow-lg shadow-primary/25 scale-105' 
                : 'bg-[#111] text-gray-400 hover:bg-white/5 hover:text-white'}
            `}
          >
            <span className="text-2xl">{cat.icon}</span>
            <span className="text-xs font-medium whitespace-nowrap">{cat.name.split(' ')[0]}</span>
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-black pt-20 px-4 md:px-6 flex flex-col relative group/page">
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.02);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.2);
        }
      `}</style>
      
      {/* Toggle Button - Fixed at Left Edge */}
      <button 
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className={`
          fixed left-0 top-1/2 -translate-y-1/2 z-50 
          w-4 h-16 bg-white/5 hover:bg-primary/20 backdrop-blur-md 
          border-y border-r border-white/10 rounded-r-lg 
          flex items-center justify-center transition-all duration-300
          group/toggle cursor-pointer shadow-lg
        `}
        title={isSidebarOpen ? "Close Categories" : "Open Categories"}
      >
        <div className="text-gray-400 group-hover/toggle:text-white transition-colors">
          {isSidebarOpen ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
        </div>
      </button>

      <div className="flex flex-col lg:flex-row items-start relative">
      
        {/* Left Sidebar Wrapper (Desktop) */}
        <div className={`
          hidden md:flex flex-col shrink-0 sticky top-20 h-[calc(100vh-5rem)] z-30 transition-all duration-300 ease-in-out
          ${isSidebarOpen ? 'w-64 mr-6 opacity-100' : 'w-0 mr-0 opacity-0 pointer-events-none'}
        `}>
          {/* Sidebar Content Container */}
          <div className="w-64 h-full overflow-y-auto bg-black border-r border-white/5 custom-scrollbar">
            <h3 className="text-gray-500 text-xs font-bold uppercase tracking-wider px-4 mb-4 mt-6">Categories</h3>
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveSubCategory(cat.id)}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-r-full transition-all duration-200 group relative border-l-4
                  ${activeSubCategory === cat.id 
                    ? 'bg-gradient-to-r from-primary/20 to-transparent border-primary text-white' 
                    : 'border-transparent text-gray-400 hover:text-white hover:bg-white/5'}
                `}
              >
                <span className="text-xl">{cat.icon}</span>
                <div className="text-left">
                  <span className={`block text-sm font-medium ${activeSubCategory === cat.id ? 'text-white' : 'text-gray-400 group-hover:text-white'}`}>
                    {cat.name}
                  </span>
                  <span className="text-[10px] text-gray-600">
                     {MOCK_PRODUCTS.filter(p => p.category === cat.id).length} items
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Content Container (Main + Right) */}
        <div className="flex-1 min-w-0">
          
          {/* Main Content */}
          <div className="py-6 min-w-0 pb-20">

            <div className="space-y-8">
              
              {/* Header Title */}
              <div className="flex items-center justify-between px-2 overflow-hidden">
                <h1 className="text-3xl font-bold text-white tracking-tight">{activeCategory || 'Pharmacy'} Shop</h1>
              </div>

              {isLocationSet ? (
                activeSubCategory !== 'dashboard' ? renderCategoryView() : (
                <>
                  {/* Desktop Layout (>=1024px) */}
                  <div className="hidden lg:grid grid-cols-12 gap-6 items-stretch">
                    {/* Left Column: Search Bar + Banner */}
                    <div className="col-span-9 flex flex-col gap-6">
                      {/* Search Bar */}
                      <div className="relative w-full">
                        <input 
                          type="text"
                          placeholder={`Search for ${activeCategory?.toLowerCase() || 'medicines'}...`}
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="w-full pl-12 pr-4 py-3 rounded-full bg-white/5 border border-white/10 focus:border-primary/50 focus:bg-white/10 text-white placeholder-gray-500 outline-none transition-all"
                        />
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                      </div>

                      {/* Banner */}
                      <div className="relative w-full h-64 rounded-3xl overflow-hidden shadow-2xl">
                        <div className="absolute inset-0 bg-gradient-to-r from-[#3f37c9] to-[#f72585] opacity-90"></div>
                        <img 
                          src="https://images.unsplash.com/photo-1585435557343-3b092031a831?q=80&w=1200&auto=format&fit=crop" 
                          alt="Pharmacy Banner" 
                          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-50"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                        <div className="absolute bottom-0 left-0 p-6 md:p-10">
                          <span className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider mb-3 border border-white/10">
                            Safe & Trusted
                          </span>
                          <h2 className="text-3xl md:text-5xl font-bold text-white mb-2">
                            Healthcare at Home
                          </h2>
                          <p className="text-white/80 text-lg max-w-xl">
                            Get medicines delivered in 15 minutes.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Right Column: Recommended Stores */}
                    <div className="col-span-3">
                      <div className="bg-[#111] rounded-xl p-4 border border-white/5 h-[330px] shadow-lg overflow-hidden">
                         <RecommendedStoresSection />
                      </div>
                    </div>
                  </div>

                  {/* Tablet/Mobile Layout (<1024px) */}
                  <div className="lg:hidden space-y-6">
                    <div className="relative w-full h-48 md:h-64 rounded-3xl overflow-hidden shadow-2xl">
                      <div className="absolute inset-0 bg-gradient-to-r from-[#3f37c9] to-[#f72585] opacity-90"></div>
                      <img 
                        src="https://images.unsplash.com/photo-1585435557343-3b092031a831?q=80&w=1200&auto=format&fit=crop" 
                        alt="Pharmacy Banner" 
                        className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-50"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                      <div className="absolute bottom-0 left-0 p-6 md:p-10">
                        <span className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider mb-3 border border-white/10">
                          Safe & Trusted
                        </span>
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-2">
                          Healthcare at Home
                        </h2>
                        <p className="text-white/80 text-lg max-w-xl">
                          Get medicines delivered in 15 minutes.
                        </p>
                      </div>
                    </div>
                    <div className="relative w-full">
                      <input 
                        type="text"
                        placeholder={`Search for ${activeCategory?.toLowerCase() || 'medicines'}...`}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 rounded-full bg-white/5 border border-white/10 focus:border-primary/50 focus:bg-white/10 text-white placeholder-gray-500 outline-none transition-all"
                      />
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    </div>
                    <div className="bg-[#111] rounded-xl p-4 border border-white/5 max-h-96 overflow-y-auto custom-scrollbar shadow-lg">
                      <RecommendedStoresSection />
                    </div>
                  </div>

                  {/* New Sections */}
                  <div className="mt-16">
                    <BestStoresSection />
                    <MostPopularItemsSection />
                    <NewStoresSection />
                    <PopularStoresSection />
                    <PopularItemsNearbySection />
                    <MoreStoresSection />
                  </div>

                  {/* Mobile Category Slider (Visible on small screens) */}
                  <div className="md:hidden">
                    <CategorySlider />
                  </div>

                  {/* Special Offers Section */}
                  <div className="overflow-hidden">
                    <SpecialOfferSection />
                  </div>

                  {/* Section Header */}
                  <div className="mb-8">
                    <SectionHeader 
                      title={activeSubCategory === 'dashboard' 
                        ? 'Pharmacy Dashboard' 
                        : CATEGORIES.find(c => c.id === activeSubCategory)?.name}
                      icon={activeSubCategory === 'dashboard' 
                        ? null 
                        : <span className="text-2xl leading-none">{CATEGORIES.find(c => c.id === activeSubCategory)?.icon}</span>}
                      subtitle={`${filteredProducts.length} products available`}
                      action={
                        <div className="flex gap-2">
                          <button className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 border border-white/5 transition-colors">
                             <ChevronLeft className="w-4 h-4" />
                          </button>
                          <button className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 border border-white/5 transition-colors">
                             <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      }
                    />
                  </div>

                  <div className={`grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-6 ${isSidebarOpen ? 'lg:grid-cols-3 xl:grid-cols-4' : 'lg:grid-cols-4 xl:grid-cols-5'}`}>
                    {filteredProducts.map(product => (
                       <ProductCard 
                         key={product.id}
                         product={product}
                         qty={getQuantity(product.id)}
                         onAdd={onAddToCart}
                         onUpdateQty={onUpdateQuantity}
                         variant="small"
                       />
                    ))}
                  </div>
                </>
                )
              ) : (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mb-6 animate-pulse">
                    <MapPin className="w-10 h-10 text-gray-500" />
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-2">Please Select Location</h2>
                  <p className="text-gray-400 max-w-md">
                    We need your location to show you available stores and products in your area.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

      </div>

      

    </div>
  );
};

export default PharmacyPage;
