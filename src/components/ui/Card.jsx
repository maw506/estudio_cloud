const BASE_CARD_CLASS = 'rounded-2xl border border-slate-800 bg-slate-900/80 backdrop-blur-md'

function Card({ as = 'div', children, className = '', ...props }) {
  const Element = as
  return (
    <Element className={`${BASE_CARD_CLASS} ${className}`} {...props}>
      {children}
    </Element>
  )
}

export default Card
