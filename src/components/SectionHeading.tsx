import type { ReactNode } from 'react'
import Reveal from './Reveal'

interface Props { id?: string; title: string; children?: ReactNode; action?: ReactNode }

/** Shared section heading: big serif title, short gold rule, optional lead + right-aligned action. */
export default function SectionHeading({ id, title, children, action }: Props) {
  return (
    <div className="mb-12 flex flex-col gap-6 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-2xl">
        <Reveal as="h2" id={id} className="font-display text-[clamp(2.4rem,5vw,4rem)] font-normal leading-[1.02] tracking-tight text-ivory">
          {title}
        </Reveal>
        <Reveal as="span" variant="rule" delay={250} className="mt-5 block h-px w-16 bg-gradient-to-r from-gold to-transparent" />
        {children && (
          <Reveal as="p" delay={350} className="mt-6 max-w-xl font-display text-xl italic leading-snug text-ivory/70">{children}</Reveal>
        )}
      </div>
      {action && <Reveal variant="fade" delay={300}>{action}</Reveal>}
    </div>
  )
}