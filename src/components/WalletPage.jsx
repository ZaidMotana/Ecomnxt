import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Wallet, ArrowUpRight, ArrowDownLeft, Clock } from 'lucide-react';

const WalletPage = ({ user }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('all'); // 'all', 'credit', 'debit'
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Mock transactions - in real app, fetch from backend or localStorage
    // Using mock data for now to match UI requirements
    setTransactions([
      { id: 1, type: 'credit', amount: 150, desc: 'Refund Added', date: new Date() },
      { id: 2, type: 'debit', amount: 320, desc: 'Order Payment', date: new Date(Date.now() - 86400000) },
      { id: 3, type: 'credit', amount: 50, desc: 'Referral Bonus', date: new Date(Date.now() - 172800000) },
    ]);
  }, [user, navigate]);

  if (!user) return null;

  const balance = user?.walletBalance || '₹0.00';

  const filteredTransactions = transactions.filter(t => {
    if (activeTab === 'all') return true;
    return t.type === activeTab;
  });

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-24 pb-12 px-4 md:px-8 text-white">
      <div className="max-w-2xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold">My Wallet</h1>
        
        {/* Balance Card */}
        <div className="bg-gradient-to-r from-[#3f37c9] to-[#f72585] rounded-3xl p-8 flex flex-col items-center justify-center text-center shadow-lg shadow-[#3f37c9]/20 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
          <Wallet className="w-12 h-12 mb-4 text-white/80 z-10" />
          <p className="text-white/80 font-medium mb-1 z-10">Total Balance</p>
          <h2 className="text-4xl font-bold z-10">{balance}</h2>
        </div>

        {/* Transactions Section */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-lg">Transaction History</h3>
            
            {/* Tabs */}
            <div className="flex bg-white/5 rounded-full p-1 border border-white/10">
              {['all', 'credit', 'debit'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold capitalize tracking-wider transition-all ${
                    activeTab === tab 
                      ? 'bg-white text-black shadow-sm' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {filteredTransactions.length === 0 ? (
            // Empty State
            <div className="flex flex-col items-center justify-center py-16 text-center space-y-4 bg-white/5 rounded-3xl border border-white/5">
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-2">
                <Clock className="w-8 h-8 text-gray-500" />
              </div>
              <h3 className="text-lg font-bold text-white">No wallet transactions found</h3>
              <p className="text-gray-500 text-sm max-w-xs">
                You haven't made any transactions using your wallet yet.
              </p>
            </div>
          ) : (
            // List
            <div className="space-y-3">
              {filteredTransactions.map((t) => (
                <div 
                  key={t.id} 
                  className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      t.type === 'credit' 
                        ? 'bg-green-500/10 text-green-500' 
                        : 'bg-red-500/10 text-red-500'
                    }`}>
                      {t.type === 'credit' ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
                    </div>
                    <div>
                      <p className="font-bold text-white">{t.desc}</p>
                      <p className="text-xs text-gray-500">
                        {t.date.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })}
                        {' • '}
                        {t.date.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                  <span className={`font-bold text-lg ${
                    t.type === 'credit' ? 'text-green-500' : 'text-red-500'
                  }`}>
                    {t.type === 'credit' ? '+' : '-'}₹{t.amount.toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WalletPage;
