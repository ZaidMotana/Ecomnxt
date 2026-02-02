import React from 'react';
import { Phone, MapPin, Mail, ExternalLink } from 'lucide-react';

const HelpSupportPage = () => {
  const contacts = [
    {
      icon: Phone,
      title: 'Call Us',
      value: '+91 12345 67890',
      action: 'tel:+911234567890',
      color: 'text-green-500',
      bg: 'bg-green-500/10'
    },
    {
      icon: Mail,
      title: 'Email Us',
      value: 'support@ecommnxt.com',
      action: 'mailto:support@ecommnxt.com',
      color: 'text-blue-500',
      bg: 'bg-blue-500/10'
    },
    {
      icon: MapPin,
      title: 'Address',
      value: '123, Tech Park, Bangalore, India',
      action: 'https://maps.google.com',
      color: 'text-[#f72585]',
      bg: 'bg-[#f72585]/10'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-24 pb-12 px-4 md:px-8">
      <div className="max-w-4xl mx-auto space-y-12">
        
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white">How We Can Help You?</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Our team is available 24/7 to assist you with any queries or issues.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {contacts.map((contact, index) => (
            <a 
              key={index}
              href={contact.action}
              target={contact.title === 'Address' ? '_blank' : undefined}
              rel="noreferrer"
              className="bg-white/5 border border-white/10 rounded-3xl p-8 flex flex-col items-center text-center hover:bg-white/10 hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className={`w-16 h-16 rounded-2xl ${contact.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <contact.icon className={`w-8 h-8 ${contact.color}`} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{contact.title}</h3>
              <p className="text-gray-400 group-hover:text-white transition-colors">{contact.value}</p>
              {contact.title === 'Address' && <ExternalLink size={16} className="mt-4 text-gray-500" />}
            </a>
          ))}
        </div>

        {/* FAQ Section Placeholder */}
        <div className="space-y-6 pt-8 border-t border-white/10">
          <h2 className="text-2xl font-bold text-white">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white/5 rounded-xl p-6 border border-white/5">
                <h3 className="text-lg font-medium text-white mb-2">How do I track my order?</h3>
                <p className="text-gray-400 text-sm">You can track your order from the 'My Orders' section in the menu. Click on any active order to see real-time status.</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default HelpSupportPage;
