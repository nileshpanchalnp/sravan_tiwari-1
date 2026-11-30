import { useEffect } from 'react'
import Lenis from 'lenis'

/** Inertia smooth scrolling for the whole page. Anchor links (#about, #films…) glide too. Skipped for reduced motion. */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      autoRaf: true,
      anchors: true, // honours scroll-padding-top (index.css), so sections clear the fixed header
    })
    return () => lenis.destroy()
  }, [])
  return null
}