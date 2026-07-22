// src/components/Common/Input.js
import React from 'react';

const Input = ({
  label,
  id,
  type = 'text',
  placeholder,
  value,
  onChange,
  className = '',
  error,
  icon: Icon, // Destructure icon as an Icon component
  ...props
}) => {
  const inputBaseStyles = `
    w-full pr-4 py-3 bg-white/5 border
    rounded-lg text-lighttext placeholder-slate-500
    focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50
    transition-all duration-300
  `;
  const errorStyles = error 
    ? 'border-red-500/50 focus:ring-red-500/20 focus:border-red-500/50' 
    : 'border-white/10 hover:border-white/20';
  const paddingStyle = Icon ? 'pl-10' : 'pl-4';

  return (
    <div>
      {label && (
        <label htmlFor={id} className="block text-lighttext text-sm font-medium mb-2">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <Icon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-white/60" />
        )}
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`${inputBaseStyles} ${errorStyles} ${paddingStyle} ${className}`}
          {...props}
        />
      </div>
      {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
    </div>
  );
};

export default Input;