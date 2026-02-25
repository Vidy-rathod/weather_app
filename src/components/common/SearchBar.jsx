import React, { useRef, useEffect } from 'react';
import { Search, X, MapPin, Loader2 } from 'lucide-react';
import useLocationSearch from '../../hooks/useLocationSearch';
import GlassCard from './GlassCard';

const SearchBar = ({ onSelect, placeholder = 'Search location...', className = '' }) => {
  const {
    query,
    suggestions,
    loading,
    isOpen,
    handleInputChange,
    handleSelect,
    handleClose,
    clearSearch,
  } = useLocationSearch(300);

  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        handleClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [handleClose]);

  const handleSuggestionSelect = (location) => {
    handleSelect(location);
    onSelect?.(location.name || location);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSelect?.(query.trim());
      handleClose();
    }
  };

  return (
    <div ref={containerRef} className={`relative w-full max-w-md ${className}`}>
      <form onSubmit={handleSubmit}>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
          <input
            type="text"
            value={query}
            onChange={(e) => handleInputChange(e.target.value)}
            placeholder={placeholder}
            className="w-full pl-12 pr-12 py-3.5 glass-input text-sm"
          />
          {loading && (
            <Loader2 className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-accent-cyan animate-spin" />
          )}
          {!loading && query && (
            <button
              type="button"
              onClick={clearSearch}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/70 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </form>

      {isOpen && suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 z-50">
          <GlassCard size="small" className="max-h-64 overflow-y-auto">
            <ul className="space-y-1">
              {suggestions.map((location, index) => (
                <li key={index}>
                  <button
                    onClick={() => handleSuggestionSelect(location)}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left text-sm text-white/80 hover:bg-white/[0.05] hover:text-white transition-colors"
                  >
                    <MapPin className="w-4 h-4 text-accent-cyan flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{location.name}</p>
                      {location.country && (
                        <p className="text-xs text-white/50 truncate">
                          {location.region ? `${location.region}, ` : ''}{location.country}
                        </p>
                      )}
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          </GlassCard>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
