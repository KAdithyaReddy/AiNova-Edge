import React, { ReactNode } from 'react';

interface InteractiveButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'outline' | 'light';
  size?: 'medium' | 'large';
  className?: string;
  onClick?: () => void;
}

const InteractiveButton: React.FC<InteractiveButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'medium',
  className = '',
  onClick 
}) => {
  const baseClasses = "relative font-medium rounded-lg transition-all duration-300 group overflow-hidden";
  
  const variantClasses = {
    primary: "text-white shadow-lg hover:shadow-xl",
    outline: "border-2 text-white hover:text-white",
    light: "bg-white text-slate-800 hover:bg-gray-50 shadow-lg hover:shadow-xl"
  };
  
  const sizeClasses = {
    medium: "px-6 py-3 text-base",
    large: "px-8 py-4 text-lg"
  };

  const getButtonStyle = () => {
    if (variant === 'primary') {
      return {
        background: 'linear-gradient(to right, #0B2F5B, #1F4E79)',
        ':hover': { background: 'linear-gradient(to right, #E53935, #F06A64)' }
      };
    }
    if (variant === 'outline') {
      return {
        borderColor: '#0B2F5B',
        color: '#0B2F5B',
        ':hover': { 
          backgroundColor: '#0B2F5B',
          borderColor: '#0B2F5B'
        }
      };
    }
    return {};
  };
  return (
    <button 
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className} hover:transform hover:-translate-y-1 hover:scale-105`}
      style={getButtonStyle()}
      onClick={onClick}
    >
      {/* Ripple effect background */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: 'linear-gradient(to right, rgba(229, 57, 53, 0.2), rgba(240, 106, 100, 0.2))' }}></div>
      
      {/* Animated border */}
      <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="absolute inset-0 rounded-lg opacity-20 blur-sm" style={{ background: 'linear-gradient(to right, #E53935, #F06A64)' }}></div>
      </div>
      
      {/* Content */}
      <span className="relative z-10 flex items-center justify-center">
        {children}
      </span>
      
      {/* Hover glow effect */}
      <div className="absolute -inset-1 rounded-lg opacity-0 group-hover:opacity-20 blur transition-opacity duration-300 -z-10" style={{ background: 'linear-gradient(to right, #E53935, #F06A64)' }}></div>
    </button>
  );
};

export default InteractiveButton;