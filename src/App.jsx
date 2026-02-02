import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import Footer from './components/Footer';
import CategoryModal from './components/CategoryModal';
import LocationModal from './components/LocationModal';
import SideMenu from './components/SideMenu';
import GroceryPage from './components/GroceryPage';
import AuthModal from './components/AuthModal';
import CartDrawer from './components/CartDrawer';
import NotificationPanel from './components/NotificationPanel';
import GenericModal from './components/GenericModal';
import Toast from './components/Toast';
import JoinSellerPage from './components/JoinSellerPage';
import JoinDeliveryManPage from './components/JoinDeliveryManPage';
import ModuleSwitcher from './components/ModuleSwitcher';
import ScrollToTop from './components/ScrollToTop';
import FoodPage from './components/FoodPage';
import PharmacyPage from './components/PharmacyPage';
import EcommercePage from './components/EcommercePage';
import ParcelPage from './components/ParcelPage';
import ProfilePage from './components/ProfilePage';
import OrdersPage from './components/OrdersPage';
import AddressPage from './components/AddressPage';
import AddAddressPage from './components/AddAddressPage';
import CouponPage from './components/CouponPage';
import HelpSupportPage from './components/HelpSupportPage';
import RefundPolicyPage from './components/RefundPolicyPage';
import WalletPage from './components/WalletPage';
import LoyaltyPointsPage from './components/LoyaltyPointsPage';
import ReferEarnPage from './components/ReferEarnPage';
import LiveChat from './components/LiveChat';

