import React from 'react';

const baseStyles =
  'inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black';

const variants = {
  brand: 'bg-brand text-black hover:bg-brand-dark hover:shadow-brand-lg',
  outline: 'border border-white/20 bg-white/5 text-white hover:bg-white/10 hover:border-white/35',
  ghost: 'text-white/70 hover:text-white hover:bg-white/10',
  link: 'text-brand underline-offset-4 hover:underline'
};

const sizes = {
  sm: 'h-9 rounded-lg px-3.5 text-sm',
  default: 'h-11 rounded-xl px-5 text-[15px]',
  lg: 'h-12 rounded-xl px-7 text-base',
  xl: 'h-14 rounded-2xl px-9 text-lg',
  icon: 'h-10 w-10 rounded-xl'
};

const Button = React.forwardRef(
  ({ className = '', variant = 'brand', size = 'default', children, ...props }, ref) => (
    <button
      ref={ref}
      className={`${baseStyles} ${variants[variant] || variants.brand} ${sizes[size] || sizes.default} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
);

Button.displayName = 'Button';

export { Button };
