import React from 'react';
import { motion } from 'framer-motion';

const Button = ({ 
  children, 
  onClick, 
  type = 'button', 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  disabled = false,
  isLoading = false,
  icon: Icon = null,
  iconPosition = 'right'
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-semibold transition-all rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-gradient-to-r from-[#1E40AF] to-[#0B3D91] text-white hover:opacity-95 shadow-md shadow-blue-900/20 active:scale-95 focus:ring-[#0B3D91]',
    success: 'bg-gradient-to-r from-[#16A34A] to-[#15803D] text-white hover:opacity-95 shadow-md shadow-emerald-900/20 active:scale-95 focus:ring-[#16A34A]',
    danger: 'bg-gradient-to-r from-[#DC2626] to-[#B91C1C] text-white hover:opacity-95 shadow-md shadow-red-900/20 active:scale-95 focus:ring-red-600',
    outline: 'border-2 border-[#0B3D91] text-[#0B3D91] hover:bg-[#0B3D91] hover:text-white',
    ghost: 'text-[#0B3D91] hover:bg-blue-50',
    dark: 'bg-gradient-to-r from-[#1E293B] to-[#0F172A] text-white hover:opacity-95 shadow-md shadow-slate-950/20 active:scale-95 focus:ring-slate-800'
  };

  const sizes = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base'
  };

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      type={type}
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {isLoading ? (
        <svg className="animate-spin h-4 w-4 mr-2 text-current" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      ) : Icon && iconPosition === 'left' ? (
        <Icon className="w-4 h-4 mr-2" />
      ) : null}
      
      {children}
      
      {!isLoading && Icon && iconPosition === 'right' ? (
        <Icon className="w-4 h-4 ml-2" />
      ) : null}
    </motion.button>
  );
};

export default Button;
