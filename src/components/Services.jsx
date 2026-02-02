import React from 'react';
import { ShoppingBasket, Utensils, Pill, ShoppingBag, Package } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Services = () => {
  const navigate = useNavigate();
  const services = [
    { id: 1, title: 'Grocery', desc: 'Daily essentials', icon: ShoppingBasket, popular: true },
    { id: 2, title: 'Food', desc: 'Restaurant delivery', icon: Utensils, popular: false },
    { id: 3, title: 'Pharmacy', desc: 'Medicines & care', icon: Pill, popular: false },
    { id: 4, title: 'Ecommerce', desc: 'Shop everything', icon: ShoppingBag, popular: false },
    { id: 5, title: 'Parcel', desc: 'Send packages', icon: Package, popular: false },
  ];

  const handleServiceClick = (title) => {
    const routes = {
      'Grocery': '/grocery',
      'Food': '/food',
      'Pharmacy': '/pharmacy',
      'Ecommerce': '/ecommerce',
      'Parcel': '/parcel'
    };
    const route = routes[title];
    if (route) {
      navigate(route);
    }
  };

  return (
    <section id="services" className="py-20 bg-gray-950">
      <div className="container mx-auto px-4">
        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Explore Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Services</span>
        </h2>

        {/* Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {services.map((service) => (
            <div 
              key={service.id}
              onClick={() => handleServiceClick(service.title)}
              className={`
                relative p-6 rounded-2xl bg-white/5 border border-white/5 
                hover:border-transparent hover:scale-105 transition-all duration-300 group cursor-pointer
                ${service.popular ? 'ring-1 ring-secondary/50 shadow-[0_0_15px_rgba(247,37,133,0.15)]' : ''}
              `}
            >
              {/* Hover Gradient Border Effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary to-secondary opacity-0 group-hover:opacity-100 -z-10 blur-sm transition-opacity duration-300"></div>
              <div className="absolute inset-[1px] rounded-2xl bg-gray-900 z-0"></div>

              <div className="relative z-10 flex flex-col items-center text-center h-full">
                <div className={`
                  w-14 h-14 rounded-full flex items-center justify-center mb-4
                  ${service.popular ? 'bg-secondary/20 text-secondary' : 'bg-white/5 text-gray-400 group-hover:text-white group-hover:bg-white/10'}
                  transition-colors duration-300
                `}>
                  <service.icon className="w-7 h-7" />
                </div>
                
                <h3 className="text-lg font-bold text-white mb-2">{service.title}</h3>
                <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors">
                  {service.desc}
                </p>

                {service.popular && (
                  <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-secondary text-[10px] font-bold text-white uppercase tracking-wider">
                    Hot
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
