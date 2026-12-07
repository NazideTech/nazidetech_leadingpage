import useParallax from '../hooks/useParallax'

export default function Parallax({ speed = 0.1, className = '', children, ...props }) {
  const ref = useParallax(speed)
  return (
    <div ref={ref} className={`will-change-transform ${className}`} {...props}>
      {children}
    </div>
  )
}
