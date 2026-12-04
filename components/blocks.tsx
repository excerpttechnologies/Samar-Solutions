import Image from 'next/image'
import { Check, Compass, MapPin, PackageCheck, Settings, Wrench } from 'lucide-react'
import { projectJourney } from '@/lib/site'
import { cn } from '@/lib/utils'

export function ScopeGrid({ items }: { items: { title: string; body: string }[] }) {
  return (
    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, i) => (
        <li
          key={item.title}
          className="group relative overflow-hidden rounded-3xl border border-border/70 bg-card/70 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-[0_25px_60px_-40px_rgba(15,23,42,0.4)] md:p-8"
        >
          <div aria-hidden="true" className="absolute -right-8 -top-8 size-24 rounded-full bg-accent/10 blur-2xl transition-opacity group-hover:opacity-100" />
          <span className="inline-flex rounded-full bg-secondary px-3 py-1 font-mono text-[11px] font-semibold tracking-[0.14em] text-primary">
            {String(i + 1).padStart(2, '0')}
          </span>
          <h3 className="mt-5 text-lg font-bold leading-snug tracking-tight md:text-xl">{item.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-[15px]">{item.body}</p>
        </li>
      ))}
    </ol>
  )
}

export function AudienceList({ items, columns = 3 }: { items: string[]; columns?: 2 | 3 }) {
  return (
    <ul className={cn('grid gap-3 sm:grid-cols-2', columns === 3 && 'lg:grid-cols-3')}>
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-3 rounded-2xl border border-border/70 bg-card/70 px-4 py-4 text-sm font-medium leading-snug transition-colors hover:border-primary/20 hover:bg-secondary/30"
        >
          <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Check aria-hidden="true" className="size-3.5" />
          </span>
          {item}
        </li>
      ))}
    </ul>
  )
}

export function JourneySteps({ tone = 'default' }: { tone?: 'default' | 'ink' }) {
  const ink = tone === 'ink'
  const icons = [MapPin, Compass, PackageCheck, Wrench, Settings]
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className={cn(
          'absolute left-[10%] right-[10%] top-11 hidden h-px xl:block',
          ink ? 'bg-ink-foreground/20' : 'bg-primary/20',
        )}
      />
      <ol className="grid gap-5 md:grid-cols-2 xl:grid-cols-5 xl:gap-4">
        {projectJourney.map((s, index) => {
          const Icon = icons[index]

          return (
            <li
              key={s.step}
              className={cn(
                'relative rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg md:p-6',
                ink ? 'border-white/10 bg-white/5' : 'border-primary/10 bg-white',
              )}
            >
              {index < projectJourney.length - 1 && (
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute bottom-[-1.5rem] left-[2.75rem] top-[2.75rem] w-px md:hidden',
                    ink ? 'bg-white/15' : 'bg-primary/20',
                  )}
                />
              )}
              <div className="flex items-start gap-4 xl:flex-col xl:items-center xl:text-center">
                <span
                  className={cn(
                    'relative z-10 inline-flex size-12 shrink-0 items-center justify-center rounded-2xl shadow-sm',
                    ink ? 'bg-accent text-accent-foreground' : 'bg-primary text-primary-foreground',
                  )}
                >
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <div>
                  <p className={cn('font-mono text-xs font-bold tracking-[0.16em]', ink ? 'text-accent' : 'text-emerald')}>
                    {s.step}
                  </p>
                  <h3 className={cn('mt-1 text-lg font-bold tracking-tight', ink && 'text-ink-foreground')}>{s.title}</h3>
                  <p className={cn('mt-2 text-sm leading-relaxed', ink ? 'text-ink-foreground/72' : 'text-muted-foreground')}>
                    {s.body}
                  </p>
                </div>
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

export function Disclaimer({ children }: { children: React.ReactNode }) {
  return (
    <p className="rounded-2xl border border-accent/25 bg-accent/8 px-5 py-4 text-sm leading-relaxed text-foreground/80">
      {children}
    </p>
  )
}

export function CtaBand({
  title = "Let's Build a Smarter Energy Future Together.",
  body = 'Tell us about your site and requirements. Our team will help you plan the right solar or EV charging solution.',
  image,
}: {
  title?: string
  body?: string
  image?: { src: string; alt: string }
}) {
  return (
    <section aria-labelledby="cta-band-title" className="relative overflow-hidden bg-[#073b70] py-10 text-ink-foreground md:py-14">
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(120deg,#073b70_0%,#00529b_45%,#239b68_70%,#0b2a4a_100%)]" />
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(255,255,255,0.14),transparent_38%),radial-gradient(ellipse_at_bottom_right,rgba(243,154,50,0.22),transparent_35%)]" />
      <div aria-hidden="true" className="absolute inset-0 opacity-[0.1] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:56px_56px]" />
      <div className={cn('relative mx-auto max-w-7xl px-4 md:px-6', image && 'grid gap-8 md:grid-cols-12 md:items-center')}>
        <div className={cn('max-w-3xl', image && 'md:col-span-7')}>
          <p className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#f39a32]">
            <span aria-hidden="true" className="h-px w-10 bg-[#f39a32]/70" />
            Start Your Project
          </p>
          <h2 id="cta-band-title" className="mt-5 text-3xl font-extrabold leading-[1.05] tracking-tight text-white md:text-4xl lg:text-5xl">
            {title}
          </h2>
          <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-ink-foreground/75 md:text-lg">
            {body}
          </p>
        </div>
        {image && (
          <figure className="md:col-span-5">
            <div className="relative aspect-[3/2] overflow-hidden rounded-3xl border border-white/15 bg-white/5 shadow-xl">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </figure>
        )}
      </div>
    </section>
  )
}

