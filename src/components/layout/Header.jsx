import React from 'react';
import { Cloud } from 'lucide-react';
import SearchBar from '../common/SearchBar';
import { UNITS } from '../../utils/constants';

const Header = ({ onLocationChange, units, onUnitChange }) => {
  return (
    <header className="sticky top-0 z-40 w-full">
      <div 
        className="border-b border-white/[0.08]"
        style={{
          background: 'rgba(15, 23, 42, 0.8)',
          backdropFilter: 'blur(20px)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-4">
            {/* Logo */}
            <div className="flex items-center gap-3 flex-shrink-0">
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-accent-cyan/20 border border-accent-cyan/30 flex items-center justify-center">
                  <Cloud className="w-5 h-5 text-accent-cyan" />
                </div>
                <div className="absolute inset-0 rounded-xl bg-accent-cyan/10 blur-lg" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-lg font-semibold text-white tracking-tight">WeatherStack</h1>
                <p className="text-xs text-white/50">Professional Weather SaaS</p>
              </div>
            </div>

            {/* Search */}
            <div className="flex-1 max-w-xl">
              <SearchBar 
                onSelect={onLocationChange}
                placeholder="Search city, region, or coordinates..."
              />
            </div>

            {/* Unit Toggle */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <div className="glass-button p-1.5 flex items-center gap-1">
                <button
                  onClick={() => onUnitChange(UNITS.METRIC)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    units === UNITS.METRIC
                      ? 'bg-accent-cyan/20 text-accent-cyan'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  °C
                </button>
                <button
                  onClick={() => onUnitChange(UNITS.FAHRENHEIT)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    units === UNITS.FAHRENHEIT
                      ? 'bg-accent-cyan/20 text-accent-cyan'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  °F
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
