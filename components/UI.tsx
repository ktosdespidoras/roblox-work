import React from 'react';

interface GlassCardProps {
  children?: React.ReactNode;
  className?: string;
  onClick?: () => void;
  accent?: boolean;
}

// Renamed internally concept to Panel, but keeping export name for compatibility
export const GlassCard: React.FC<GlassCardProps> = ({ children, className = "", onClick, accent = false }) => (
  <div onClick={onClick} className={`panel transition-all duration-200 ${accent ? 'corner-accents' : ''} ${className}`}>
    {children}
  </div>
);

interface ButtonProps {
  onClick?: () => void;
  children?: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  className?: string;
  disabled?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ onClick, children, variant = 'primary', className = "", disabled = false }) => {
  const baseStyle = "w-full py-3 px-6 font-bold tracking-wider uppercase text-sm transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 border";
  
  const variants = {
    primary: "bg-white text-black border-white hover:bg-zinc-200",
    secondary: "bg-black text-white border-zinc-700 hover:border-white hover:bg-zinc-900",
    danger: "bg-zinc-950 text-red-500 border-red-900/50 hover:border-red-500 hover:bg-red-950/20",
    ghost: "bg-transparent border-transparent hover:bg-zinc-900 text-zinc-400 hover:text-white"
  };

  return (
    <button onClick={onClick} disabled={disabled} className={`${baseStyle} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

interface InputProps {
  type?: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  icon?: React.ReactNode;
  maxLength?: number;
}

export const Input: React.FC<InputProps> = ({ type = "text", placeholder, value, onChange, className = "", icon, maxLength }) => (
  <div className={`relative group ${className}`}>
    {icon && <div className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-white transition-colors duration-200">{icon}</div>}
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      maxLength={maxLength}
      className={`w-full input-tech py-3 ${icon ? 'pl-11' : 'px-4'} pr-4 text-white placeholder-zinc-700 text-sm focus:outline-none`}
    />
  </div>
);

interface BadgeProps {
  children?: React.ReactNode;
  className?: string;
  variant?: 'default' | 'outline' | 'glow';
}

export const Badge: React.FC<BadgeProps> = ({ children, className="", variant = 'default' }) => {
  const v = {
    default: "bg-zinc-900 text-zinc-400 border border-zinc-800",
    outline: "border border-zinc-700 text-zinc-500",
    glow: "bg-white text-black border border-white"
  };
  
  return (
    <span className={`inline-flex items-center px-2 py-0.5 text-[10px] font-mono font-bold uppercase tracking-widest ${v[variant]} ${className}`}>
      {children}
    </span>
  );
};