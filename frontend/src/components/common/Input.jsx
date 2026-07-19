import React from 'react';

const Input = ({ 
  label, 
  name, 
  type = 'text', 
  value, 
  onChange, 
  placeholder, 
  error, 
  required = false,
  className = '',
  icon: Icon = null,
  disabled = false
}) => {
  return (
    <div className={`flex flex-col space-y-2 w-full ${className}`}>
      {label && (
        <label htmlFor={name} className="text-xs font-bold text-slate-700 uppercase tracking-widest ml-1">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <div className="relative group">
        {Icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#0B3D91] transition-colors">
            <Icon size={18} />
          </div>
        )}
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          className={`w-full px-4 py-3 bg-[#F8FAFC] border-2 border-slate-100 rounded-xl text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#0B3D91] focus:ring-4 focus:ring-blue-50 outline-none transition-all duration-200 ${Icon ? 'pl-12' : ''} ${error ? 'border-red-200 focus:border-red-500 focus:ring-red-50' : ''} ${disabled ? 'opacity-50 cursor-not-allowed grayscale' : ''}`}
        />
      </div>
      {error && (
        <span className="text-[10px] font-bold text-red-500 uppercase tracking-widest ml-1">
          {error}
        </span>
      )}
    </div>
  );
};

export default Input;
