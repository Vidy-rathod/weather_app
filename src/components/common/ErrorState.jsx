import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';
import GlassCard from './GlassCard';

const ErrorState = ({ message = 'Failed to load weather data', onRetry, className = '' }) => {
  return (
    <div className={`flex items-center justify-center min-h-[400px] ${className}`}>
      <GlassCard className="flex flex-col items-center gap-4 text-center max-w-md">
        <div className="relative">
          <AlertCircle className="w-12 h-12 text-accent-red" />
          <div className="absolute inset-0 blur-xl bg-accent-red/20 rounded-full" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white mb-1">Oops!</h3>
          <p className="text-white/60 text-sm">{message}</p>
        </div>
        {onRetry && (
          <button
            onClick={onRetry}
            className="glass-button-primary flex items-center gap-2 px-6 py-2.5 mt-2"
          >
            <RefreshCw className="w-4 h-4" />
            Try Again
          </button>
        )}
      </GlassCard>
    </div>
  );
};

export default ErrorState;
