import React, { useState, useEffect } from 'react';
import { Search, ChevronRight, ChevronLeft, Star, ShoppingCart, Plus, Minus, MapPin, Clock, Percent, ShieldCheck, Filter, Heart, Store } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const CATEGORIES = [
  { id: 'dashboard', name: 'Ecommerce Dashboard', icon: '🏪' },
  { id: 'electronics', name: 'Electronics', icon: '📱' },
  { id: 'fashion', name: 'Fashion', icon: '👕' },
  { id: 'home', name: 'Home & Living', icon: '🏠' },
  { id: 'beauty', name: 'Beauty', icon: '💄' },
  { id: 'toys', name: 'Toys & Games', icon: '🎮' },
  { id: 'books', name: 'Books', icon: '📚' },
  { id: 'sports', name: 'Sports', icon: '⚽' },
  { id: 'automotive', name: 'Automotive', icon: '🚗' },
];

const MOCK_PRODUCTS = [
  // Electronics
  { id: 'e1', name: 'Wireless Headphones', price: '₹2,499', originalPrice: '₹4,999', category: 'electronics', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=500&auto=format&fit=crop', discount: '50% OFF', rating: 4.5 },
  { id: 'e2', name: 'Smart Watch', price: '₹3,999', originalPrice: '₹6,999', category: 'electronics', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=500&auto=format&fit=crop', discount: '42% OFF', rating: 4.3 },
  { id: 'e3', name: 'Bluetooth Speaker', price: '₹1,999', category: 'electronics', image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?q=80&w=500&auto=format&fit=crop', rating: 4.1 },
  { id: 'e4', name: 'Power Bank 20000mAh', price: '₹1,499', category: 'electronics', image: 'https://images.unsplash.com/photo-1609592424363-22879509426f?q=80&w=500&auto=format&fit=crop', rating: 4.4 },
  { id: 'e5', name: 'Wireless Mouse', price: '₹699', category: 'electronics', image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?q=80&w=500&auto=format&fit=crop', rating: 4.0 },
  { id: 'e6', name: 'Mechanical Keyboard', price: '₹4,499', category: 'electronics', image: 'https://images.unsplash.com/photo-1587829741301-dc798b91a603?q=80&w=500&auto=format&fit=crop', rating: 4.8 },
  { id: 'e7', name: 'Earbuds', price: '₹1,299', category: 'electronics', image: 'https://images.unsplash.com/photo-1572569028738-411a29630962?q=80&w=500&auto=format&fit=crop', rating: 4.2 },
  { id: 'e8', name: 'Tablet Stand', price: '₹499', category: 'electronics', image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=500&auto=format&fit=crop', rating: 3.9 },
  // New Electronics
  { id: 'e9', name: '4K Monitor', price: '₹12,999', originalPrice: '₹18,000', category: 'electronics', image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=500&auto=format&fit=crop', discount: '28% OFF', rating: 4.7 },
  { id: 'e10', name: 'Gaming Headset', price: '₹2,999', category: 'electronics', image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?q=80&w=500&auto=format&fit=crop', rating: 4.5 },

  // Fashion
  { id: 'f1', name: 'Cotton T-Shirt', price: '₹499', category: 'fashion', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=500&auto=format&fit=crop', rating: 4.0 },
  { id: 'f2', name: 'Denim Jeans', price: '₹1,499', category: 'fashion', image: 'https://images.unsplash.com/photo-1542272617-08f08630329e?q=80&w=500&auto=format&fit=crop', rating: 4.2 },
  { id: 'f3', name: 'Sneakers', price: '₹2,999', category: 'fashion', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=500&auto=format&fit=crop', rating: 4.6 },
  { id: 'f4', name: 'Casual Shirt', price: '₹899', category: 'fashion', image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=500&auto=format&fit=crop', rating: 4.1 },
  { id: 'f5', name: 'Summer Dress', price: '₹1,299', category: 'fashion', image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=500&auto=format&fit=crop', rating: 4.4 },
  { id: 'f6', name: 'Sunglasses', price: '₹999', category: 'fashion', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=500&auto=format&fit=crop', rating: 4.3 },
  { id: 'f7', name: 'Leather Wallet', price: '₹799', category: 'fashion', image: 'https://images.unsplash.com/photo-1627123424574-18bd75f3194c?q=80&w=500&auto=format&fit=crop', rating: 4.5 },
  { id: 'f8', name: 'Cap', price: '₹399', category: 'fashion', image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=500&auto=format&fit=crop', rating: 4.0 },
  // New Fashion
  { id: 'f9', name: 'Wrist Watch', price: '₹2,499', category: 'fashion', image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?q=80&w=500&auto=format&fit=crop', rating: 4.6 },
  { id: 'f10', name: 'Hoodie', price: '₹1,199', category: 'fashion', image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=500&auto=format&fit=crop', rating: 4.4 },

  // Home
  { id: 'h1', name: 'Ceramic Vase', price: '₹899', category: 'home', image: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?q=80&w=500&auto=format&fit=crop', rating: 4.2 },
  { id: 'h2', name: 'Wall Clock', price: '₹1,299', category: 'home', image: 'https://images.unsplash.com/photo-1563861826100-9cb868c62174?q=80&w=500&auto=format&fit=crop', rating: 4.1 },
  { id: 'h3', name: 'Throw Pillow', price: '₹499', category: 'home', image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e6?q=80&w=500&auto=format&fit=crop', rating: 4.3 },
  { id: 'h4', name: 'Table Lamp', price: '₹1,499', category: 'home', image: 'https://images.unsplash.com/photo-1507473888900-52e1ad145924?q=80&w=500&auto=format&fit=crop', rating: 4.7 },
  { id: 'h5', name: 'Plant Pot', price: '₹399', category: 'home', image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?q=80&w=500&auto=format&fit=crop', rating: 4.0 },
  { id: 'h6', name: 'Bed Sheet Set', price: '₹1,999', category: 'home', image: 'https://images.unsplash.com/photo-1522771753035-0a153643fbf4?q=80&w=500&auto=format&fit=crop', rating: 4.4 },
  { id: 'h7', name: 'Scented Candle', price: '₹599', category: 'home', image: 'https://images.unsplash.com/photo-1572202063856-b91f0a57581d?q=80&w=500&auto=format&fit=crop', rating: 4.5 },
  { id: 'h8', name: 'Photo Frame', price: '₹299', category: 'home', image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?q=80&w=500&auto=format&fit=crop', rating: 4.1 },

  // Beauty
  { id: 'b1', name: 'Lipstick', price: '₹499', category: 'beauty', image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=500&auto=format&fit=crop', rating: 4.3 },
  { id: 'b2', name: 'Face Serum', price: '₹899', category: 'beauty', image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=500&auto=format&fit=crop', rating: 4.6 },
  { id: 'b3', name: 'Perfume', price: '₹1,499', category: 'beauty', image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=500&auto=format&fit=crop', rating: 4.5 },
  { id: 'b4', name: 'Makeup Brush Set', price: '₹799', category: 'beauty', image: 'https://images.unsplash.com/photo-1596462502278-27bfdd403cc2?q=80&w=500&auto=format&fit=crop', rating: 4.2 },
  { id: 'b5', name: 'Face Mask', price: '₹199', category: 'beauty', image: 'https://images.unsplash.com/photo-1546862412-1e796035c9f5?q=80&w=500&auto=format&fit=crop', rating: 4.1 },
  { id: 'b6', name: 'Hair Dryer', price: '₹1,999', category: 'beauty', image: 'https://images.unsplash.com/photo-1522338140262-f46f5913618a?q=80&w=500&auto=format&fit=crop', rating: 4.4 },
  { id: 'b7', name: 'Nail Polish', price: '₹149', category: 'beauty', image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=500&auto=format&fit=crop', rating: 4.0 },
  { id: 'b8', name: 'Moisturizer', price: '₹399', category: 'beauty', image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfbc8?q=80&w=500&auto=format&fit=crop', rating: 4.3 },

  // Toys
  { id: 't1', name: 'Action Figure', price: '₹599', category: 'toys', image: 'https://images.unsplash.com/photo-1608354580875-30bd4168b351?q=80&w=500&auto=format&fit=crop', rating: 4.5 },
  { id: 't2', name: 'Building Blocks', price: '₹999', category: 'toys', image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?q=80&w=500&auto=format&fit=crop', rating: 4.7 },
  { id: 't3', name: 'Plush Bear', price: '₹499', category: 'toys', image: 'https://images.unsplash.com/photo-1559454403-b8fb9a180288?q=80&w=500&auto=format&fit=crop', rating: 4.6 },
  { id: 't4', name: 'Remote Car', price: '₹1,499', category: 'toys', image: 'https://images.unsplash.com/photo-1594787318286-3d835c1d207f?q=80&w=500&auto=format&fit=crop', rating: 4.4 },
  { id: 't5', name: 'Puzzle Set', price: '₹399', category: 'toys', image: 'https://images.unsplash.com/photo-1589807096400-88f45dd91298?q=80&w=500&auto=format&fit=crop', rating: 4.2 },
  { id: 't6', name: 'Board Game', price: '₹899', category: 'toys', image: 'https://images.unsplash.com/photo-1610890716171-6b1c9f2c9f99?q=80&w=500&auto=format&fit=crop', rating: 4.5 },
  { id: 't7', name: 'Doll', price: '₹699', category: 'toys', image: 'https://images.unsplash.com/photo-1589330694653-418b7250a51d?q=80&w=500&auto=format&fit=crop', rating: 4.3 },
  { id: 't8', name: 'Toy Train', price: '₹1,299', category: 'toys', image: 'https://images.unsplash.com/photo-1515524738708-327f6b0033a7?q=80&w=500&auto=format&fit=crop', rating: 4.6 },

  // Books
  { id: 'bk1', name: 'Fiction Bestseller', price: '₹399', category: 'books', image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=500&auto=format&fit=crop', rating: 4.7 },
  { id: 'bk2', name: 'Self Help Book', price: '₹299', category: 'books', image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=500&auto=format&fit=crop', rating: 4.5 },
  { id: 'bk3', name: 'Cookbook', price: '₹599', category: 'books', image: 'https://images.unsplash.com/photo-1592496431122-2349e0fbc666?q=80&w=500&auto=format&fit=crop', rating: 4.4 },
  { id: 'bk4', name: 'Biography', price: '₹499', category: 'books', image: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?q=80&w=500&auto=format&fit=crop', rating: 4.3 },
  { id: 'bk5', name: 'Children\'s Book', price: '₹199', category: 'books', image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=500&auto=format&fit=crop', rating: 4.6 },
  { id: 'bk6', name: 'Business Book', price: '₹450', category: 'books', image: 'https://images.unsplash.com/photo-1555449377-50993084f331?q=80&w=500&auto=format&fit=crop', rating: 4.2 },
  { id: 'bk7', name: 'Travel Guide', price: '₹350', category: 'books', image: 'https://images.unsplash.com/photo-1526721940322-10fb6e3ae94a?q=80&w=500&auto=format&fit=crop', rating: 4.1 },
  { id: 'bk8', name: 'Notebook', price: '₹150', category: 'books', image: 'https://images.unsplash.com/photo-1531346878377-a513bc95f30f?q=80&w=500&auto=format&fit=crop', rating: 4.0 },

  // Sports
  { id: 'sp1', name: 'Yoga Mat', price: '₹699', category: 'sports', image: 'https://images.unsplash.com/photo-1592432678010-aec51986c949?q=80&w=500&auto=format&fit=crop', rating: 4.3 },
  { id: 'sp2', name: 'Dumbbells (Pair)', price: '₹1,499', category: 'sports', image: 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?q=80&w=500&auto=format&fit=crop', rating: 4.6 },
  { id: 'sp3', name: 'Football', price: '₹899', category: 'sports', image: 'https://images.unsplash.com/photo-1614632537423-1e6c2e7e0aab?q=80&w=500&auto=format&fit=crop', rating: 4.4 },
  { id: 'sp4', name: 'Water Bottle', price: '₹299', category: 'sports', image: 'https://images.unsplash.com/photo-1602143407151-011141959304?q=80&w=500&auto=format&fit=crop', rating: 4.2 },
  { id: 'sp5', name: 'Running Shoes', price: '₹2,499', category: 'sports', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=500&auto=format&fit=crop', rating: 4.7 },
  { id: 'sp6', name: 'Tennis Racket', price: '₹1,999', category: 'sports', image: 'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?q=80&w=500&auto=format&fit=crop', rating: 4.5 },
  { id: 'sp7', name: 'Jump Rope', price: '₹199', category: 'sports', image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=500&auto=format&fit=crop', rating: 4.1 },
  { id: 'sp8', name: 'Gym Bag', price: '₹799', category: 'sports', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=500&auto=format&fit=crop', rating: 4.3 },

  // Automotive
  { id: 'a1', name: 'Car Charger', price: '₹399', category: 'automotive', image: 'https://images.unsplash.com/photo-1545623358-1979b9409249?q=80&w=500&auto=format&fit=crop', rating: 4.2 },
  { id: 'a2', name: 'Phone Mount', price: '₹499', category: 'automotive', image: 'https://images.unsplash.com/photo-1516244589218-c0b11c9772a6?q=80&w=500&auto=format&fit=crop', rating: 4.0 },
  { id: 'a3', name: 'Microfiber Cloth', price: '₹199', category: 'automotive', image: 'https://images.unsplash.com/photo-1562887240-d56637e6f851?q=80&w=500&auto=format&fit=crop', rating: 4.5 },
  { id: 'a4', name: 'Air Freshener', price: '₹149', category: 'automotive', image: 'https://images.unsplash.com/photo-1585720977464-32b0d0c35470?q=80&w=500&auto=format&fit=crop', rating: 4.1 },
  { id: 'a5', name: 'Tire Inflator', price: '₹1,299', category: 'automotive', image: 'https://images.unsplash.com/photo-1582239686034-7067d287319c?q=80&w=500&auto=format&fit=crop', rating: 4.6 },
  { id: 'a6', name: 'Car Wax', price: '₹599', category: 'automotive', image: 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=500&auto=format&fit=crop', rating: 4.4 },
  { id: 'a7', name: 'Dash Cam', price: '₹3,499', category: 'automotive', image: 'https://images.unsplash.com/photo-1508357941501-0924cf3123d4?q=80&w=500&auto=format&fit=crop', rating: 4.7 },
  { id: 'a8', name: 'Tool Kit', price: '₹1,999', category: 'automotive', image: 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?q=80&w=500&auto=format&fit=crop', rating: 4.5 },
];

const MOCK_STORES = [
  { id: 1, name: 'Tech World', category: 'Electronics & Gadgets', image: 'https://images.unsplash.com/photo-1531297461136-82lw9b44d940?q=80&w=500&auto=format&fit=crop' },
  { id: 2, name: 'Fashion Hub', category: 'Trendy Clothing', image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=500&auto=format&fit=crop' },
  { id: 3, name: 'Home & More', category: 'Furniture & Decor', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=500&auto=format&fit=crop' },
  { id: 4, name: 'Beauty Box', category: 'Cosmetics & Skincare', image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=500&auto=format&fit=crop' },
  { id: 5, name: 'Sports Arena', category: 'Sports & Fitness', image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=500&auto=format&fit=crop' },
  { id: 6, name: 'Book Haven', category: 'Books & Stationery', image: 'https://images.unsplash.com/photo-1507842217121-9e93c8aaf27c?q=80&w=500&auto=format&fit=crop' },
];

const BEST_STORES_NEARBY = [
  { id: 1, name: 'Tech World', distance: '3 km', image: 'https://images.unsplash.com/photo-1531297461136-82lw9b44d940?q=80&w=500&auto=format&fit=crop', rating: 4.8, time: '20 mins' },
  { id: 2, name: 'Fashion Hub', distance: '5 km', image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=500&auto=format&fit=crop', rating: 4.5, time: '35 mins' },
  { id: 3, name: 'Home & More', distance: '8 km', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=500&auto=format&fit=crop', rating: 4.7, time: '40 mins' },
  { id: 4, name: 'Gadget Zone', distance: '4 km', image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?q=80&w=500&auto=format&fit=crop', rating: 4.4, time: '25 mins' },
];

const NEW_ON_ECOMNXT = [
  { id: 1, name: 'Urban Style', status: 'Open', distance: '6 km', image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=500&auto=format&fit=crop', rating: 4.9, time: '30 mins' },
  { id: 2, name: 'Game Station', status: 'Open', distance: '10 km', image: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=500&auto=format&fit=crop', rating: 4.8, time: '45 mins' },
  { id: 3, name: 'Luxe Living', status: 'Closed', distance: '12 km', image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?q=80&w=500&auto=format&fit=crop', rating: 4.6, time: 'Closed' },
];

const POPULAR_ITEMS_NEARBY = [
  { id: 'e1', name: 'Wireless Headphones', price: '₹2,499', discount: '50%', rating: 4.5, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=500&auto=format&fit=crop' },
  { id: 'f3', name: 'Sneakers', price: '₹2,999', discount: '', rating: 4.6, image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=500&auto=format&fit=crop' },
  { id: 'h4', name: 'Table Lamp', price: '₹1,499', discount: '15%', rating: 4.7, image: 'https://images.unsplash.com/photo-1507473888900-52e1ad145924?q=80&w=500&auto=format&fit=crop' },
  { id: 'e2', name: 'Smart Watch', price: '₹3,999', discount: '42%', rating: 4.3, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=500&auto=format&fit=crop' },
];

const EcommercePage = ({ onAddToCart, onUpdateQuantity, cartItems }) => {
  const [activeSubCategory, setActiveSubCategory] = useState('dashboard');
  const [searchTerm, setSearchTerm] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeSubCategory]);

  useEffect(() => {
    if (location.state?.reset) {
      setActiveSubCategory('dashboard');
    }
  }, [location.state]);

  const getQuantity = (productId) => {
    const item = cartItems.find(item => item.id === productId);
    return item ? item.quantity || 1 : 0;
  };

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

        {/* Content Area */}
        <div className={`flex flex-col flex-1 ${isSmall ? 'p-3 gap-2' : 'p-4 gap-3'}`}>
          <div className="flex-1">
            <h3 className={`font-medium text-white truncate ${isSmall ? 'text-xs' : 'text-sm'} mb-1 group-hover:text-primary transition-colors`}>
              {product.name}
            </h3>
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

  const StoreCard = ({ store, isNew = false }) => (
    <div className="min-w-[280px] w-[280px] snap-start bg-[#111] rounded-2xl p-4 border border-white/5 hover:border-primary/50 transition-all cursor-pointer group flex gap-4 hover:bg-[#1a1a1a]">
      <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 relative">
        <img src={store.image} alt={store.name} className="w-full h-full object-cover" />
        {isNew && (
          <div className="absolute top-0 left-0 bg-blue-600 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-br-lg uppercase tracking-wider">
            New
          </div>
        )}
      </div>
      <div className="flex-1 min-w-0 flex flex-col justify-center">
        <h3 className="text-white font-bold text-lg leading-tight mb-1 truncate">{store.name}</h3>
        {store.category && <p className="text-gray-400 text-xs mb-2 truncate">{store.category}</p>}
        <div className="flex items-center gap-3 mt-auto">
          {store.rating && (
            <div className="flex items-center gap-1 bg-green-500/10 px-1.5 py-0.5 rounded text-green-500">
              <Star className="w-3 h-3 fill-current" />
              <span className="text-xs font-bold">{store.rating}</span>
            </div>
          )}
          {store.time && (
             <div className="flex items-center gap-1 text-gray-400">
               <Clock className="w-3 h-3" />
               <span className="text-xs">{store.time}</span>
             </div>
          )}
        </div>
      </div>
    </div>
  );

  const SectionHeader = ({ title, subtitle, action, icon }) => (
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-3">
        {icon && <div className="p-2 rounded-full bg-white/5 text-primary">{icon}</div>}
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
            {title}
          </h2>
          {subtitle && <p className="text-sm text-gray-400">{subtitle}</p>}
        </div>
      </div>
      {action}
    </div>
  );

  const RecommendedStoresSection = () => (
    <div className="w-full h-full flex flex-col">
      <h3 className="text-sm font-bold text-white flex items-center gap-2 uppercase tracking-wider opacity-80 mb-3 shrink-0 border-b border-white/5 pb-2">
        Recommended Stores
      </h3>
      
      <div className="flex-1 overflow-y-auto custom-scrollbar space-y-3 pr-1">
        {MOCK_STORES.map(store => (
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
                 <div className="flex items-center gap-1 text-[10px] text-gray-500">
                   <MapPin className="w-3 h-3" />
                   <span>2.5 km</span>
                 </div>
                 <div className="w-1 h-1 rounded-full bg-gray-700"></div>
                 <div className="text-[10px] text-green-500 font-medium">Open</div>
              </div>
            </div>
            <button className="self-center p-2 rounded-full bg-white/5 hover:bg-primary text-gray-400 hover:text-white transition-all opacity-0 group-hover:opacity-100">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  const BestStoresSection = () => (
    <div className="mb-12">
      <SectionHeader 
        title="Best Stores Nearby" 
        subtitle="Top rated sellers in your area"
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

  const NewStoresSection = () => (
    <div className="mb-12">
      <SectionHeader 
        title="New on EcommNxt" 
        subtitle="Explore newly added sellers"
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

  const MostPopularItemsSection = () => (
    <div className="mb-12">
      <SectionHeader 
        title="Most Popular Items" 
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

  const PopularStoresSection = () => (
    <div className="mb-12">
      <SectionHeader title="Popular Brands" subtitle="Customer favorites" />
      <div className={`grid grid-cols-2 md:grid-cols-4 gap-4 ${!isSidebarOpen ? 'lg:grid-cols-5' : ''}`}>
        {BEST_STORES_NEARBY.map(store => (
          <div key={store.id} className="bg-[#111] rounded-2xl overflow-hidden border border-white/5 hover:border-primary/50 transition-all cursor-pointer group shadow-lg">
            <div className="h-28 overflow-hidden relative">
              <img src={store.image} alt={store.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm px-2 py-1 rounded-lg text-[10px] text-white flex items-center gap-1 border border-white/10">
                <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                {store.rating}
              </div>
            </div>
            <div className="p-4">
              <h3 className="text-white font-bold mb-1 truncate">{store.name}</h3>
              <div className="flex items-center gap-2 text-xs text-gray-400 mb-3">
                <Clock className="w-3 h-3" />
                <span>{store.time}</span>
                <span className="w-1 h-1 bg-gray-600 rounded-full"></span>
                <span>{store.distance}</span>
              </div>
              <div className="flex items-center gap-2 text-[10px] bg-white/5 p-2 rounded-lg border border-white/5">
                <Percent className="w-3 h-3 text-primary" />
                <span className="text-gray-300">Up to 50% OFF</span>
              </div>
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
        title="More Sellers" 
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
    const filteredProducts = MOCK_PRODUCTS.filter(product => 
      (product.category === activeSubCategory) &&
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
      <div className="animate-fade-in">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setActiveSubCategory('dashboard')}
              className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <h2 className="text-2xl font-bold text-white tracking-tight">
              {CATEGORIES.find(c => c.id === activeSubCategory)?.name}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 rounded-full bg-white/5 hover:bg-primary text-white transition-colors">
              <Filter className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className={`grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 ${!isSidebarOpen ? 'lg:grid-cols-5' : ''}`}>
          {filteredProducts.map(product => (
            <ProductCard 
              key={product.id}
              product={product}
              qty={getQuantity(product.id)}
              onAdd={onAddToCart}
              onUpdateQty={onUpdateQuantity}
            />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-10 h-10 text-gray-600" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">No products found</h3>
            <p className="text-gray-400">Try adjusting your search or category.</p>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-black pt-20 px-4 md:px-6 flex gap-8 relative group/page">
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
      
      {/* Desktop Toggle Button */}
      <button 
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className={`
          hidden md:flex fixed left-0 top-1/2 -translate-y-1/2 z-50 
          w-4 h-16 bg-white/5 hover:bg-primary/20 backdrop-blur-md 
          border-y border-r border-white/10 rounded-r-lg 
          items-center justify-center transition-all duration-300
          group/toggle cursor-pointer shadow-lg
        `}
        title={isSidebarOpen ? "Close Categories" : "Open Categories"}
      >
        <div className="text-gray-400 group-hover/toggle:text-white transition-colors">
          {isSidebarOpen ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
        </div>
      </button>

      {/* Sidebar Toggle (Mobile) */}
      <button 
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="md:hidden fixed bottom-6 right-6 z-50 w-12 h-12 bg-primary rounded-full shadow-2xl flex items-center justify-center text-white"
      >
        <Filter className="w-5 h-5" />
      </button>

      {/* Left Sidebar - Categories */}
      <div className={`
        fixed md:sticky top-20 left-0 h-[calc(100vh-5rem)] z-40 transition-all duration-300
        ${isSidebarOpen 
          ? 'translate-x-0 w-64 md:mr-6 md:opacity-100' 
          : '-translate-x-full md:translate-x-0 md:w-0 md:mr-0 md:opacity-0 md:pointer-events-none'}
        flex flex-col shrink-0 bg-black/95 md:bg-transparent border-r border-white/5 md:border-none
      `}>
        <div className="w-full h-full flex flex-col py-6 overflow-y-auto custom-scrollbar px-4 md:px-0">
          <div className="flex items-center justify-between md:hidden mb-6">
            <h3 className="text-white font-bold">Categories</h3>
            <button onClick={() => setIsSidebarOpen(false)} className="text-gray-400">
              <ChevronLeft className="w-6 h-6" />
            </button>
          </div>

          <h3 className="hidden md:block text-gray-500 text-xs font-bold uppercase tracking-wider px-4 mb-4">Categories</h3>
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveSubCategory(cat.id);
                setIsSidebarOpen(false);
              }}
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
                {cat.id !== 'dashboard' && (
                  <span className="text-[10px] text-gray-600">
                    {MOCK_PRODUCTS.filter(p => p.category === cat.id).length} items
                  </span>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 py-6 min-w-0 pb-20">
        <div className="space-y-8">
          
          {/* Header Title */}
          <div className="flex items-center justify-between px-2 overflow-hidden">
            <h1 className="text-3xl font-bold text-white tracking-tight">Ecommerce Shop</h1>
          </div>

          {activeSubCategory !== 'dashboard' ? renderCategoryView() : (
            <>
              {/* Desktop Layout (>=1024px) */}
              <div className="hidden lg:grid grid-cols-12 gap-6 items-stretch">
                {/* Left Column: Search Bar + Banner */}
                <div className="col-span-9 flex flex-col gap-6">
                  {/* Search Bar */}
                  <div className="relative w-full">
                    <input 
                      type="text"
                      placeholder="Search for products..."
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
                      src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=1200&auto=format&fit=crop"
                      alt="Ecommerce Banner"
                      className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-50"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                    <div className="absolute bottom-0 left-0 p-6 md:p-10">
                      <span className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider mb-3 border border-white/10">
                        Premium Collection
                      </span>
                      <h2 className="text-3xl md:text-5xl font-bold text-white mb-2">
                        Shop the Best Deals
                      </h2>
                      <p className="text-white/80 text-lg max-w-xl">
                        Discover top brands in electronics, fashion, and more.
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
                    src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=1200&auto=format&fit=crop"
                    alt="Ecommerce Banner"
                    className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-50"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                  <div className="absolute bottom-0 left-0 p-6 md:p-10">
                    <span className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider mb-3 border border-white/10">
                      Premium Collection
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-2">
                      Shop the Best Deals
                    </h2>
                    <p className="text-white/80 text-lg max-w-xl">
                      Discover top brands in electronics, fashion, and more.
                    </p>
                  </div>
                </div>
                <div className="relative w-full">
                  <input 
                    type="text"
                    placeholder="Search for products..."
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
            </>
          )}

        </div>
      </div>
    </div>
  );
};

export default EcommercePage;
