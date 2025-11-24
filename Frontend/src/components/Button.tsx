import type { ButtonHTMLAttributes } from 'react'
import clsx from 'clsx'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'

type ButtonProps = {
  variant?: ButtonVariant
} & ButtonHTMLAttributes<HTMLButtonElement>

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-brand-primary text-black hover:bg-emerald-700 shadow-smooth hover:shadow-none',
  secondary: 'bg-white text-brand-primary border border-brand-primary hover:bg-brand-light',
  ghost: 'bg-transparent text-brand-primary hover:bg-white/60',
}

const Button = ({ className, variant = 'primary', children, ...rest }: ButtonProps) => {
  return (
    <button
      className={clsx(
        'inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-secondary focus-visible:ring-offset-2',
        variantStyles[variant],
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  )
}

export default Button

