import React, { useEffect, useState, useCallback } from 'react';
import { X, MapPin, Search, Navigation, Loader2 } from 'lucide-react';

// Debounce helper
const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debouncedValue;
};

const LocationModal = ({ closePopup, setLocation }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  const [suggestions, setSuggestions] = useState([]);
  const [selectedTempLocation, setSelectedTempLocation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Fetch locations from Nominatim
  useEffect(() => {
    if (debouncedSearchTerm && debouncedSearchTerm.length > 2) {
      setSearchLoading(true);
      setError(null);
      fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(debouncedSearchTerm)}&addressdetails=1&limit=5`)
        .then(res => res.json())
        .then(data => {
          const formattedSuggestions = data.map(item => {
             const address = item.address || {};
             const name = address.suburb || address.neighbourhood || address.city_district || address.town || address.city || address.village || item.name;
             const detail = [address.city, address.state, address.country].filter(Boolean).join(', ');
             
             return {
               id: item.place_id,
               name: name || item.display_name.split(',')[0],
               detail: detail || item.display_name,
               fullData: item,
               lat: item.lat,
               lon: item.lon
             };
          });
          setSuggestions(formattedSuggestions);
          setSearchLoading(false);
        })
        .catch(err => {
          console.error("Search error:", err);
          setError("Failed to fetch locations");
          setSearchLoading(false);
        });
    } else {
      setSuggestions([]);
      setSearchLoading(false);
    }
  }, [debouncedSearchTerm]);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(closePopup, 300);
  };

  const handleCurrentLocation = () => {
    setLoading(true);
    setError(null);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          
          // Reverse Geocoding
          fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&addressdetails=1`)
            .then(res => res.json())
            .then(data => {
              const address = data.address || {};
              const name = address.suburb || address.neighbourhood || address.city_district || address.town || address.city || "Current Location";
              const detail = [address.city, address.state, address.country].filter(Boolean).join(', ');
              
              const locationObj = {
                id: 'current-loc',
                name: name,
                detail: detail,
                lat: latitude,
                lon: longitude,
                fullData: data
              };
              
              setSelectedTempLocation(locationObj);
              setLoading(false);
            })
            .catch(err => {
              console.error("Reverse geocoding error:", err);
              setError("Failed to get address details");
              setLoading(false);
            });
        },
        (error) => {
          console.error("Geolocation error:", error);
          setError("Location access denied or unavailable");
          setLoading(false);
        }
      );
    } else {
      setLoading(false);
      setError("Geolocation is not supported by this browser");
    }
  };

  const handleConfirm = () => {
    if (selectedTempLocation) {
      setLocation(selectedTempLocation);
      handleClose();
    }
  };

  return (
    <div className={`fixed inset-0 z-[100] flex items-center justify-center p-4 transition-all duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-gray-950/80 backdrop-blur-md"
        onClick={handleClose}
      ></div>

      {/* Modal */}
      <div className={`
        relative w-full max-w-lg bg-[#0a0a0a] rounded-3xl border border-white/10 shadow-2xl overflow-hidden
        transform transition-all duration-500 flex flex-col max-h-[90vh]
        ${isVisible ? 'scale-100 translate-y-0' : 'scale-95 translate-y-8'}
      `}>
        {/* Header */}
        <div className="p-6 border-b border-white/5">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-2xl font-bold text-white">Select Your Location</h2>
            <button 
              onClick={handleClose}
              className="p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          <p className="text-gray-400 text-sm">Choose your delivery area to see available services</p>
        </div>

        {/* Search & Current Location */}
        <div className="p-6 space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search for area, locality..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
            />
            {searchLoading && (
              <Loader2 className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary animate-spin" />
            )}
          </div>

          <button 
            onClick={handleCurrentLocation}
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 text-secondary font-medium transition-all group"
          >
            {loading ? (
              <span className="flex items-center gap-2 animate-pulse">
                <Loader2 className="w-4 h-4 animate-spin" /> Locating...
              </span>
            ) : (
              <>
                <Navigation className="w-4 h-4 group-hover:rotate-45 transition-transform" />
                Use Current Location
              </>
            )}
          </button>
          
          {selectedTempLocation && selectedTempLocation.id === 'current-loc' && (
            <div className="flex items-center gap-3 p-3 rounded-xl border border-secondary/50 bg-secondary/10 animate-fade-in-up">
              <div className="p-2 rounded-full bg-secondary/20 text-secondary flex-shrink-0">
                 <MapPin className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-xs text-secondary font-bold uppercase tracking-wider mb-0.5">Detected Location</div>
                <div className="font-medium text-white truncate">{selectedTempLocation.name}</div>
                <div className="text-xs text-gray-400 truncate">{selectedTempLocation.detail}</div>
              </div>
            </div>
          )}

          {error && (
            <div className="text-red-400 text-sm text-center bg-red-500/10 py-2 rounded-lg border border-red-500/20">
              {error}
            </div>
          )}
        </div>

        {/* Suggestions List */}
        <div className="flex-1 overflow-y-auto px-6 pb-6 space-y-2">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
            {searchTerm ? 'Search Results' : 'Suggested Locations'}
          </h3>
          
          {!debouncedSearchTerm && suggestions.length === 0 && (
             <div className="text-center py-4 text-gray-600 text-sm">
               Start typing to search for locations
             </div>
          )}

          {suggestions.map((loc) => (
            <button
              key={loc.id}
              onClick={() => setSelectedTempLocation(loc)}
              className={`
                w-full flex items-center gap-3 p-3 rounded-xl border text-left transition-all
                ${selectedTempLocation?.id === loc.id 
                  ? 'bg-secondary/10 border-secondary/50' 
                  : 'bg-transparent border-transparent hover:bg-white/5'}
              `}
            >
              <div className={`
                p-2 rounded-full flex-shrink-0
                ${selectedTempLocation?.id === loc.id ? 'bg-secondary/20 text-secondary' : 'bg-white/5 text-gray-400'}
              `}>
                <MapPin className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className={`font-medium truncate ${selectedTempLocation?.id === loc.id ? 'text-secondary' : 'text-white'}`}>
                  {loc.name}
                </div>
                <div className="text-xs text-gray-400 truncate">{loc.detail}</div>
              </div>
            </button>
          ))}
          
          {debouncedSearchTerm && suggestions.length === 0 && !searchLoading && (
            <div className="text-center py-8 text-gray-500">
              No locations found
            </div>
          )}
        </div>

        {/* Footer with Confirm Button */}
        <div className="p-6 border-t border-white/5 bg-[#0a0a0a]">
          <button
            onClick={handleConfirm}
            disabled={!selectedTempLocation}
            className={`
              w-full py-3 rounded-xl font-bold text-center transition-all duration-300 flex items-center justify-center gap-2
              ${selectedTempLocation 
                ? 'bg-gradient-to-r from-secondary to-primary text-white shadow-lg shadow-secondary/25 hover:shadow-secondary/40 scale-100 cursor-pointer' 
                : 'bg-white/5 text-gray-500 cursor-not-allowed opacity-50'}
            `}
          >
            {selectedTempLocation ? `Confirm: ${selectedTempLocation.name}` : 'Confirm Location'}
          </button>
        </div>

      </div>
    </div>
  );
};

export default LocationModal;
