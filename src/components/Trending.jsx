import React from 'react';
import { ArrowRight } from 'lucide-react';

const Trending = () => {
  const trends = [
    {
      id: 1,
      title: "Fresh Groceries",
      subtitle: "Farm fresh to your door",
      gradient: "from-emerald-600/80 to-teal-900/80",
      image: "bg-[url('https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2574&auto=format&fit=crop')]"
    },
    {
      id: 2,
      title: "Local Food Favorites",
      subtitle: "Best in town",
      gradient: "from-orange-600/80 to-red-900/80",
      image: "bg-[url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2670&auto=format&fit=crop')]"
    },
    {
      id: 3,
      title: "Pharmacy Essentials",
      subtitle: "Health & Wellness",
      gradient: "from-blue-600/80 to-indigo-900/80",
      image: "bg-[url('https://images.unsplash.com/photo-1631549916768-4119b2e5f926?q=80&w=2679&auto=format&fit=crop')]"
    }
  ];

  return (
    <section className="py-20 bg-gray-950/50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-10">What's Trending</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {trends.map((trend) => (
            <div 
              key={trend.id}
              onClick={() => console.log(`Selected Trend: ${trend.title}`)}
              className="group relative h-64 rounded-3xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1"
            >
              {/* Background Image */}
              <div className={`absolute inset-0 bg-cover bg-center ${trend.image} transition-transform duration-700 group-hover:scale-110`}></div>
              
              {/* Gradient Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-t ${trend.gradient} opacity-90 transition-opacity duration-300`}></div>
              
              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <h3 className="text-2xl font-bold text-white mb-2">{trend.title}</h3>
                <p className="text-white/80 mb-6">{trend.subtitle}</p>
                
                <div className="flex items-center gap-2 text-white font-semibold opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  Shop Now <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trending;
