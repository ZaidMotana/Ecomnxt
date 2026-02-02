import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Search, Plus, Minus, Check, Clock, ShieldCheck, Percent, ChevronRight, ChevronLeft, Heart, Star, Store, MapPin } from 'lucide-react';
import ModuleSwitcher from './ModuleSwitcher';

const CATEGORIES = [
  { id: 'dashboard', name: 'Grocery Dashboard', icon: '🏪' },
  { id: 'fruits-veg', name: 'Fruits & Vegetables', icon: '🥦' },
  { id: 'dairy-bakery', name: 'Dairy & Bakery', icon: '🥛' },
  { id: 'snacks', name: 'Snacks & Beverages', icon: '🥤' },
  { id: 'household', name: 'Household Essentials', icon: '🧹' },
  { id: 'personal', name: 'Personal Care', icon: '🧴' },
  { id: 'meat', name: 'Meat & Seafood', icon: '🍗' },
  { id: 'frozen', name: 'Frozen Foods', icon: '🧊' },
  { id: 'staples', name: 'Rice, Atta & Dal', icon: '🌾' },
  { id: 'masalas', name: 'Spices & Masalas', icon: '🌶️' },
];

const MOCK_PRODUCTS = [
  // Fruits & Veg
  { id: 1, name: 'Fresh Bananas', price: '₹45', originalPrice: '₹60', weight: '1 kg', category: 'fruits-veg', image: 'https://images.unsplash.com/photo-1603833665858-e61d17a86271?q=80&w=500&auto=format&fit=crop' },
  { id: 2, name: 'Red Onions', price: '₹35', originalPrice: '₹45', weight: '1 kg', category: 'fruits-veg', discount: '22% OFF', image: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?q=80&w=500&auto=format&fit=crop' },
  { id: 3, name: 'Fresh Tomatoes', price: '₹40', weight: '500 g', category: 'fruits-veg', image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?q=80&w=500&auto=format&fit=crop' },
  { id: 4, name: 'Green Capsicum', price: '₹55', weight: '500 g', category: 'fruits-veg', image: 'https://images.unsplash.com/photo-1563565375-f3fdf5d6c46c?q=80&w=500&auto=format&fit=crop' },
  { id: 5, name: 'Fresh Spinach', price: '₹25', weight: '250 g', category: 'fruits-veg', image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?q=80&w=500&auto=format&fit=crop' },
  { id: 6, name: 'Organic Carrots', price: '₹50', originalPrice: '₹65', weight: '500 g', category: 'fruits-veg', discount: '23% OFF', image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?q=80&w=500&auto=format&fit=crop' },
  { id: 7, name: 'Green Apples', price: '₹180', weight: '1 kg', category: 'fruits-veg', image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?q=80&w=500&auto=format&fit=crop' },
  { id: 8, name: 'Fresh Potatoes', price: '₹30', weight: '1 kg', category: 'fruits-veg', image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?q=80&w=500&auto=format&fit=crop' },
  
  // Dairy & Bakery
  { id: 9, name: 'Amul Butter', price: '₹56', originalPrice: '₹60', discount: '7% OFF', weight: '100g', category: 'dairy-bakery', image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?q=80&w=500&auto=format&fit=crop' },
  { id: 10, name: 'Whole Wheat Bread', price: '₹40', weight: '400g', category: 'dairy-bakery', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=500&auto=format&fit=crop' },
  { id: 11, name: 'Farm Fresh Milk', price: '₹60', weight: '1L', category: 'dairy-bakery', image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?q=80&w=500&auto=format&fit=crop' },
  { id: 101, name: 'Cheddar Cheese', price: '₹120', weight: '200g', category: 'dairy-bakery', image: 'https://images.unsplash.com/photo-1618167297223-b409746b4121?q=80&w=500&auto=format&fit=crop' },
  { id: 102, name: 'Greek Yogurt', price: '₹45', weight: '100g', category: 'dairy-bakery', image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=500&auto=format&fit=crop' },
  { id: 103, name: 'Fresh Eggs', price: '₹70', weight: '6 pcs', category: 'dairy-bakery', image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?q=80&w=500&auto=format&fit=crop' },
  { id: 1031, name: 'Paneer (Cottage Cheese)', price: '₹90', weight: '200g', category: 'dairy-bakery', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?q=80&w=500&auto=format&fit=crop' },
  { id: 1032, name: 'Condensed Milk', price: '₹130', weight: '400g', category: 'dairy-bakery', image: 'https://images.unsplash.com/photo-1571115164543-d42f56708303?q=80&w=500&auto=format&fit=crop' },
  { id: 1033, name: 'Fresh Cream', price: '₹70', weight: '200ml', category: 'dairy-bakery', image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=500&auto=format&fit=crop' },

  // Snacks
  { id: 12, name: 'Potato Chips', price: '₹20', originalPrice: '₹25', discount: '20% OFF', weight: '50g', category: 'snacks', image: 'https://images.unsplash.com/photo-1566478919030-2617445d9488?q=80&w=500&auto=format&fit=crop' },
  { id: 13, name: 'Cola Drink', price: '₹40', weight: '750ml', category: 'snacks', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=500&auto=format&fit=crop' },
  { id: 14, name: 'Orange Juice', price: '₹120', weight: '1L', category: 'snacks', image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?q=80&w=500&auto=format&fit=crop' },
  { id: 104, name: 'Dark Chocolate', price: '₹150', weight: '100g', category: 'snacks', image: 'https://images.unsplash.com/photo-1511381971729-1a3b93433e56?q=80&w=500&auto=format&fit=crop' },
  { id: 105, name: 'Salted Peanuts', price: '₹30', weight: '100g', category: 'snacks', image: 'https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?q=80&w=500&auto=format&fit=crop' },
  { id: 1051, name: 'Cookies', price: '₹60', weight: '200g', category: 'snacks', image: 'https://images.unsplash.com/photo-1499636138143-bd630f5cf38a?q=80&w=500&auto=format&fit=crop' },
  { id: 1052, name: 'Nachos', price: '₹90', weight: '150g', category: 'snacks', image: 'https://images.unsplash.com/photo-1600952841320-db92ec4047ca?q=80&w=500&auto=format&fit=crop' },
  { id: 1053, name: 'Fruit Cake', price: '₹150', weight: '250g', category: 'snacks', image: 'https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?q=80&w=500&auto=format&fit=crop' },

  // Household
  { id: 15, name: 'Dish Soap', price: '₹110', originalPrice: '₹125', discount: '12% OFF', weight: '500ml', category: 'household', image: 'https://images.unsplash.com/photo-1585837575652-2c96204f3e63?q=80&w=500&auto=format&fit=crop' },
  { id: 106, name: 'Laundry Detergent', price: '₹250', weight: '1L', category: 'household', image: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?q=80&w=500&auto=format&fit=crop' },
  { id: 107, name: 'Paper Towels', price: '₹80', weight: '2 rolls', category: 'household', image: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?q=80&w=500&auto=format&fit=crop' },
  { id: 108, name: 'Floor Cleaner', price: '₹180', weight: '1L', category: 'household', image: 'https://images.unsplash.com/photo-1625477839659-5481d96f9479?q=80&w=500&auto=format&fit=crop' },
  { id: 1081, name: 'Garbage Bags', price: '₹120', weight: '30 pcs', category: 'household', image: 'https://images.unsplash.com/photo-1622657371728-66a98d02c98d?q=80&w=500&auto=format&fit=crop' },
  { id: 1082, name: 'Toilet Cleaner', price: '₹150', weight: '500ml', category: 'household', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=500&auto=format&fit=crop' },
  { id: 1083, name: 'Air Freshener', price: '₹140', weight: '200g', category: 'household', image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=500&auto=format&fit=crop' },
  { id: 1084, name: 'Sponge Wipes', price: '₹60', weight: '3 pcs', category: 'household', image: 'https://images.unsplash.com/photo-1583947581924-860bda6a26fc?q=80&w=500&auto=format&fit=crop' },

  // Personal Care
  { id: 109, name: 'Herbal Shampoo', price: '₹180', weight: '200ml', category: 'personal', image: 'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?q=80&w=500&auto=format&fit=crop' },
  { id: 110, name: 'Bath Soap', price: '₹45', weight: '125g', category: 'personal', image: 'https://images.unsplash.com/photo-1600857062241-98e5dba7f214?q=80&w=500&auto=format&fit=crop' },
  { id: 111, name: 'Toothpaste', price: '₹95', weight: '150g', category: 'personal', image: 'https://images.unsplash.com/photo-1559599238-308793637427?q=80&w=500&auto=format&fit=crop' },
  { id: 112, name: 'Face Wash', price: '₹150', weight: '100ml', category: 'personal', image: 'https://images.unsplash.com/photo-1556228720-1957be83f31a?q=80&w=500&auto=format&fit=crop' },
  { id: 1121, name: 'Body Lotion', price: '₹220', weight: '200ml', category: 'personal', image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfbc8?q=80&w=500&auto=format&fit=crop' },
  { id: 1122, name: 'Deodorant', price: '₹199', weight: '150ml', category: 'personal', image: 'https://images.unsplash.com/photo-1616763355548-1b606f439f86?q=80&w=500&auto=format&fit=crop' },
  { id: 1123, name: 'Hair Oil', price: '₹120', weight: '100ml', category: 'personal', image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=500&auto=format&fit=crop' },
  { id: 1124, name: 'Cotton Buds', price: '₹40', weight: '100 pcs', category: 'personal', image: 'https://images.unsplash.com/photo-1583947581924-860bda6a26fc?q=80&w=500&auto=format&fit=crop' },

  // Meat
  { id: 16, name: 'Chicken Breast', price: '₹280', weight: '500g', category: 'meat', image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?q=80&w=500&auto=format&fit=crop' },
  { id: 113, name: 'Fresh Salmon', price: '₹550', weight: '250g', category: 'meat', image: 'https://images.unsplash.com/photo-1574781330855-d0db8cc6a79c?q=80&w=500&auto=format&fit=crop' },
  { id: 114, name: 'Mutton Curry Cut', price: '₹450', weight: '500g', category: 'meat', image: 'https://images.unsplash.com/photo-1594221708779-94832f4320d1?q=80&w=500&auto=format&fit=crop' },
  { id: 1141, name: 'Prawns', price: '₹380', weight: '250g', category: 'meat', image: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?q=80&w=500&auto=format&fit=crop' },
  { id: 1142, name: 'Fish Fillet', price: '₹400', weight: '500g', category: 'meat', image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a3a1b78?q=80&w=500&auto=format&fit=crop' },
  { id: 1143, name: 'Chicken Wings', price: '₹220', weight: '500g', category: 'meat', image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?q=80&w=500&auto=format&fit=crop' },
  { id: 1144, name: 'Mutton Keema', price: '₹500', weight: '500g', category: 'meat', image: 'https://images.unsplash.com/photo-1544681280-d2dc0444bedd?q=80&w=500&auto=format&fit=crop' },
  { id: 1145, name: 'Crab', price: '₹600', weight: '500g', category: 'meat', image: 'https://images.unsplash.com/photo-1551248429-40975aa4de74?q=80&w=500&auto=format&fit=crop' },

  // Frozen
  { id: 115, name: 'Green Peas', price: '₹85', weight: '500g', category: 'frozen', image: 'https://images.unsplash.com/photo-1592394533824-9436d7d25407?q=80&w=500&auto=format&fit=crop' },
  { id: 116, name: 'Vanilla Ice Cream', price: '₹150', weight: '500ml', category: 'frozen', image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=500&auto=format&fit=crop' },
  { id: 117, name: 'French Fries', price: '₹120', weight: '400g', category: 'frozen', image: 'https://images.unsplash.com/photo-1630384060421-a4323ce5663d?q=80&w=500&auto=format&fit=crop' },
  { id: 1171, name: 'Frozen Corn', price: '₹90', weight: '500g', category: 'frozen', image: 'https://images.unsplash.com/photo-1618684285885-3e284a129d36?q=80&w=500&auto=format&fit=crop' },
  { id: 1172, name: 'Chicken Nuggets', price: '₹180', weight: '250g', category: 'frozen', image: 'https://images.unsplash.com/photo-1562967960-f0da1977e230?q=80&w=500&auto=format&fit=crop' },
  { id: 1173, name: 'Frozen Paratha', price: '₹120', weight: '400g', category: 'frozen', image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=500&auto=format&fit=crop' },
  { id: 1174, name: 'Mixed Veg', price: '₹90', weight: '500g', category: 'frozen', image: 'https://images.unsplash.com/photo-1610348725531-843dff563e2c?q=80&w=500&auto=format&fit=crop' },
  { id: 1175, name: 'Ice Cream Tub', price: '₹250', weight: '1L', category: 'frozen', image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=500&auto=format&fit=crop' },

  // Staples
  { id: 118, name: 'Basmati Rice', price: '₹120', weight: '1kg', category: 'staples', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=500&auto=format&fit=crop' },
  { id: 119, name: 'Wheat Flour (Atta)', price: '₹45', weight: '1kg', category: 'staples', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=500&auto=format&fit=crop' },
  { id: 120, name: 'Toor Dal', price: '₹110', weight: '500g', category: 'staples', image: 'https://images.unsplash.com/photo-1585996653860-29c8e8436413?q=80&w=500&auto=format&fit=crop' },
  { id: 121, name: 'Sunflower Oil', price: '₹160', weight: '1L', category: 'staples', image: 'https://images.unsplash.com/photo-1474979266404-7cadd259c308?q=80&w=500&auto=format&fit=crop' },
  { id: 1211, name: 'Sugar', price: '₹42', weight: '1kg', category: 'staples', image: 'https://images.unsplash.com/photo-1581441363689-1f3c3c414635?q=80&w=500&auto=format&fit=crop' },
  { id: 1212, name: 'Mustard Oil', price: '₹180', weight: '1L', category: 'staples', image: 'https://images.unsplash.com/photo-1474979266404-7cadd259c308?q=80&w=500&auto=format&fit=crop' },
  { id: 1213, name: 'Salt', price: '₹20', weight: '1kg', category: 'staples', image: 'https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?q=80&w=500&auto=format&fit=crop' },
  { id: 1214, name: 'Brown Rice', price: '₹150', weight: '1kg', category: 'staples', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=500&auto=format&fit=crop' },

  // Masalas
  { id: 122, name: 'Turmeric Powder', price: '₹40', weight: '100g', category: 'masalas', image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?q=80&w=500&auto=format&fit=crop' },
  { id: 123, name: 'Red Chilli Powder', price: '₹55', weight: '100g', category: 'masalas', image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=500&auto=format&fit=crop' },
  { id: 124, name: 'Garam Masala', price: '₹65', weight: '50g', category: 'masalas', image: 'https://images.unsplash.com/photo-1599909692063-4d9f6483325b?q=80&w=500&auto=format&fit=crop' },
  { id: 1241, name: 'Cumin Seeds', price: '₹90', weight: '100g', category: 'masalas', image: 'https://images.unsplash.com/photo-1532336414038-cf19250c5757?q=80&w=500&auto=format&fit=crop' },
  { id: 1242, name: 'Coriander Powder', price: '₹40', weight: '100g', category: 'masalas', image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=500&auto=format&fit=crop' },
  { id: 1243, name: 'Black Pepper', price: '₹120', weight: '50g', category: 'masalas', image: 'https://images.unsplash.com/photo-1532336414038-cf19250c5757?q=80&w=500&auto=format&fit=crop' },
  { id: 1244, name: 'Cardamom', price: '₹250', weight: '20g', category: 'masalas', image: 'https://images.unsplash.com/photo-1599909692063-4d9f6483325b?q=80&w=500&auto=format&fit=crop' },
  { id: 1245, name: 'Mustard Seeds', price: '₹30', weight: '100g', category: 'masalas', image: 'https://images.unsplash.com/photo-1532336414038-cf19250c5757?q=80&w=500&auto=format&fit=crop' },
];

const MOCK_STORES = [
  { id: 1, name: 'Fresh Mart', category: 'Organic & Fresh', image: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?q=80&w=500&auto=format&fit=crop' },
  { id: 2, name: 'Daily Grocer', category: 'Daily Essentials', image: 'https://images.unsplash.com/photo-1604719312566-b7e2b0084adb?q=80&w=500&auto=format&fit=crop' },
  { id: 3, name: 'Green Valley', category: 'Fruits & Vegetables', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=500&auto=format&fit=crop' },
];

const BEST_STORES_NEARBY = [
  { id: 1, name: 'Fresh Mart', distance: '7 km', image: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?q=80&w=500&auto=format&fit=crop', rating: 4.5, time: '35 mins' },
  { id: 2, name: 'Daily Grocer', distance: '12 km', image: 'https://images.unsplash.com/photo-1604719312566-b7e2b0084adb?q=80&w=500&auto=format&fit=crop', rating: 4.2, time: '45 mins' },
  { id: 3, name: 'Green Valley', distance: '5 km', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=500&auto=format&fit=crop', rating: 4.8, time: '25 mins' },
  { id: 4, name: 'Super Bazaar', distance: '8 km', image: 'https://images.unsplash.com/photo-1534723452862-4c874018d66d?q=80&w=500&auto=format&fit=crop', rating: 4.3, time: '40 mins' },
];

const NEW_ON_ECOMNXT = [
  { id: 1, name: 'Organic Harvest', status: 'Open', distance: '2.5 km', image: 'https://images.unsplash.com/photo-1610348725531-843dff563e2c?q=80&w=500&auto=format&fit=crop', rating: 4.9, time: '20 mins' },
  { id: 2, name: 'Nature Basket', status: 'Closed', distance: '15 km', image: 'https://images.unsplash.com/photo-1583258292688-d0213dc5a3a8?q=80&w=500&auto=format&fit=crop', rating: 4.0, time: 'Closed' },
  { id: 3, name: 'Farm Fresh', status: 'Open', distance: '4 km', image: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?q=80&w=500&auto=format&fit=crop', rating: 4.6, time: '30 mins' },
];

const POPULAR_ITEMS_NEARBY = [
  { id: 101, name: 'Cheddar Cheese', price: '₹120', discount: '10%', rating: 4.5, image: 'https://images.unsplash.com/photo-1618167297223-b409746b4121?q=80&w=500&auto=format&fit=crop', weight: '200g' },
  { id: 102, name: 'Greek Yogurt', price: '₹45', discount: '', rating: 4.3, image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=500&auto=format&fit=crop', weight: '100g' },
  { id: 103, name: 'Fresh Eggs', price: '₹70', discount: '5%', rating: 4.7, image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?q=80&w=500&auto=format&fit=crop', weight: '6 pcs' },
  { id: 104, name: 'Dark Chocolate', price: '₹150', discount: '15%', rating: 4.8, image: 'https://images.unsplash.com/photo-1511381971729-1a3b93433e56?q=80&w=500&auto=format&fit=crop', weight: '100g' },
];

const GroceryPage = ({ location, onAddToCart, onUpdateQuantity, cartItems, activeCategory }) => {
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
                     <Star className="w-2.5 h-2.5 fill-current" /> 4.2
                   </div>
                   <div className="flex items-center gap-1 text-[10px] text-gray-500">
                     <Clock className="w-3 h-3" />
                     <span>25 mins</span>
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
        subtitle="Top rated stores in your area"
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

  const NewStoresSection = () => (
    <div className="mb-12">
      <SectionHeader 
        title="New on EcommNxt" 
        subtitle="Explore newly added stores"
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
      <SectionHeader title="Popular Stores" subtitle="Customer favorites" />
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
        title="More Stores" 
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
                <h1 className="text-3xl font-bold text-white tracking-tight">{activeCategory || 'Grocery'} Shop</h1>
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
                          placeholder={`Search for ${activeCategory?.toLowerCase() || 'items'}...`}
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
                          src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1200&auto=format&fit=crop" 
                          alt="Grocery Banner" 
                          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-50"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                        <div className="absolute bottom-0 left-0 p-6 md:p-10">
                          <span className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider mb-3 border border-white/10">
                            Fresh & Fast
                          </span>
                          <h2 className="text-3xl md:text-5xl font-bold text-white mb-2">
                            Quality You Can Trust
                          </h2>
                          <p className="text-white/80 text-lg max-w-xl">
                            Get fresh groceries delivered in 15 minutes.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Right Column: Recommended Stores */}
                    <div className="col-span-3">
                      <div className="bg-[#111] rounded-xl p-4 border border-white/5 h-full shadow-lg overflow-hidden">
                         <RecommendedStoresSection />
                      </div>
                    </div>
                  </div>

                  {/* Tablet/Mobile Layout (<1024px) */}
                  <div className="lg:hidden space-y-6">
                    <div className="relative w-full h-48 md:h-64 rounded-3xl overflow-hidden shadow-2xl">
                      <div className="absolute inset-0 bg-gradient-to-r from-[#3f37c9] to-[#f72585] opacity-90"></div>
                      <img 
                        src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1200&auto=format&fit=crop" 
                        alt="Grocery Banner" 
                        className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-50"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                      <div className="absolute bottom-0 left-0 p-6 md:p-10">
                        <span className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider mb-3 border border-white/10">
                          Fresh & Fast
                        </span>
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-2">
                          Quality You Can Trust
                        </h2>
                        <p className="text-white/80 text-lg max-w-xl">
                          Get fresh groceries delivered in 15 minutes.
                        </p>
                      </div>
                    </div>
                    <div className="relative w-full">
                      <input 
                        type="text"
                        placeholder={`Search for ${activeCategory?.toLowerCase() || 'items'}...`}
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
                        ? 'Grocery Dashboard' 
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

export default GroceryPage;
