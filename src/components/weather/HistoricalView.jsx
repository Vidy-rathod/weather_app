import React, { useState } from 'react';
import { Calendar, Search, History, TrendingUp, TrendingDown } from 'lucide-react';
import GlassCard from '../common/GlassCard';
import { formatDate } from '../../utils/formatters';
import { UNIT_LABELS } from '../../utils/constants';

const HistoricalView = ({ data, units, onDateChange, loading }) => {
  const [selectedDate, setSelectedDate] = useState('');

  const handleDateSubmit = (e) => {
    e.preventDefault();
    if (selectedDate) {
      onDateChange(selectedDate);
    }
  };

  // Get yesterday's date as default max date
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const maxDate = yesterday.toISOString().split('T')[0];

  // Get date from one year ago as min date
  const oneYearAgo = new Date();
  oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
  const minDate = oneYearAgo.toISOString().split('T')[0];

  if (!data || !data.historical) {
    return (
      <div className="space-y-6">
        {/* Date Selector */}
        <GlassCard>
          <div className="flex items-center gap-3 mb-4">
            <History className="w-5 h-5 text-accent-cyan" />
            <h2 className="text-xl font-semibold text-white">Historical Weather</h2>
          </div>
          
          <form onSubmit={handleDateSubmit} className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-sm text-white/60 mb-2">Select Date</label>
              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  min={minDate}
                  max={maxDate}
                  className="w-full pl-12 pr-4 py-3 glass-input"
                  required
                />
              </div>
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                disabled={!selectedDate || loading}
                className="glass-button-primary flex items-center gap-2 px-6 py-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Search className="w-4 h-4" />
                Search History
              </button>
            </div>
          </form>
          
          <p className="text-xs text-white/40 mt-4">
            Select a date to view historical weather data. Available for dates up to 1 year in the past.
          </p>
        </GlassCard>

        {!data && !loading && (
          <div className="text-center py-12">
            <History className="w-16 h-16 text-white/20 mx-auto mb-4" />
            <p className="text-white/60">Select a date to view historical weather data</p>
          </div>
        )}
      </div>
    );
  }

  const { historical, location } = data;
  const historicalDates = Object.keys(historical);
  const unitLabels = UNIT_LABELS[units] || UNIT_LABELS.m;

  return (
    <div className="space-y-6">
      {/* Date Selector */}
      <GlassCard>
        <div className="flex items-center gap-3 mb-4">
          <History className="w-5 h-5 text-accent-cyan" />
          <h2 className="text-xl font-semibold text-white">Historical Weather</h2>
        </div>
        
        <form onSubmit={handleDateSubmit} className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <label className="block text-sm text-white/60 mb-2">Select Date</label>
            <div className="relative">
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                min={minDate}
                max={maxDate}
                className="w-full pl-12 pr-4 py-3 glass-input"
                required
              />
            </div>
          </div>
          <div className="flex items-end">
            <button
              type="submit"
              disabled={!selectedDate || loading}
              className="glass-button-primary flex items-center gap-2 px-6 py-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Search className="w-4 h-4" />
              Search History
            </button>
          </div>
        </form>
      </GlassCard>

      {/* Historical Data Display */}
      {historicalDates.map((date) => {
        const dayData = historical[date];
        
        return (
          <div key={date} className="space-y-4">
            {/* Date Header */}
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold text-white">
                {formatDate(date, 'EEEE, MMMM dd, yyyy')}
              </h3>
              <span className="text-sm text-white/50">
                {location?.name}, {location?.country}
              </span>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <SummaryCard
                icon={<TrendingUp className="w-5 h-5 text-accent-green" />}
                label="Max Temperature"
                value={`${Math.round(dayData.maxtemp)}${unitLabels.temp}`}
              />
              <SummaryCard
                icon={<TrendingDown className="w-5 h-5 text-accent-cyan" />}
                label="Min Temperature"
                value={`${Math.round(dayData.mintemp)}${unitLabels.temp}`}
              />
              <SummaryCard
                icon={<span className="text-lg">💧</span>}
                label="Avg Humidity"
                value={`${dayData.avghumidity}%`}
              />
              <SummaryCard
                icon={<span className="text-lg">🌧️</span>}
                label="Total Precip"
                value={`${dayData.totalprecip || 0} mm`}
              />
            </div>

            {/* Hourly Data Table */}
            {dayData.hourly && dayData.hourly.length > 0 && (
              <GlassCard>
                <h4 className="text-lg font-semibold text-white mb-4">Hourly Breakdown</h4>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-white/[0.08]">
                        <th className="text-left py-3 px-4 text-xs font-medium text-white/50">Time</th>
                        <th className="text-left py-3 px-4 text-xs font-medium text-white/50">Temp</th>
                        <th className="text-left py-3 px-4 text-xs font-medium text-white/50">Weather</th>
                        <th className="text-left py-3 px-4 text-xs font-medium text-white/50">Humidity</th>
                        <th className="text-left py-3 px-4 text-xs font-medium text-white/50">Wind</th>
                        <th className="text-left py-3 px-4 text-xs font-medium text-white/50">Pressure</th>
                      </tr>
                    </thead>
                    <tbody>
                      {dayData.hourly.slice(0, 8).map((hour, index) => (
                        <tr 
                          key={index} 
                          className="border-b border-white/[0.05] last:border-0 hover:bg-white/[0.02] transition-colors"
                        >
                          <td className="py-3 px-4 text-sm text-white">{hour.time || `${index * 3}:00`}</td>
                          <td className="py-3 px-4 text-sm text-white font-medium">
                            {Math.round(hour.temperature)}{unitLabels.temp}
                          </td>
                          <td className="py-3 px-4 text-sm text-white/70">
                            {hour.weather_descriptions?.[0] || 'Clear'}
                          </td>
                          <td className="py-3 px-4 text-sm text-white/70">{hour.humidity}%</td>
                          <td className="py-3 px-4 text-sm text-white/70">
                            {hour.wind_speed} {unitLabels.speed}
                          </td>
                          <td className="py-3 px-4 text-sm text-white/70">{hour.pressure} mb</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </GlassCard>
            )}

            {/* Astro Data */}
            {dayData.astro && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <AstroCard label="Sunrise" value={dayData.astro.sunrise} icon="🌅" />
                <AstroCard label="Sunset" value={dayData.astro.sunset} icon="🌇" />
                <AstroCard label="Moonrise" value={dayData.astro.moonrise} icon="🌙" />
                <AstroCard label="Moonset" value={dayData.astro.moonset} icon="🌑" />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

const SummaryCard = ({ icon, label, value }) => (
  <GlassCard size="small">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-xl bg-white/[0.05] flex items-center justify-center">
        {icon}
      </div>
      <div>
        <p className="text-xs text-white/50">{label}</p>
        <p className="text-lg font-semibold text-white">{value}</p>
      </div>
    </div>
  </GlassCard>
);

const AstroCard = ({ label, value, icon }) => (
  <GlassCard size="small" className="text-center">
    <span className="text-2xl mb-2 block">{icon}</span>
    <p className="text-xs text-white/50 mb-1">{label}</p>
    <p className="text-sm font-medium text-white">{value || 'N/A'}</p>
  </GlassCard>
);

export default HistoricalView;
