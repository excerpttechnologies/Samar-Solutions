import Image from 'next/image'
import { BadgeCheck } from 'lucide-react'
import { CtaLink } from '@/components/cta-link'

export function HomeTataBrand() {
  return (
    <section className="border-y border-[#00529b]/10 bg-white py-12 md:py-16" aria-labelledby="tata-brand-title">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 md:px-6 lg:grid-cols-[1fr_1.15fr]">
        <div className="flex min-h-64 items-center justify-center rounded-[2rem] border border-[#00529b]/10 bg-[linear-gradient(135deg,#f8fafc_0%,#eef4fb_100%)] px-8 py-10 shadow-[0_25px_70px_-50px_rgba(7,59,112,0.55)]">
          <Image
            src="/brand/tata-solaroof-partner.png"
            alt="TATA Power Solar Rooftop, India's No.1 Solar Rooftop Company — Authorised Channel Partner"
            width={481}
            height={159}
            sizes="(min-width: 1024px) 38vw, calc(100vw - 4rem)"
            className="h-auto w-full max-w-[620px] object-contain"
            priority
          />
        </div>
        <div>
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#239b68]">
            <BadgeCheck aria-hidden="true" className="size-5" />
            Trusted Tata Power solar rooftop partner
          </p>
          <h2 id="tata-brand-title" className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#073b70] md:text-4xl">
            India&apos;s No.1 Solar Rooftop Company
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#243447]/78">
            SAMAR SOLUTIONS INDIA PVT. LTD. is an Authorised Channel Partner of TATA Power Renewable Energy
            Ltd. for solar rooftop solutions.
          </p>
          <CtaLink href="/solar-solutions" variant="primary" arrow className="mt-7">
            Explore Solar Rooftop
          </CtaLink>
        </div>
      </div>
    </section>
  )
}
