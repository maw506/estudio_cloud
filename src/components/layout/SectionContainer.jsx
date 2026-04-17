function SectionContainer({ as = 'section', children, className = '' }) {
  const Element = as
  return <Element className={`mx-auto w-full max-w-7xl px-6 ${className}`}>{children}</Element>
}

export default SectionContainer
