import Image from 'next/image'
import { Check } from 'lucide-react'
import { BrandLogo } from '@/components/brand-logo'
import { CtaLink } from '@/components/cta-link'
import { CONTACT } from '@/lib/contact'

const benefits = [
  'Use TATA Power Solar Panels for quality and reliability.',
  'ALMM-approved, high-efficiency solar modules.',
  'Explore subsidies under the PM Surya Ghar: Muft Bijli Yojana.',
  'Financing options available, subject to eligibility and lender approval.',
  'Professional installation and technical support by SAMAR SOLUTIONS.',
  'Reliable solar rooftop solutions backed by TATA Power\'s authorised channel partner network.',
]

export function HomeHero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-[#edf4f8]"
    >
      <Image
        src="/images/hero-solar-rooftop.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[62%_center]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(255,255,255,0.96)_0%,rgba(255,255,255,0.91)_48%,rgba(255,255,255,0.42)_78%,rgba(255,255,255,0.12)_100%)]"
      />

      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex min-h-28 items-center pt-28 md:min-h-32 md:pt-32 lg:min-h-36 lg:pt-36">
          <div className="flex w-full flex-col items-center justify-center gap-4 sm:flex-row sm:justify-start md:gap-8">
            <BrandLogo tone="dark" size="lg" linked={false} className="shrink-0" />
            <span aria-hidden="true" className="hidden h-16 w-px shrink-0 bg-[#073b70]/25 sm:block" />
            <Image
              src="/brand/tata-solaroof-partner.png"
              alt="TATA Power SOLAROOF — India's No.1 Solar Rooftop Company — Authorised Channel Partner"
              width={481}
              height={159}
              sizes="(min-width: 1024px) 360px, (min-width: 640px) 280px, 42vw"
              className="h-auto w-[42vw] max-w-[360px] object-contain sm:w-[280px]"
              priority
            />
          </div>
        </div>

        <div className="max-w-3xl pb-16 pt-8 md:pb-20 md:pt-10 lg:pb-24">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#239b68] md:text-sm">
            Authorised Tata Power SOLAROOF Channel Partner
          </p>
          <h1
            id="hero-title"
            className="mt-4 max-w-3xl text-[clamp(2.15rem,5vw,4.25rem)] font-extrabold leading-[1.08] tracking-tight text-[#073b70]"
          >
            Switch to Solar Rooftop and Say Goodbye to High Electricity Bills!
          </h1>
          <p className="mt-5 max-w-2xl text-base font-semibold leading-relaxed text-[#243447]/85 md:text-lg">
            Solar Rooftop Solutions by SAMAR SOLUTIONS — Powered by TATA POWER SOLAROOF
          </p>

          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-3 text-sm font-medium leading-relaxed text-[#243447] md:text-[15px]">
                <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-[#239b68]/12 text-[#239b68]">
                  <Check aria-hidden="true" className="size-4" strokeWidth={3} />
                </span>
                <span>{benefit}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <CtaLink href={`tel:${CONTACT.primary.tel}`} variant="primary" arrow className="justify-center sm:justify-start">
              Get a Free Solar Consultation
            </CtaLink>
            <CtaLink href="/solar-solutions" variant="outline" className="justify-center sm:justify-start">
              Explore Solar Rooftop Solutions
            </CtaLink>
          </div>
        </div>
      </div>
    </section>
  )
}
