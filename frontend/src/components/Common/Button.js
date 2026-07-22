// src/components/Common/Button.js
import React from 'react';
import { motion } from 'framer-motion';

const Button = ({
  children,
  onClick,
  type = 'button',
  className = '',
  disabled = false,
  variant = 'primary', // 'primary', 'secondary', 'outline'
  icon: Icon, // Optional icon component
  ...props
}) => {
  const baseStyles = `
    flex items-center justify-center gap-2
    px-6 py-3 rounded-lg font-semibold
    transition-all duration-300 ease-in-out
    focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-darkbg
  `;

  const variants = {
    primary: `bg-gradient-to-r from-primary to-secondary text-white
              hover:shadow-glow-primary focus:ring-primary/50 border border-transparent`,
    secondary: `bg-white/5 border border-white/10 text-lighttext hover:bg-white/10 hover:border-white/20 focus:ring-white/10`,
    outline: `border border-primary/50 text-lighttext hover:border-primary hover:bg-primary/10 focus:ring-primary/30`,
  };

  const disabledStyles = `opacity-40 cursor-not-allowed`;

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${disabled ? disabledStyles : ''} ${className}`}
      disabled={disabled}
      whileHover={disabled ? {} : { y: -1, scale: 1.01 }}
      whileTap={disabled ? {} : { scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 15 }}
      {...props}
    >
      {Icon && <Icon className="h-5 w-5" />}
      {children}
    </motion.button>
  );
};

export default Button;