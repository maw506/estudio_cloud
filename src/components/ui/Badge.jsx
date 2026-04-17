const STATUS_STYLES = {
  completed: 'border-emerald-500/50 bg-emerald-500/10 text-emerald-400',
  studying: 'border-amber-500/50 bg-amber-500/10 text-amber-400',
  pending: 'border-slate-600 bg-slate-800/50 text-slate-500',
}

function Badge({ children, status = 'pending', className = '' }) {
  return (
    <span
      className={`rounded-full border px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest ${STATUS_STYLES[status] ?? STATUS_STYLES.pending} ${className}`}
    >
      {children}
    </span>
  )
}

export default Badge
