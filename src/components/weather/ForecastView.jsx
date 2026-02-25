import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Droplets, Wind, Sun } from 'lucide-react';
import GlassCard from '../common/GlassCard';
import { formatDayName, formatFullDay } from '../../utils/formatters';
import { UNIT_LABELS, FORECAST_DAYS_OPTIONS } from '../../utils/constants';

const ForecastView = ({ data, units }) => {
  const [selectedDay, setSelectedDay] = useState(null);
  const [forecastDays, setForecastDays] = useState(7);

  if (!data || !data.forecast) {
    return (
      <GlassCard className="text-center py-12">
        <p className="text-white/60">No forecast data available</p>
      </GlassCard>
    );
  }

  const { forecast, location } = data;
  const forecastEntries = Object.entries(forecast).sort(([a], [b]) => a.localeCompare(b));
  const unitLabels = UNIT_LABELS[units] || UNIT_LABELS.m;

  const handleDaySelect = (date) => {
    setSelectedDay(selectedDay === date ? null : date);
  };

  return (
    <div className="space-y-6">
      {/* Header with Day Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Weather Forecast</h2>
          <p className="text-white/60 text-sm mt-1">
            {location?.name}, {location?.country}
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <span className="text-sm text-white/50">Days:</span>
          <div className="glass-button p-1 flex items-center gap-1">
            {FORECAST_DAYS_OPTIONS.map((days) => (
              <button
                key={days}
                onClick={() => setForecastDays(days)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  forecastDays === days
                    ? 'bg-accent-cyan/20 text-accent-cyan'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                {days}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Forecast Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
        {forecastEntries.slice(0, forecastDays).map(([date, dayData]) => {
          const isSelected = selectedDay === date;
          
          return (
            <button
              key={date}
              onClick={() => handleDaySelect(date)}
              className={`text-left transition-all duration-200 ${
                isSelected ? 'scale-105' : 'hover:scale-[1.02]'
              }`}
            >
              <GlassCard 
                size="small" 
                className={`h-full ${isSelected ? 'border-accent-cyan/30 bg-accent-cyan/5' : ''}`}
              >
                <div className="text-center">
                  <p className="text-xs text-white/50 mb-1">{formatDayName(date)}</p>
                  <p className="text-sm font-medium text-white mb-3">
                    {new Date(date).getDate()}
                  </p>
                  
                  {/* Weather Icon */}
                  {dayData.weather_icons?.[0] ? (
                    <img 
                      src={dayData.weather_icons[0]} 
                      alt=""
                      className="w-10 h-10 mx-auto mb-2 object-contain"
                    />
                  ) : (
                    <Sun className="w-10 h-10 mx-auto mb-2 text-accent-amber" />
                  )}
                  
                  {/* Temperature */}
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-lg font-bold text-white">
                      {Math.round(dayData.maxtemp || dayData.temperature)}{unitLabels.temp}
                    </span>
                  </div>
                  <p className="text-xs text-white/40 mt-1">
                    {Math.round(dayData.mintemp || dayData.temperature - 5)}{unitLabels.temp}
                  </p>
                  
                  {/* Mini Stats */}
                  <div className="flex items-center justify-center gap-3 mt-3 pt-3 border-t border-white/[0.05]">
                    <div className="flex items-center gap-1 text-white/40">
                      <Droplets className="w-3 h-3" />
                      <span className="text-xs">{dayData.precip || 0}mm</span>
                    </div>
                    <div className="flex items-center gap-1 text-white/40">
                      <Wind className="w-3 h-3" />
                      <span className="text-xs">{dayData.wind_speed || 0}</span>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </button>
          );
        })}
      </div>

      {/* Selected Day Details */}
      {selectedDay && forecast[selectedDay] && (
        <GlassCard size="large" className="animate-fade-in">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-semibold text-white">
                {formatFullDay(selectedDay)}
              </h3>
              <p className="text-white/60 text-sm">
                {new Date(selectedDay).toLocaleDateString('en-US', { 
                  month: 'long', 
                  day: 'numeric', 
                  year: 'numeric' 
                })}
              </p>
            </div>
            <button
              onClick={() => setSelectedDay(null)}
              className="glass-button p-2"
            >
              <span className="sr-only">Close</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <DetailItem 
              label="Average Temperature" 
              value={`${Math.round(forecast[selectedDay].avgtemp || forecast[selectedDay].temperature)}${unitLabels.temp}`} 
            />
            <DetailItem 
              label="Max Temperature" 
              value={`${Math.round(forecast[selectedDay].maxtemp || forecast[selectedDay].temperature)}${unitLabels.temp}`} 
            />
            <DetailItem 
              label="Min Temperature" 
              value={`${Math.round(forecast[selectedDay].mintemp || forecast[selectedDay].temperature - 5)}${unitLabels.temp}`} 
            />
            <DetailItem 
              label="UV Index" 
              value={forecast[selectedDay].uv_index || 'N/A'} 
            />
            <DetailItem 
              label="Precipitation" 
              value={`${forecast[selectedDay].precip || 0} mm`} 
            />
            <DetailItem 
              label="Humidity" 
              value={`${forecast[selectedDay].humidity || 0}%`} 
            />
            <DetailItem 
              label="Wind Speed" 
              value={`${forecast[selectedDay].wind_speed || 0} ${unitLabels.speed}`} 
            />
            <DetailItem 
              label="Visibility" 
              value={`${forecast[selectedDay].visibility || 0} ${unitLabels.distance}`} 
            />
          </div>

          {forecast[selectedDay].weather_descriptions?.[0] && (
            <div className="mt-6 pt-6 border-t border-white/[0.08]">
              <p className="text-white/60 text-sm">
                <span className="text-white/80">Conditions:</span>{' '}
                {forecast[selectedDay].weather_descriptions[0]}
              </p>
            </div>
          )}
        </GlassCard>
      )}
    </div>
  );
};

const DetailItem = ({ label, value }) => (
  <div className="p-3 rounded-xl bg-white/[0.03]">
    <p className="text-xs text-white/50 mb-1">{label}</p>
    <p className="text-lg font-semibold text-white">{value}</p>
  </div>
);

export default ForecastView;
