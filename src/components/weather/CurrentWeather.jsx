import React from 'react';
import { MapPin, Clock, Navigation } from 'lucide-react';
import GlassCard from '../common/GlassCard';
import { formatTemperature, getWeatherDescription } from '../../utils/formatters';
import { UNIT_LABELS } from '../../utils/constants';

const CurrentWeather = ({ data, units }) => {
  if (!data || !data.current || !data.location) {
    return null;
  }

  const { current, location } = data;
  const unitLabels = UNIT_LABELS[units] || UNIT_LABELS.m;

  return (
    <div className="space-y-6">
      {/* Main Weather Card */}
      <GlassCard size="large" className="relative overflow-hidden">
        {/* Background Glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent-cyan/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        
        <div className="relative">
          {/* Location Header */}
          <div className="flex items-start justify-between mb-8">
            <div>
              <div className="flex items-center gap-2 text-white/60 mb-1">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">{location.country}</span>
              </div>
              <h2 className="text-3xl font-bold text-white">{location.name}</h2>
              <div className="flex items-center gap-2 text-white/50 mt-1">
                <Clock className="w-3.5 h-3.5" />
                <span className="text-xs">{location.localtime}</span>
              </div>
            </div>
            <div className="text-right">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.05] border border-white/[0.08] text-xs text-white/70">
                <Navigation className="w-3 h-3" />
                {location.lat}, {location.lon}
              </span>
            </div>
          </div>

          {/* Main Temperature Display */}
          <div className="flex items-center gap-8">
            <div className="flex-1">
              <div className="flex items-baseline gap-2">
                <span className="text-7xl sm:text-8xl font-light text-white tracking-tighter">
                  {Math.round(current.temperature)}
                </span>
                <span className="text-3xl text-white/60">{unitLabels.temp}</span>
              </div>
              <p className="text-xl text-white/80 mt-2 capitalize">
                {getWeatherDescription(current.weather_descriptions?.[0] || 'Unknown')}
              </p>
            </div>
            
            {/* Weather Icon */}
            <div className="flex-shrink-0">
              {current.weather_icons?.[0] ? (
                <img 
                  src={current.weather_icons[0]} 
                  alt="Weather"
                  className="w-24 h-24 object-contain"
                />
              ) : (
                <div className="w-24 h-24 rounded-2xl bg-accent-cyan/10 border border-accent-cyan/20 flex items-center justify-center">
                  <span className="text-4xl">☀️</span>
                </div>
              )}
            </div>
          </div>

          {/* Feels Like */}
          <div className="mt-6 pt-6 border-t border-white/[0.08]">
            <div className="flex items-center gap-2 text-white/60">
              <span className="text-sm">Feels like</span>
              <span className="text-white font-medium">
                {Math.round(current.feelslike)}{unitLabels.temp}
              </span>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Weather Details Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <DetailCard
          label="Wind Speed"
          value={`${current.wind_speed} ${unitLabels.speed}`}
          direction={current.wind_dir}
        />
        <DetailCard
          label="Humidity"
          value={`${current.humidity}%`}
        />
        <DetailCard
          label="Pressure"
          value={`${current.pressure} mb`}
        />
        <DetailCard
          label="Visibility"
          value={`${current.visibility} ${unitLabels.distance}`}
        />
        <DetailCard
          label="UV Index"
          value={current.uv_index || 'N/A'}
        />
        <DetailCard
          label="Cloud Cover"
          value={`${current.cloudcover}%`}
        />
        <DetailCard
          label="Precipitation"
          value={`${current.precip} mm`}
        />
        <DetailCard
          label="Observation Time"
          value={current.observation_time}
        />
      </div>
    </div>
  );
};

const DetailCard = ({ label, value, direction }) => (
  <GlassCard size="small" className="text-center">
    <p className="text-xs text-white/50 mb-1">{label}</p>
    <p className="text-lg font-semibold text-white">{value}</p>
    {direction && (
      <p className="text-xs text-accent-cyan mt-0.5">{direction}</p>
    )}
  </GlassCard>
);

export default CurrentWeather;
