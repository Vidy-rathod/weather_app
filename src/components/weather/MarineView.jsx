import React from 'react';
import { Waves, Wind, Thermometer, Droplets, Navigation, Anchor } from 'lucide-react';
import GlassCard from '../common/GlassCard';
import { UNIT_LABELS } from '../../utils/constants';

const MarineView = ({ data, units }) => {
  if (!data) {
    return (
      <GlassCard className="text-center py-12">
        <Waves className="w-16 h-16 text-white/20 mx-auto mb-4" />
        <p className="text-white/60 mb-2">No marine data available</p>
        <p className="text-white/40 text-sm">
          Marine weather data requires coordinates (lat,lon) as location query.
        </p>
      </GlassCard>
    );
  }

  const { current, location } = data;
  const unitLabels = UNIT_LABELS[units] || UNIT_LABELS.m;

  // Check if we have marine-specific data
  const hasMarineData = current && (
    current.wave_height !== undefined ||
    current.water_temperature !== undefined ||
    current.swell_height !== undefined
  );

  if (!hasMarineData) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <Waves className="w-6 h-6 text-accent-cyan" />
          <h2 className="text-2xl font-bold text-white">Marine Weather</h2>
        </div>
        
        <GlassCard className="text-center py-12">
          <Anchor className="w-16 h-16 text-white/20 mx-auto mb-4" />
          <p className="text-white/60 mb-2">Limited marine data for this location</p>
          <p className="text-white/40 text-sm max-w-md mx-auto">
            For detailed marine weather including wave height, water temperature, and swell data, 
            try searching with coordinates (e.g., &quot;40.7128,-74.0060&quot; for New York Harbor).
          </p>
        </GlassCard>

        {/* Show available weather data */}
        {current && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <MarineMetricCard
              icon={<Wind className="w-5 h-5 text-accent-cyan" />}
              label="Wind Speed"
              value={`${current.wind_speed} ${unitLabels.speed}`}
              subValue={current.wind_dir}
            />
            <MarineMetricCard
              icon={<Thermometer className="w-5 h-5 text-accent-amber" />}
              label="Temperature"
              value={`${Math.round(current.temperature)}${unitLabels.temp}`}
              subValue={current.weather_descriptions?.[0]}
            />
            <MarineMetricCard
              icon={<Droplets className="w-5 h-5 text-accent-cyan" />}
              label="Humidity"
              value={`${current.humidity}%`}
            />
            <MarineMetricCard
              icon={<Navigation className="w-5 h-5 text-white/60" />}
              label="Visibility"
              value={`${current.visibility} ${unitLabels.distance}`}
            />
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Waves className="w-6 h-6 text-accent-cyan" />
          <h2 className="text-2xl font-bold text-white">Marine Weather</h2>
        </div>
        <span className="text-sm text-white/50">
          {location?.name}
        </span>
      </div>

      {/* Main Marine Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Wave Height */}
        {current.wave_height !== undefined && (
          <GlassCard size="large" className="relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent-cyan/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
            <div className="relative">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-accent-cyan/20 border border-accent-cyan/30 flex items-center justify-center">
                  <Waves className="w-6 h-6 text-accent-cyan" />
                </div>
                <div>
                  <p className="text-sm text-white/60">Wave Height</p>
                  <p className="text-3xl font-bold text-white">
                    {current.wave_height} <span className="text-lg text-white/60">m</span>
                  </p>
                </div>
              </div>
              {current.wave_direction && (
                <p className="text-sm text-white/50">
                  Direction: <span className="text-accent-cyan">{current.wave_direction}</span>
                </p>
              )}
            </div>
          </GlassCard>
        )}

        {/* Water Temperature */}
        {current.water_temperature !== undefined && (
          <GlassCard size="large" className="relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent-amber/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
            <div className="relative">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-accent-amber/20 border border-accent-amber/30 flex items-center justify-center">
                  <Thermometer className="w-6 h-6 text-accent-amber" />
                </div>
                <div>
                  <p className="text-sm text-white/60">Water Temperature</p>
                  <p className="text-3xl font-bold text-white">
                    {Math.round(current.water_temperature)}<span className="text-lg text-white/60">{unitLabels.temp}</span>
                  </p>
                </div>
              </div>
              {current.water_temperature > 20 ? (
                <p className="text-sm text-accent-green">Comfortable for swimming</p>
              ) : current.water_temperature > 15 ? (
                <p className="text-sm text-accent-amber">Moderate - wetsuit recommended</p>
              ) : (
                <p className="text-sm text-accent-cyan">Cold - full wetsuit required</p>
              )}
            </div>
          </GlassCard>
        )}

        {/* Swell Data */}
        {current.swell_height !== undefined && (
          <GlassCard size="large" className="relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
            <div className="relative">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center">
                  <Anchor className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <p className="text-sm text-white/60">Swell Height</p>
                  <p className="text-3xl font-bold text-white">
                    {current.swell_height} <span className="text-lg text-white/60">m</span>
                  </p>
                </div>
              </div>
              {current.swell_direction && (
                <p className="text-sm text-white/50">
                  Direction: <span className="text-purple-400">{current.swell_direction}</span>
                </p>
              )}
              {current.swell_period && (
                <p className="text-sm text-white/50 mt-1">
                  Period: <span className="text-white">{current.swell_period}s</span>
                </p>
              )}
            </div>
          </GlassCard>
        )}
      </div>

      {/* Secondary Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <MarineMetricCard
          icon={<Wind className="w-5 h-5 text-accent-cyan" />}
          label="Wind Speed"
          value={`${current.wind_speed} ${unitLabels.speed}`}
          subValue={current.wind_dir}
        />
        <MarineMetricCard
          icon={<Droplets className="w-5 h-5 text-accent-cyan" />}
          label="Humidity"
          value={`${current.humidity}%`}
        />
        <MarineMetricCard
          icon={<Navigation className="w-5 h-5 text-white/60" />}
          label="Visibility"
          value={`${current.visibility} ${unitLabels.distance}`}
        />
        <MarineMetricCard
          icon={<span className="text-xl">🌡️</span>}
          label="Air Temperature"
          value={`${Math.round(current.temperature)}${unitLabels.temp}`}
        />
      </div>

      {/* Marine Advisory */}
      <GlassCard className="border-accent-amber/20 bg-accent-amber/5">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-accent-amber/20 flex items-center justify-center flex-shrink-0">
            <Anchor className="w-5 h-5 text-accent-amber" />
          </div>
          <div>
            <h4 className="font-semibold text-white mb-1">Marine Advisory</h4>
            <p className="text-sm text-white/60">
              Always check local marine forecasts before heading out. Conditions can change rapidly. 
              Current data shows {current.wave_height > 2 ? 'rough seas' : current.wave_height > 1 ? 'moderate seas' : 'calm seas'} 
              {' '}with wave heights around {current.wave_height || 'unknown'} meters.
            </p>
          </div>
        </div>
      </GlassCard>
    </div>
  );
};

const MarineMetricCard = ({ icon, label, value, subValue }) => (
  <GlassCard size="small">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-xl bg-white/[0.05] flex items-center justify-center">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-white/50">{label}</p>
        <p className="text-base font-semibold text-white truncate">{value}</p>
        {subValue && (
          <p className="text-xs text-accent-cyan truncate">{subValue}</p>
        )}
      </div>
    </div>
  </GlassCard>
);

export default MarineView;
