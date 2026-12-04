import type { Metadata } from 'next'
import { Building2, Factory, GraduationCap, Home } from 'lucide-react'
import { CtaBand, JourneySteps } from '@/components/blocks'
import { CtaLink } from '@/components/cta-link'
import { PageHero } from '@/components/page-hero'
import { Section, SectionHeading } from '@/components/section'
import { CONTACT } from '@/lib/contact'

export const metadata: Metadata = {
  title: 'Solar Rooftop Solutions',
  description:
    'Comprehensive solar rooftop solutions in India — site survey, system design, quality components, installation, net-metering assistance, and O&M from SAMAR SOLUTIONS INDIA PVT. LTD.',
}

const applications = [
  { icon: Home, title: 'Residential', body: 'Rooftop solar systems for homes and housing communities, planned around available space and usage.' },
  { icon: Building2, title: 'Commercial', body: 'Solar installations for offices, commercial buildings, and multi-use properties.' },
  { icon: Factory, title: 'Industrial', body: 'On-site solar infrastructure for manufacturing, warehousing, and operational facilities.' },
  { icon: GraduationCap, title: 'Institutional', body: 'Solar projects for campuses, healthcare, and public or institutional buildings.' },
]

export default function SolarPage() {
  return (
    <>
      <PageHero
        eyebrow="Solar Solutions"
        title="Solar rooftop solutions engineered for performance, reliability, and long-term value"
        intro="SAMAR SOLUTIONS INDIA PVT. LTD. provides comprehensive solar rooftop solutions — from site survey and system design to supply, installation, net-metering assistance, and ongoing maintenance."
        image="/images/solar/solar-rooftop-clear-sky.webp"
        imageAlt="Large rooftop solar panel installation under a clear outdoor sky"
        imageLayout="enlarged"
        imageNote={null}
      />

      <Section labelledBy="solar-intro-title" className="bg-[linear-gradient(135deg,#f5f7fa_0%,#ffffff_50%,#f5f7fa_100%)]">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHeading
              id="solar-intro-title"
              eyebrow="Solar Applications"
              title="Designed for residential, commercial, industrial, and institutional sites"
              intro="Every rooftop is different. We assess site conditions, energy needs, and technical requirements before recommending a practical solar solution."
            />
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {applications.map((item) => (
              <li key={item.title} className="rounded-[1.75rem] border border-border/70 bg-card/70 p-6 transition-all hover:-translate-y-0.5 hover:border-primary/20">
                <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <item.icon aria-hidden="true" className="size-5" />
                </span>
                <h3 className="mt-5 text-xl font-bold tracking-tight">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="soft" labelledBy="how-work-title" className="bg-[linear-gradient(135deg,#f5f7fa_0%,#ffffff_48%,#eef7f2_100%)]">
        <SectionHeading
          id="how-work-title"
          eyebrow="How We Work"
          title="From site assessment to long-term maintenance"
          intro="A structured project journey helps keep engineering, execution, and support aligned at every stage."
          align="center"
        />
        <div className="mt-10 rounded-[2rem] border border-[#00529b]/10 bg-[#f5f8fc]/75 p-4 shadow-[0_25px_70px_-55px_rgba(7,59,112,.45)] md:p-7">
          <JourneySteps />
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <CtaLink href={`tel:${CONTACT.primary.tel}`} arrow>
            Call for a Site Survey
          </CtaLink>
          <CtaLink href="/ev-charging-solutions" variant="outline">
            Pair Solar with EV Charging
          </CtaLink>
        </div>
      </Section>

      <CtaBand title="Planning a solar rooftop project?" body="Share your site details and requirements to start a practical, engineering-led solar consultation." />
    </>
  )
}
