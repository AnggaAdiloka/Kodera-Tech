import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  children, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center px-6 py-3 font-display font-medium transition-all duration-300 transform active:scale-95 focus:outline-none focus:ring-2 focus:ring-brand-green/50 disabled:opacity-50 disabled:cursor-not-allowed skew-x-0 hover:-skew-x-2";
  
  const variants = {
    primary: "bg-brand-green text-brand-black hover:bg-white hover:text-black shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)] hover:shadow-[4px_4px_0px_0px_rgba(204,255,0,1)]",
    outline: "border-2 border-brand-gray text-white hover:border-brand-green hover:text-brand-green bg-transparent",
    ghost: "text-brand-gray hover:text-brand-green hover:bg-brand-gray/10"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`} 
      {...props}
    >
      <span className="skew-x-0">{children}</span>
    </button>
  );
};