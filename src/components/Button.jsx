import { Loader2 } from 'lucide-react'

const variants = {
  primary: 'bg-gradient-to-br from-[#E11D48] to-[#BE123C] text-white shadow-[0_8px_32px_rgba(225,29,72,0.35)] hover:shadow-[0_12px_40px_rgba(225,29,72,0.5)] hover:-translate-y-0.5',
  secondary: 'bg-white/5 text-white border border-white/10 hover:bg-white/10 hover:border-white/20 hover:-translate-y-0.5',
  ghost: 'text-gray-400 hover:text-white hover:bg-white/5',
  danger: 'bg-gradient-to-br from-red-600 to-red-800 text-white hover:-translate-y-0.5',
  white: 'bg-white text-[#E11D48] font-bold hover:bg-red-50 hover:-translate-y-0.5',
  outline: 'bg-transparent text-white border border-white/30 hover:border-white hover:bg-white/10',
}

const sizes = {
  sm: 'px-3 py-1.5 text-sm rounded-xl',
  md: 'px-5 py-2.5 text-sm rounded-2xl',
  lg: 'px-7 py-3.5 text-base rounded-2xl',
  xl: 'px-8 py-4 text-lg rounded-2xl',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  className = '',
  onClick,
  type = 'button',
  fullWidth = false,
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        inline-flex items-center justify-center gap-2 font-semibold font-outfit
        transition-all duration-300 active:scale-95
        disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
        ${variants[variant]}
        ${sizes[size]}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
    >
      {loading ? <Loader2 size={18} className="animate-spin" /> : null}
      {children}
    </button>
  )
}