// Wrapper component to handle routing logic inside Router context
const AppContent = () => {
  const navigate = useNavigate();
  const locationPath = useLocation();

  // --- Modals & Drawers States ---
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [isSideMenuOpen, setIsSideMenuOpen] = useState(false);
  
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'join'
  
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [isNotificationPanelOpen, setIsNotificationPanelOpen] = useState(false);
  const [isLiveChatOpen, setIsLiveChatOpen] = useState(false);
  
  const [isGenericModalOpen, setIsGenericModalOpen] = useState(false);
  const [genericModalContent, setGenericModalContent] = useState({ title: '', content: '' });

  // --- Data States ---
  const [location, setLocation] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [user, setUser] = useState(null);
  const [isGuest, setIsGuest] = useState(false);
  const [toast, setToast] = useState(null); // { message, type }
  const [theme, setTheme] = useState(() => localStorage.getItem('ecomm_theme') || 'dark');

  // Initialize state from localStorage
  useEffect(() => {
    // Location is intentionally NOT loaded from localStorage to ensure it resets on reload
    // const savedLocation = localStorage.getItem('ecomm_location'); 
    
    const savedCart = localStorage.getItem('ecomm_cart');
    const savedUser = localStorage.getItem('ecomm_user');
    const savedGuest = localStorage.getItem('ecomm_is_guest');

    // if (savedLocation) setLocation(savedLocation); // Disabled for refresh reset
    if (savedCart) setCartItems(JSON.parse(savedCart));
    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        const enhancedUser = {
          ...parsedUser,
          joinedDate: parsedUser.joinedDate || 'Jan 2024',
          walletBalance: parsedUser.walletBalance || '₹2,450.00',
          totalOrders: parsedUser.totalOrders || 12,
          loyaltyPoints: parsedUser.loyaltyPoints || 350
        };
        setUser(enhancedUser);
      } catch (e) {
        console.error("Failed to parse saved user", e);
      }
    }

    if (savedGuest) {
      try {
        setIsGuest(JSON.parse(savedGuest));
      } catch (e) {
        console.error("Failed to parse guest flag", e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('ecomm_theme', theme);
  }, [theme]);

  // --- Handlers ---
  
  // Auth
  const handleLogin = (userData) => {
    const enhancedUser = {
      ...userData,
      joinedDate: userData.joinedDate || 'Jan 2024',
      walletBalance: userData.walletBalance || '₹2,450.00',
      totalOrders: userData.totalOrders || 12,
      loyaltyPoints: userData.loyaltyPoints || 350
    };
    setUser(enhancedUser);
    localStorage.setItem('ecomm_user', JSON.stringify(enhancedUser));
    setIsGuest(false);
    localStorage.removeItem('ecomm_is_guest');
    setIsAuthModalOpen(false);
    setToast({ message: 'Login Successful', type: 'success' });
    
    // Check if location is set, if not prompt
    if (!location) {
      setTimeout(() => {
        setIsLocationModalOpen(true);
      }, 1000);
    }
  };

  const handleContinueAsGuest = () => {
    setUser(null);
    setIsGuest(true);
    localStorage.setItem('ecomm_is_guest', 'true');
    localStorage.removeItem('ecomm_user');
    setIsAuthModalOpen(false);
    setToast({ message: 'Continuing as guest', type: 'success' });
  };

  const handleLogout = () => {
    setUser(null);
    setIsGuest(false);
    localStorage.removeItem('ecomm_user');
    localStorage.removeItem('ecomm_is_guest');
    setToast({ message: 'Logged out successfully', type: 'success' });
    setIsSideMenuOpen(false); // Close menu if open
  };

  // Location
  const openLocationModal = () => setIsLocationModalOpen(true);
  const closeLocationModal = () => setIsLocationModalOpen(false);

  const handleLocationConfirm = (newLocationObj) => {
    console.log("Location confirmed:", newLocationObj);
    const locationName = newLocationObj.name || newLocationObj;
    setLocation(locationName);
    // localStorage.setItem('ecomm_location', JSON.stringify(newLocationObj)); // Do not persist location
    setIsLocationModalOpen(false);
    setTimeout(() => {
      setIsCategoryModalOpen(true);
    }, 500); 
  };

  // Category
  const openCategoryModal = () => setIsCategoryModalOpen(true);
  const closeCategoryModal = () => setIsCategoryModalOpen(false);

  const handleCategorySelect = (selectedCategory) => {
    console.log("Category selected:", selectedCategory);
    // Navigate to the selected category route
    const route = `/${selectedCategory.toLowerCase()}`;
    navigate(route);
    setIsCategoryModalOpen(false);
  };

  // Side Menu
  const openSideMenu = () => setIsSideMenuOpen(true);
  const closeSideMenu = () => setIsSideMenuOpen(false);

  // Auth (Login/Join)
  const openLoginModal = () => {
    setAuthMode('login');
    setIsAuthModalOpen(true);
    setIsSideMenuOpen(false);
    setIsLocationModalOpen(false);
    setIsCategoryModalOpen(false);
    setIsCartDrawerOpen(false);
    setIsNotificationPanelOpen(false);
    setIsGenericModalOpen(false);
  };

  const openJoinModal = () => {
    setAuthMode('join');
    setIsAuthModalOpen(true);
    setIsSideMenuOpen(false);
    setIsLocationModalOpen(false);
    setIsCategoryModalOpen(false);
    setIsCartDrawerOpen(false);
    setIsNotificationPanelOpen(false);
    setIsGenericModalOpen(false);
  };

  const closeAuthModal = () => setIsAuthModalOpen(false);

  // Cart
  const openCartDrawer = () => setIsCartDrawerOpen(true);
  const closeCartDrawer = () => setIsCartDrawerOpen(false);

  const handleAddToCart = (product) => {
    console.log("Added to cart:", product.name);
    setCartItems(prev => {
      const existingItem = prev.find(item => item.id === product.id);
      if (existingItem) {
        // Increment quantity
        const updated = prev.map(item => 
          item.id === product.id ? { ...item, quantity: (item.quantity || 1) + 1 } : item
        );
        localStorage.setItem('ecomm_cart', JSON.stringify(updated));
        return updated;
      } else {
        // Add new item with quantity 1
        const updated = [...prev, { ...product, quantity: 1 }];
        localStorage.setItem('ecomm_cart', JSON.stringify(updated));
        setIsCartDrawerOpen(true);
        return updated;
      }
    });
  };

  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemoveFromCart(cartItems.findIndex(item => item.id === productId));
      return;
    }
    setCartItems(prev => {
      const updated = prev.map(item => 
        item.id === productId ? { ...item, quantity: newQuantity } : item
      );
      localStorage.setItem('ecomm_cart', JSON.stringify(updated));
      return updated;
    });
  };

  const handleRemoveFromCart = (index) => {
    const updatedCart = cartItems.filter((_, i) => i !== index);
    setCartItems(updatedCart);
    localStorage.setItem('ecomm_cart', JSON.stringify(updatedCart));
  };

  // Notifications
  const toggleNotificationPanel = () => setIsNotificationPanelOpen(!isNotificationPanelOpen);
  const closeNotificationPanel = () => setIsNotificationPanelOpen(false);

  // Generic Modal (Help, About)
  const openGenericModal = (title, content) => {
    setGenericModalContent({ title, content });
    setIsGenericModalOpen(true);
    setIsSideMenuOpen(false);
  };

  const closeGenericModal = () => setIsGenericModalOpen(false);

  const LoginRoute = () => {
    useEffect(() => {
      setAuthMode('login');
      setIsAuthModalOpen(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, []);

    return (
      <div className="min-h-screen bg-gray-950 pt-24 pb-12 px-4 flex items-start justify-center">
        <p className="text-gray-400 text-sm">Please log in to continue.</p>
      </div>
    );
  };

  // Logo Click (Redirect to Landing)
  const handleLogoClick = () => {
    setIsLocationModalOpen(false);
    setIsCategoryModalOpen(false);
    setIsSideMenuOpen(false);
    setIsAuthModalOpen(false);
    setIsCartDrawerOpen(false);
    setIsNotificationPanelOpen(false);
    setIsGenericModalOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    navigate('/');
  };

  // Orders storage helper (mock)
  const saveOrderForUser = (order) => {
    if (!user) return;
    const allOrders = JSON.parse(localStorage.getItem('ecomm_orders') || '{}');
    const userOrders = allOrders[user.id] || [];
    const updatedOrders = [...userOrders, order];
    allOrders[user.id] = updatedOrders;
    localStorage.setItem('ecomm_orders', JSON.stringify(allOrders));
    const updatedUser = {
      ...user,
      totalOrders: (user.totalOrders || 0) + 1
    };
    setUser(updatedUser);
    localStorage.setItem('ecomm_user', JSON.stringify(updatedUser));
  };

  const handleCheckout = () => {
    if (!user) {
      setIsCartDrawerOpen(false);
      setIsAuthModalOpen(true);
      setAuthMode('login');
      setToast({ message: 'Please log in to place an order', type: 'error' });
      return;
    }

    if (!cartItems.length) return;

    const totalAmount = cartItems.reduce((sum, item) => {
      const price = parseFloat(item.price.replace(/[^0-9.]/g, ''));
      const qty = item.quantity || 1;
      return sum + price * qty;
    }, 0);

    const newOrder = {
      id: 'ORD-' + Date.now(),
      status: 'Running',
      date: new Date().toISOString(),
      totalAmount,
      items: cartItems
    };

    saveOrderForUser(newOrder);
    setCartItems([]);
    localStorage.setItem('ecomm_cart', JSON.stringify([]));
    setIsCartDrawerOpen(false);
    setToast({ message: 'Order placed successfully', type: 'success' });
  };

  // Toast Helper
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  const appClass = theme === 'light'
    ? 'light min-h-screen bg-gray-50 font-sans text-gray-900 selection:bg-secondary/20 selection:text-gray-900 relative'
    : 'min-h-screen bg-gray-950 font-sans text-white selection:bg-secondary selection:text-white relative';

  return (
    <div className={appClass}>
      <Navbar 
        selectedLocation={location || "Select Location"} 
        openLocationPopup={openLocationModal}
        openSideMenu={openSideMenu}
        cartCount={cartItems.length}
        onLoginClick={openLoginModal}
        onJoinClick={openJoinModal}
        onCartClick={openCartDrawer}
        onNotificationClick={toggleNotificationPanel}
        isNotificationOpen={isNotificationPanelOpen}
        onLogoClick={handleLogoClick}
        user={user}
        onLogoutClick={handleLogout}
      />
      
      <main onClick={() => isNotificationPanelOpen && closeNotificationPanel()}>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<LandingPage openLocationPopup={openLocationModal} />} />
          <Route path="/grocery" element={
            <GroceryPage 
              location={location} 
              onAddToCart={handleAddToCart}
              onUpdateQuantity={handleUpdateQuantity}
              cartItems={cartItems}
              activeCategory="Grocery"
            />
          } />
          <Route path="/login" element={<LoginRoute />} />
           {/* Food Module - New Dedicated Page */}
           <Route path="/food" element={<FoodPage onAddToCart={handleAddToCart} onUpdateQuantity={handleUpdateQuantity} cartItems={cartItems} />} />
           
           {/* Pharmacy Module - New Dedicated Page */}
           <Route path="/pharmacy" element={<PharmacyPage location={location} onAddToCart={handleAddToCart} onUpdateQuantity={handleUpdateQuantity} cartItems={cartItems} />} />
           
           {/* Ecommerce Module - New Dedicated Page */}
           <Route path="/ecommerce" element={<EcommercePage onAddToCart={handleAddToCart} onUpdateQuantity={handleUpdateQuantity} cartItems={cartItems} />} />
           
           {/* Parcel Module - New Dedicated Page */}
           <Route path="/parcel" element={<ParcelPage onAddToCart={handleAddToCart} cartItems={cartItems} />} />
           
           {/* Partner Registration Routes */}
           <Route path="/join-seller" element={<JoinSellerPage showToast={showToast} />} />
           <Route path="/join-delivery" element={<JoinDeliveryManPage showToast={showToast} />} />
            
            {/* Protected Routes */}
            <Route path="/profile" element={<ProfilePage user={user} onLogout={handleLogout} />} />
            <Route path="/orders" element={<OrdersPage user={user} />} />
            <Route path="/address" element={<AddressPage user={user} />} />
            <Route path="/address/add" element={<AddAddressPage user={user} />} />
            
            {/* New Menu Pages */}
            <Route path="/coupons" element={<CouponPage />} />
            <Route path="/help-and-support" element={<HelpSupportPage />} />
            <Route path="/refund-policy" element={<RefundPolicyPage />} />
            <Route path="/wallet" element={<WalletPage user={user} />} />
            <Route path="/loyalty-points" element={<LoyaltyPointsPage user={user} />} />
            <Route path="/refer-earn" element={<ReferEarnPage />} />
        </Routes>
      </main>
      
      <ModuleSwitcher />

      <Footer />
      
      {/* --- Modals & Overlays --- */}
      
      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}

      {/* Location */}
      {isLocationModalOpen && (
        <LocationModal 
          closePopup={closeLocationModal} 
          setLocation={handleLocationConfirm}
        />
      )}

      {/* Category */}
      {isCategoryModalOpen && (
        <CategoryModal 
          closePopup={closeCategoryModal} 
          setCategory={handleCategorySelect}
          location={location}
        />
      )}

      {/* Auth (Login / Join) */}
      <AuthModal 
        isOpen={isAuthModalOpen}
        onClose={closeAuthModal}
        initialMode={authMode}
        onLogin={handleLogin}
        onContinueAsGuest={handleContinueAsGuest}
        showToast={showToast}
      />

      {/* Cart Drawer */}
      <CartDrawer 
        isOpen={isCartDrawerOpen}
        onClose={closeCartDrawer}
        cartItems={cartItems}
        onRemoveItem={handleRemoveFromCart}
        onCheckout={handleCheckout}
      />

      {/* Notification Panel */}
      <NotificationPanel 
        isOpen={isNotificationPanelOpen}
        onClose={closeNotificationPanel}
      />

      {/* Side Menu */}
      <SideMenu 
        isOpen={isSideMenuOpen} 
        closeMenu={closeSideMenu} 
        onLoginClick={openLoginModal}
        onJoinClick={openJoinModal}
        onHelpClick={() => openGenericModal('Help & Support', 'For support, please contact us at support@ecommnxt.com or call +91-1234567890.')}
        onAboutClick={() => openGenericModal('About Us', 'EcommNxt is your one-stop shop for all your daily needs. We deliver fresh groceries, food, and more in minutes.')}
        onLiveChatClick={() => setIsLiveChatOpen(true)}
        user={user}
        onLogoutClick={handleLogout}
        theme={theme}
        onThemeToggle={() => setTheme(prev => (prev === 'dark' ? 'light' : 'dark'))}
      />

      {/* Live Chat */}
      <LiveChat 
        isOpen={isLiveChatOpen} 
        onClose={() => setIsLiveChatOpen(false)}
        user={user}
      />

      {/* Generic Info Modal */}
      <GenericModal 
        isOpen={isGenericModalOpen}
        onClose={closeGenericModal}
        title={genericModalContent.title}
        content={genericModalContent.content}
      />
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
