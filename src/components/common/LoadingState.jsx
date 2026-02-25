import React from 'react';
import { Loader2 } from 'lucide-react';
import GlassCard from './GlassCard';

const LoadingState = ({ message = 'Loading weather data...', className = '' }) => {
  return (
    <div className={`flex items-center justify-center min-h-[400px] ${className}`}>
      <GlassCard className="flex flex-col items-center gap-4 text-center">
        <div className="relative">
          <Loader2 className="w-10 h-10 text-accent-cyan animate-spin" />
          <div className="absolute inset-0 blur-xl bg-accent-cyan/20 rounded-full" />
        </div>
        <p className="text-white/70 text-sm">{message}</p>
      </GlassCard>
    </div>
  );
};

export const SkeletonCard = ({ className = '' }) => {
  return (
    <GlassCard className={`animate-pulse ${className}`}>
      <div className="h-4 bg-white/5 rounded w-3/4 mb-4" />
      <div className="h-8 bg-white/5 rounded w-1/2 mb-2" />
      <div className="h-4 bg-white/5 rounded w-full" />
    </GlassCard>
  );
};

export const SkeletonGrid = ({ count = 4 }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
};

export default LoadingState;
