import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from 'react'

export type RevealVariant = 'up' | 'left' | 'right' | 'scale' | 'fade' | 'rule'

interface Props {
  as?: ElementType
  id?: string
  variant?: RevealVariant
  /** ms before the transition starts — use index * 80 to stagger a list */
  delay?: number
  className?: string
  style?: CSSProperties
  children?: ReactNode
}

/**
 * Scroll-reveal wrapper: fades/slides its content in once, the first time it enters the viewport.
 * All motion lives in index.css ([data-reveal]); users with reduced motion see content immediately.
 */
export default function Reveal({ as: Tag = 'div', id, variant = 'up', delay = 0, className, style, children }: Props) {
  const ref = useRef<HTMLElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      id={id}
      data-reveal={variant}
      data-shown={shown}
      className={className}
      style={{ transitionDelay: `${delay}ms`, ...style }}
    >
      {children}
    </Tag>
  )
}