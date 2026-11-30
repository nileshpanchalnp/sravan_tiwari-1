import type { ReactNode } from 'react'

/** External link. Placeholder hrefs ('#') stay inert until the real URL is added in content.ts. */
export default function ProfileLink({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  const placeholder = href === '#'
  return (
    <a
      href={href}
      className={className}
      {...(placeholder ? { onClick: (e) => e.preventDefault(), 'aria-disabled': true } : { target: '_blank', rel: 'noopener noreferrer' })}
    >
      {children}
    </a>
  )
}
