'use client';

export type ButtonProps = {
  children: React.ReactNode;
  variant?: 'primary' | 'outline' | 'ghost';
  className?: string;
  disabled?: boolean;
};

export function Button({ children, variant = 'primary', className = '', disabled }: ButtonProps) {
  const base = 'inline-flex items-center justify-center rounded-field px-6 py-3 text-sm font-semibold transition-colors duration-200 ease-calm disabled:pointer-events-none disabled:opacity-60';

  const variants: Record<string, string> = {
    primary: 'bg-primary text-white hover:bg-primary-dark',
    outline: 'border border-line bg-canvas text-ink hover:border-primary/50 hover:text-primary',
    ghost: 'bg-transparent text-ink hover:bg-surface',
  };

  return (
    <button className={`${base} ${variants[variant]} ${className}`} disabled={disabled}>
      {children}
    </button>
  );
}