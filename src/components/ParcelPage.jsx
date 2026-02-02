import React, { useState, useEffect } from 'react';
import { Search, ChevronRight, ChevronLeft, Package, Truck, Box } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const CATEGORIES = [
  { id: 'packaging', name: 'Packaging Materials', icon: '📦' },
  { id: 'envelopes', name: 'Envelopes & Mailers', icon: '✉️' },
  { id: 'tapes', name: 'Tapes & Adhesives', icon: '🩹' },
  { id: 'labels', name: 'Labels & Tags', icon: '🏷️' },
  { id: 'office', name: 'Office Supplies', icon: '📎' },
  { id: 'shipping', name: 'Shipping Tools', icon: '⚖️' },
  { id: 'protective', name: 'Protective Gear', icon: '🧤' },
  { id: 'bulk', name: 'Bulk Orders', icon: '🚛' },
];

const MOCK_PRODUCTS = [
  // Packaging (8 items)
  { id: 'p1', name: 'Cardboard Box (Small)', price: '₹15', category: 'packaging', image: 'https://images.unsplash.com/photo-1586776977607-310e9c725c37?q=80&w=500&auto=format&fit=crop' },
  { id: 'p2', name: 'Cardboard Box (Medium)', price: '₹25', category: 'packaging', image: 'https://images.unsplash.com/photo-1605518216938-7f31b4b03ac7?q=80&w=500&auto=format&fit=crop' },
  { id: 'p3', name: 'Cardboard Box (Large)', price: '₹40', category: 'packaging', image: 'https://images.unsplash.com/photo-1595246140625-573b715d11dc?q=80&w=500&auto=format&fit=crop' },
  { id: 'p4', name: 'Bubble Wrap Roll', price: '₹250', category: 'packaging', image: 'https://images.unsplash.com/photo-1605649195797-2933758178d8?q=80&w=500&auto=format&fit=crop' },
  { id: 'p5', name: 'Stretch Film', price: '₹300', category: 'packaging', image: 'https://images.unsplash.com/photo-1628135868846-9d332d020d0f?q=80&w=500&auto=format&fit=crop' },
  { id: 'p6', name: 'Corrugated Roll', price: '₹400', category: 'packaging', image: 'https://images.unsplash.com/photo-1598620617377-3bfb505b4376?q=80&w=500&auto=format&fit=crop' },
  { id: 'p7', name: 'Packing Peanuts', price: '₹150', category: 'packaging', image: 'https://images.unsplash.com/photo-1617347454431-f49d7ff5c3b1?q=80&w=500&auto=format&fit=crop' },
  { id: 'p8', name: 'Foam Sheets', price: '₹200', category: 'packaging', image: 'https://images.unsplash.com/photo-1616401784845-180882ba9ba8?q=80&w=500&auto=format&fit=crop' },

  // Envelopes (8 items)
  { id: 'e1', name: 'A4 Envelope (Pack of 50)', price: '₹200', category: 'envelopes', image: 'https://images.unsplash.com/photo-1596275824982-124b8969f64c?q=80&w=500&auto=format&fit=crop' },
  { id: 'e2', name: 'Courier Bag (Small)', price: '₹150', category: 'envelopes', image: 'https://images.unsplash.com/photo-1622126837943-424c16d8208f?q=80&w=500&auto=format&fit=crop' },
  { id: 'e3', name: 'Courier Bag (Medium)', price: '₹250', category: 'envelopes', image: 'https://images.unsplash.com/photo-1622126837943-424c16d8208f?q=80&w=500&auto=format&fit=crop' },
  { id: 'e4', name: 'Bubble Mailer', price: '₹300', category: 'envelopes', image: 'https://images.unsplash.com/photo-1628612148906-f6d34c76082d?q=80&w=500&auto=format&fit=crop' },
  { id: 'e5', name: 'Window Envelope', price: '₹180', category: 'envelopes', image: 'https://images.unsplash.com/photo-1590611847558-7c87c0883495?q=80&w=500&auto=format&fit=crop' },
  { id: 'e6', name: 'Cloth Lined Envelope', price: '₹350', category: 'envelopes', image: 'https://images.unsplash.com/photo-1586075010923-2dd45eeed8bd?q=80&w=500&auto=format&fit=crop' },
  { id: 'e7', name: 'Document Sleeve', price: '₹100', category: 'envelopes', image: 'https://images.unsplash.com/photo-1586075010923-2dd45eeed8bd?q=80&w=500&auto=format&fit=crop' },
  { id: 'e8', name: 'Greeting Card Envelope', price: '₹120', category: 'envelopes', image: 'https://images.unsplash.com/photo-1596275824982-124b8969f64c?q=80&w=500&auto=format&fit=crop' },

  // Tapes (8 items)
  { id: 't1', name: 'Brown Packing Tape', price: '₹50', category: 'tapes', image: 'https://images.unsplash.com/photo-1623945207753-832145c36976?q=80&w=500&auto=format&fit=crop' },
  { id: 't2', name: 'Transparent Tape', price: '₹40', category: 'tapes', image: 'https://images.unsplash.com/photo-1598449356475-b9f71db7d847?q=80&w=500&auto=format&fit=crop' },
  { id: 't3', name: 'Masking Tape', price: '₹60', category: 'tapes', image: 'https://images.unsplash.com/photo-1610438250910-01e8c7479a45?q=80&w=500&auto=format&fit=crop' },
  { id: 't4', name: 'Duct Tape', price: '₹150', category: 'tapes', image: 'https://images.unsplash.com/photo-1598449356475-b9f71db7d847?q=80&w=500&auto=format&fit=crop' },
  { id: 't5', name: 'Double Sided Tape', price: '₹80', category: 'tapes', image: 'https://images.unsplash.com/photo-1623945207753-832145c36976?q=80&w=500&auto=format&fit=crop' },
  { id: 't6', name: 'Fragile Tape', price: '₹100', category: 'tapes', image: 'https://images.unsplash.com/photo-1623945207753-832145c36976?q=80&w=500&auto=format&fit=crop' },
  { id: 't7', name: 'Tape Dispenser', price: '₹250', category: 'tapes', image: 'https://images.unsplash.com/photo-1610438250910-01e8c7479a45?q=80&w=500&auto=format&fit=crop' },
  { id: 't8', name: 'Electrical Tape', price: '₹30', category: 'tapes', image: 'https://images.unsplash.com/photo-1598449356475-b9f71db7d847?q=80&w=500&auto=format&fit=crop' },

  // Labels (8 items)
  { id: 'l1', name: 'Shipping Labels', price: '₹200', category: 'labels', image: 'https://images.unsplash.com/photo-1616606015500-1c7096e2547b?q=80&w=500&auto=format&fit=crop' },
  { id: 'l2', name: 'Address Labels', price: '₹150', category: 'labels', image: 'https://images.unsplash.com/photo-1616606015500-1c7096e2547b?q=80&w=500&auto=format&fit=crop' },
  { id: 'l3', name: 'Fragile Stickers', price: '₹100', category: 'labels', image: 'https://images.unsplash.com/photo-1616606015500-1c7096e2547b?q=80&w=500&auto=format&fit=crop' },
  { id: 'l4', name: 'Barcode Labels', price: '₹250', category: 'labels', image: 'https://images.unsplash.com/photo-1616606015500-1c7096e2547b?q=80&w=500&auto=format&fit=crop' },
  { id: 'l5', name: 'Price Tags', price: '₹80', category: 'labels', image: 'https://images.unsplash.com/photo-1616606015500-1c7096e2547b?q=80&w=500&auto=format&fit=crop' },
  { id: 'l6', name: 'Name Tags', price: '₹120', category: 'labels', image: 'https://images.unsplash.com/photo-1616606015500-1c7096e2547b?q=80&w=500&auto=format&fit=crop' },
  { id: 'l7', name: 'Label Printer', price: '₹2,500', category: 'labels', image: 'https://images.unsplash.com/photo-1616606015500-1c7096e2547b?q=80&w=500&auto=format&fit=crop' },
  { id: 'l8', name: 'Thermal Paper', price: '₹300', category: 'labels', image: 'https://images.unsplash.com/photo-1616606015500-1c7096e2547b?q=80&w=500&auto=format&fit=crop' },

  // Office (8 items)
  { id: 'o1', name: 'Stapler', price: '₹150', category: 'office', image: 'https://images.unsplash.com/photo-1586075010923-2dd45eeed8bd?q=80&w=500&auto=format&fit=crop' },
  { id: 'o2', name: 'Scissors', price: '₹100', category: 'office', image: 'https://images.unsplash.com/photo-1596275824982-124b8969f64c?q=80&w=500&auto=format&fit=crop' },
  { id: 'o3', name: 'Paper Cutter', price: '₹80', category: 'office', image: 'https://images.unsplash.com/photo-1586075010923-2dd45eeed8bd?q=80&w=500&auto=format&fit=crop' },
  { id: 'o4', name: 'Glue Stick', price: '₹30', category: 'office', image: 'https://images.unsplash.com/photo-1596275824982-124b8969f64c?q=80&w=500&auto=format&fit=crop' },
  { id: 'o5', name: 'Permanent Marker', price: '₹20', category: 'office', image: 'https://images.unsplash.com/photo-1586075010923-2dd45eeed8bd?q=80&w=500&auto=format&fit=crop' },
  { id: 'o6', name: 'Note Pad', price: '₹50', category: 'office', image: 'https://images.unsplash.com/photo-1596275824982-124b8969f64c?q=80&w=500&auto=format&fit=crop' },
  { id: 'o7', name: 'Pen Set', price: '₹100', category: 'office', image: 'https://images.unsplash.com/photo-1586075010923-2dd45eeed8bd?q=80&w=500&auto=format&fit=crop' },
  { id: 'o8', name: 'Calculator', price: '₹300', category: 'office', image: 'https://images.unsplash.com/photo-1596275824982-124b8969f64c?q=80&w=500&auto=format&fit=crop' },

  // Shipping (8 items)
  { id: 's1', name: 'Weighing Scale', price: '₹800', category: 'shipping', image: 'https://images.unsplash.com/photo-1595246140625-573b715d11dc?q=80&w=500&auto=format&fit=crop' },
  { id: 's2', name: 'Measuring Tape', price: '₹100', category: 'shipping', image: 'https://images.unsplash.com/photo-1595246140625-573b715d11dc?q=80&w=500&auto=format&fit=crop' },
  { id: 's3', name: 'Utility Knife', price: '₹150', category: 'shipping', image: 'https://images.unsplash.com/photo-1595246140625-573b715d11dc?q=80&w=500&auto=format&fit=crop' },
  { id: 's4', name: 'Strapping Tool', price: '₹1,500', category: 'shipping', image: 'https://images.unsplash.com/photo-1595246140625-573b715d11dc?q=80&w=500&auto=format&fit=crop' },
  { id: 's5', name: 'Hand Truck', price: '₹3,000', category: 'shipping', image: 'https://images.unsplash.com/photo-1595246140625-573b715d11dc?q=80&w=500&auto=format&fit=crop' },
  { id: 's6', name: 'Gloves', price: '₹100', category: 'shipping', image: 'https://images.unsplash.com/photo-1595246140625-573b715d11dc?q=80&w=500&auto=format&fit=crop' },
  { id: 's7', name: 'Safety Vest', price: '₹200', category: 'shipping', image: 'https://images.unsplash.com/photo-1595246140625-573b715d11dc?q=80&w=500&auto=format&fit=crop' },
  { id: 's8', name: 'First Aid Kit', price: '₹500', category: 'shipping', image: 'https://images.unsplash.com/photo-1595246140625-573b715d11dc?q=80&w=500&auto=format&fit=crop' },

  // Protective (8 items)
  { id: 'pr1', name: 'Face Mask', price: '₹10', category: 'protective', image: 'https://images.unsplash.com/photo-1584634731339-252c581abfc5?q=80&w=500&auto=format&fit=crop' },
  { id: 'pr2', name: 'Sanitizer', price: '₹50', category: 'protective', image: 'https://images.unsplash.com/photo-1584634731339-252c581abfc5?q=80&w=500&auto=format&fit=crop' },
  { id: 'pr3', name: 'Safety Goggles', price: '₹150', category: 'protective', image: 'https://images.unsplash.com/photo-1584634731339-252c581abfc5?q=80&w=500&auto=format&fit=crop' },
  { id: 'pr4', name: 'Ear Plugs', price: '₹50', category: 'protective', image: 'https://images.unsplash.com/photo-1584634731339-252c581abfc5?q=80&w=500&auto=format&fit=crop' },
  { id: 'pr5', name: 'Helmet', price: '₹500', category: 'protective', image: 'https://images.unsplash.com/photo-1584634731339-252c581abfc5?q=80&w=500&auto=format&fit=crop' },
  { id: 'pr6', name: 'Safety Shoes', price: '₹1,200', category: 'protective', image: 'https://images.unsplash.com/photo-1584634731339-252c581abfc5?q=80&w=500&auto=format&fit=crop' },
  { id: 'pr7', name: 'Apron', price: '₹200', category: 'protective', image: 'https://images.unsplash.com/photo-1584634731339-252c581abfc5?q=80&w=500&auto=format&fit=crop' },
  { id: 'pr8', name: 'Knee Pads', price: '₹300', category: 'protective', image: 'https://images.unsplash.com/photo-1584634731339-252c581abfc5?q=80&w=500&auto=format&fit=crop' },

  // Bulk (8 items)
  { id: 'b1', name: '50 Boxes Bundle', price: '₹1,000', category: 'bulk', image: 'https://images.unsplash.com/photo-1586776977607-310e9c725c37?q=80&w=500&auto=format&fit=crop' },
  { id: 'b2', name: 'Tape Carton (72 Rolls)', price: '₹2,500', category: 'bulk', image: 'https://images.unsplash.com/photo-1623945207753-832145c36976?q=80&w=500&auto=format&fit=crop' },
  { id: 'b3', name: 'Bubble Wrap 100m', price: '₹1,200', category: 'bulk', image: 'https://images.unsplash.com/photo-1605649195797-2933758178d8?q=80&w=500&auto=format&fit=crop' },
  { id: 'b4', name: 'Courier Bags (1000 pcs)', price: '₹3,000', category: 'bulk', image: 'https://images.unsplash.com/photo-1622126837943-424c16d8208f?q=80&w=500&auto=format&fit=crop' },
  { id: 'b5', name: 'Label Rolls Box', price: '₹1,500', category: 'bulk', image: 'https://images.unsplash.com/photo-1616606015500-1c7096e2547b?q=80&w=500&auto=format&fit=crop' },
  { id: 'b6', name: 'Stretch Film Box', price: '₹1,800', category: 'bulk', image: 'https://images.unsplash.com/photo-1628135868846-9d332d020d0f?q=80&w=500&auto=format&fit=crop' },
  { id: 'b7', name: 'Paper Ream Box', price: '₹2,000', category: 'bulk', image: 'https://images.unsplash.com/photo-1596275824982-124b8969f64c?q=80&w=500&auto=format&fit=crop' },
  { id: 'b8', name: 'Industrial Stapler', price: '₹1,500', category: 'bulk', image: 'https://images.unsplash.com/photo-1586075010923-2dd45eeed8bd?q=80&w=500&auto=format&fit=crop' },
];

