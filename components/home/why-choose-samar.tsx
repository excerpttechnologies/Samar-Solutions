import {
  BadgeCheck,
  Headphones,
  Layers3,
  ShieldCheck,
  Sun,
  Wrench,
} from 'lucide-react'
import { CtaLink } from '@/components/cta-link'
import { Eyebrow, Section } from '@/components/section'
import { CONTACT } from '@/lib/contact'

const features = [
  {
    icon: BadgeCheck,
    title: 'Trusted TATA Solar Partner',
    points: [
      'Expertise in TATA Solar Rooftop solutions.',
      'Quality products from a trusted solar brand.',
      'Professional guidance throughout your solar journey.',
    ],
  },
  {
    icon: Wrench,
    title: 'Expert Installation',
    points: [
      'Experienced solar installation professionals.',
      'Proper system planning and installation.',
      'Focus on safety, performance, and quality.',
    ],
  },
  {
    icon: Layers3,
    title: 'End-to-End Solar Solutions',
    points: [
      'Complete rooftop solar solutions.',
      'Assistance with system selection and planning.',
      'Support throughout the installation process.',
    ],
  },
  {
    icon: ShieldCheck,
    title: 'Quality & Reliability',
    points: [
      'Focus on high-quality solar components.',
      'Reliable installation practices.',
      'Solutions designed for long-term performance.',
    ],
  },
  {
    icon: Headphones,
    title: 'Customer Support',
    points: [
      'Dedicated customer assistance.',
      'Guidance before and after installation.',
      'Support for customer queries and service requirements.',
    ],
  },
  {
    icon: Sun,
    title: 'Affordable Solar Solutions',
    points: [
      'Customized solar solutions for different requirements.',
      'Help understanding available options.',
      'Focus on long-term electricity savings.',
    ],
  },
]

export function WhyChooseSamar() {
  return (
    <Section
      id="why-choose-samar"
      labelledBy="why-choose-samar-title"
      className="bg-[linear-gradient(135deg,#f0f8f3_0%,#f8fafc_48%,#eaf5ee_100%)]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-28 size-96 rounded-full bg-[#239b68]/10 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-36 -left-24 size-96 rounded-full bg-[#00529b]/[0.07] blur-3xl" />

      <div className="relative">
        <div className="mx-auto max-w-3xl text-center motion-safe:animate-fade-up">
          <Eyebrow>Why homeowners choose us</Eyebrow>
          <h2
            id="why-choose-samar-title"
            className="mt-5 text-3xl font-extrabold leading-[1.08] tracking-tight text-[#073b70] md:text-4xl lg:text-5xl"
          >
            WHY CHOOSE <span className="text-[#239b68]">SAMAR?</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            Your Trusted Partner for Smarter, Reliable &amp; Affordable{' '}
            <span className="font-semibold text-[#239b68]">Solar Energy Solutions.</span>
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {features.map(({ icon: Icon, title, points }, index) => (
            <li
              key={title}
              className="group rounded-3xl border border-[#073b70]/[0.08] bg-white/90 p-6 shadow-[0_14px_45px_-35px_rgba(7,59,112,0.42)] transition-all duration-300 hover:-translate-y-1 hover:border-[#239b68]/30 hover:shadow-[0_24px_55px_-34px_rgba(7,59,112,0.35)] motion-safe:animate-fade-up md:p-7"
              style={{ animationDelay: `${index * 70}ms` }}
            >
              <div className="flex items-start justify-between gap-4">
                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#239b68]/10 text-[#239b68] transition-colors duration-300 group-hover:bg-[#239b68] group-hover:text-white">
                  <Icon aria-hidden="true" className="size-6" strokeWidth={1.8} />
                </span>
                <span className="font-mono text-xs font-semibold tracking-[0.16em] text-[#239b68]/70">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-bold leading-snug text-[#073b70] md:text-xl">
                {title}
              </h3>
              <ul className="mt-4 space-y-3">
                {points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-[#243447]/80">
                    <span aria-hidden="true" className="mt-[0.55rem] size-1.5 shrink-0 rounded-full bg-[#239b68]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <div className="mt-12 overflow-hidden rounded-[2rem] bg-[#073b70] px-6 py-9 text-white shadow-[0_25px_70px_-42px_rgba(7,59,112,0.75)] md:px-10 md:py-11">
          <div className="flex flex-col items-center justify-between gap-7 text-center lg:flex-row lg:text-left">
            <div className="max-w-2xl">
              <h3 className="text-2xl font-extrabold tracking-tight text-white md:text-3xl">
                Ready to Switch to Solar?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/75 md:text-base">
                Let SAMAR help you take the next step towards clean, reliable, and affordable solar energy.
              </p>
            </div>
            <div className="flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
              <CtaLink
                href={`tel:${CONTACT.primary.tel}`}
                variant="accent"
                arrow
                className="w-full whitespace-nowrap sm:w-auto"
              >
                Get a Free Consultation
              </CtaLink>
              <CtaLink
                href={`tel:${CONTACT.alternate.tel}`}
                variant="outline-light"
                className="w-full whitespace-nowrap sm:w-auto"
              >
                Contact Us
              </CtaLink>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
