const BASE_BUTTON_CLASS =
  'inline-flex items-center justify-center rounded-2xl px-10 py-4 text-sm font-black uppercase tracking-wider transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 disabled:cursor-not-allowed disabled:opacity-50'

const VARIANT_CLASS = {
  primary: 'bg-white text-slate-950 shadow-xl shadow-white/10 hover:scale-105',
  ghost: 'border border-slate-700 bg-slate-900/40 text-slate-300 backdrop-blur-md hover:bg-slate-800',
  cyanOutline: 'rounded-full border border-cyan-500/50 px-5 py-2 text-xs text-cyan-400 hover:bg-cyan-500 hover:text-slate-950',
}

function Button({ children, className = '', type = 'button', variant = 'primary', ...props }) {
  return (
    <button type={type} className={`${BASE_BUTTON_CLASS} ${VARIANT_CLASS[variant] ?? ''} ${className}`} {...props}>
      {children}
    </button>
  )
}

export default Button