const ParcelPage = ({ onAddToCart, cartItems }) => {
  const [activeSubCategory, setActiveSubCategory] = useState('packaging');
  const [searchTerm, setSearchTerm] = useState('');
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeSubCategory, pathname]);

  const filteredProducts = MOCK_PRODUCTS.filter(product => 
    (product.category === activeSubCategory) &&
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-black pt-20 px-4 md:px-6 flex gap-8 relative">
      
      {/* Left Sidebar - Categories */}
      <div className="hidden md:flex flex-col w-64 shrink-0 space-y-2 py-6 sticky top-20 h-[calc(100vh-5rem)] overflow-y-auto">
        <h3 className="text-gray-500 text-xs font-bold uppercase tracking-wider px-4 mb-4">Categories</h3>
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

      {/* Main Content */}
      <div className="flex-1 py-6 min-w-0 pb-20">
        <div className="space-y-8">
          
          {/* Header Title */}
          <div className="flex items-center justify-between px-2">
            <h1 className="text-3xl font-bold text-white tracking-tight">Parcel Service</h1>
          </div>

          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto mb-8">
            <input 
              type="text"
              placeholder={`Search for supplies...`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-full bg-white/5 border border-white/10 focus:border-primary/50 focus:bg-white/10 text-white placeholder-gray-500 outline-none transition-all"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
          </div>

          {/* Banner */}
          <div className="relative w-full rounded-3xl overflow-hidden h-64 md:h-80 group mb-8 shadow-2xl">
             <div className="absolute inset-0 bg-gradient-to-r from-[#3f37c9] to-[#f72585] opacity-90"></div>
             <img 
                src="https://images.unsplash.com/photo-1580674684081-7617fbf3d745?q=80&w=1200&auto=format&fit=crop"
                alt="Parcel Banner"
                className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-50"
             />
             <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-center text-white z-10">
                <span className="text-xs font-bold tracking-wider uppercase mb-2 opacity-80 border border-white/20 px-3 py-1 rounded-full w-fit bg-white/10 backdrop-blur-md">Fast & Reliable</span>
                <h2 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">Send Anything<br/>Anywhere</h2>
                <p className="text-lg opacity-90 max-w-md mb-8">Get packaging supplies and ship with ease.</p>
                <button className="px-6 py-2.5 bg-white text-primary font-bold rounded-full w-fit hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] transition-all transform hover:-translate-y-0.5">
                   Start Shipping
                </button>
             </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filteredProducts.map(product => (
              <div key={product.id} className="group relative bg-white/5 border border-white/10 rounded-2xl p-4 hover:bg-white/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/20">
                <div className="relative aspect-square mb-3 overflow-hidden rounded-xl bg-black/20">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                
                <h3 className="text-white font-medium truncate mb-1">{product.name}</h3>
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-lg font-bold text-white">{product.price}</span>
                  </div>
                  <button 
                    onClick={() => onAddToCart && onAddToCart(product)}
                    className="w-8 h-8 flex items-center justify-center rounded-full bg-gradient-to-r from-[#3f37c9] to-[#f72585] text-white shadow-lg hover:shadow-primary/50 transition-all active:scale-90"
                  >
                    <Package size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

export default ParcelPage;
