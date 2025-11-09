// src/components/ui/Button.tsx
import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'icon';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) => {
  const baseClasses = 'rounded-lg font-medium transition-all duration-200 flex items-center justify-center';
  
  const variantClasses = {
    primary: 'bg-primary text-dark-500 hover:bg-primary-light',
    secondary: 'bg-dark-200 text-white hover:bg-dark-100',
    ghost: 'bg-transparent text-gray-400 hover:text-white hover:bg-dark-200',
    icon: 'bg-transparent text-gray-400 hover:text-white p-2',
  };
  
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };
  
  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${size !== 'sm' && size !== 'md' && size !== 'lg' ? '' : sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
