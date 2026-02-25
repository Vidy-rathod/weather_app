import React from 'react';

const GlassCard = ({ 
  children, 
  className = '', 
  size = 'default',
  animate = true,
  ...props 
}) => {
  const sizeClasses = {
    small: 'p-4 rounded-xl',
    default: 'p-6 rounded-2xl',
    large: 'p-8 rounded-3xl',
  };

  const baseClasses = `
    bg-white/[0.03] 
    backdrop-blur-[20px] 
    border border-white/[0.08] 
    ${sizeClasses[size]}
    ${animate ? 'animate-fade-in' : ''}
    ${className}
  `;

  return (
    <div 
      className={baseClasses}
      style={{
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
      }}
      {...props}
    >
      {children}
    </div>
  );
};

export default GlassCard;
