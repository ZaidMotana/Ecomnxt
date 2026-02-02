import React, { useEffect } from 'react';
import { X, ShoppingBag, Trash2 } from 'lucide-react';

const CartDrawer = ({ isOpen, onClose, cartItems = [], onRemoveItem, onCheckout }) => {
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

  const total = cartItems.reduce((sum, item) => {
    const price = parseFloat(item.price.replace(/[^0-9.]/g, ''));
    const qty = item.quantity || 1;
    return sum + price * qty;
  }, 0);

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] animate-fade-in"
        onClick={onClose}
      ></div>

      {/* Drawer */}
      <div className="fixed top-0 right-0 h-full w-full max-w-md bg-gray-900 border-l border-white/10 z-[70] shadow-2xl transform transition-transform duration-300 animate-slide-in-right flex flex-col">
        
        {/* Header */}
        <div className="p-4 border-b border-white/5 flex items-center justify-between bg-gray-900/50 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-secondary" />
            <h2 className="text-lg font-bold text-white">Your Cart ({cartItems.length})</h2>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/5 transition-colors text-gray-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-500 space-y-4">
              <ShoppingBag className="w-16 h-16 opacity-20" />
              <p>Your cart is empty</p>
              <button 
                onClick={onClose}
                className="px-6 py-2 rounded-full bg-white/5 hover:bg-white/10 text-white text-sm font-medium transition-colors"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            cartItems.map((item, index) => (
              <div key={`${item.id}-${index}`} className="flex gap-4 p-3 rounded-xl bg-white/5 border border-white/5">
                <div className="w-20 h-20 rounded-lg bg-black/20 flex items-center justify-center text-2xl">
                  {item.image}
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <h3 className="font-medium text-white line-clamp-2">{item.name}</h3>
                    <button 
                      onClick={() => onRemoveItem(index)}
                      className="p-1 hover:text-red-400 text-gray-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-gray-400 text-sm">{item.category}</span>
                    <span className="text-secondary font-bold">{item.price}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="p-4 border-t border-white/5 bg-gray-900/50 backdrop-blur-md space-y-4">
            <div className="flex justify-between items-center text-lg font-bold text-white">
              <span>Total</span>
              <span>₹{total.toFixed(2)}</span>
            </div>
            <button 
              onClick={onCheckout}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-bold shadow-lg shadow-primary/25 hover:shadow-primary/40 transform active:scale-[0.98] transition-all"
            >
              Place Order
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
