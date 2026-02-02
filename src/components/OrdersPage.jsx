import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, History, Package, ArrowRight } from 'lucide-react';

const OrdersPage = ({ user }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('running'); // 'running' | 'history'
  const [orders, setOrders] = useState({ running: [], history: [] });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (!user) {
      // Guest sees empty state
      setOrders({ running: [], history: [] });
      return;
    }

    const allOrders = JSON.parse(localStorage.getItem('ecomm_orders') || '{}');
    const userOrders = allOrders[user.id] || [];

    const running = userOrders.filter(o => o.status === 'Running');
    const history = userOrders.filter(o => o.status !== 'Running');

    setOrders({ running, history });
  }, [user]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  // if (!user) return null; // Guest should see empty page

  const currentList = activeTab === 'running' ? orders.running : orders.history;

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-24 pb-12 px-4 md:px-8">
      <div className="max-w-3xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">My Orders</h1>
          <p className="text-gray-400">Track your current and past orders</p>
        </div>

        <div className="inline-flex rounded-full bg-white/5 border border-white/10 p-1">
          <button
            onClick={() => setActiveTab('running')}
            className={`px-5 py-2.5 rounded-full text-sm font-medium flex items-center gap-2 transition-colors ${
              activeTab === 'running'
                ? 'bg-gradient-to-r from-[#3f37c9] to-[#f72585] text-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Clock className="w-4 h-4" />
            Running
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`px-5 py-2.5 rounded-full text-sm font-medium flex items-center gap-2 transition-colors ${
              activeTab === 'history'
                ? 'bg-gradient-to-r from-[#3f37c9] to-[#f72585] text-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <History className="w-4 h-4" />
            History
          </button>
        </div>

        {currentList.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-2">
              <Package className="w-8 h-8 text-[#f72585]" />
            </div>
            <h2 className="text-xl font-bold text-white">No order found</h2>
            <p className="text-gray-500 text-sm max-w-xs">
              You have no {activeTab === 'running' ? 'active orders right now.' : 'past orders yet.'}
            </p>
            <button
              onClick={() => navigate('/')}
              className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#3f37c9] to-[#f72585] text-white text-sm font-medium shadow-lg shadow-[#3f37c9]/30 hover:shadow-[#3f37c9]/50 transition-all"
            >
              Start Shopping
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {currentList.map((order) => (
              <div
                key={order.id}
                className="bg-white/5 border border-white/10 rounded-2xl p-4 md:p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                      Order ID
                    </span>
                    <span className="text-sm font-mono text-gray-300">{order.id}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-sm text-gray-400">
                    <span>
                      {new Date(order.date).toLocaleString(undefined, {
                        dateStyle: 'medium',
                        timeStyle: 'short',
                      })}
                    </span>
                    <span>•</span>
                    <span className="font-semibold text-white">₹{order.totalAmount.toFixed(2)}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      order.status === 'Running'
                        ? 'bg-[#3f37c9]/15 text-[#3f37c9] border border-[#3f37c9]/40'
                        : 'bg-[#f72585]/15 text-[#f72585] border border-[#f72585]/40'
                    }`}
                  >
                    {order.status}
                  </span>
                  <button className="px-4 py-2 rounded-full border border-white/15 text-xs font-medium text-gray-200 hover:bg-white/10 transition-colors flex items-center gap-2">
                    View details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrdersPage;
