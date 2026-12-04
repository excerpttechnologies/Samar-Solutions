import type { Metadata } from 'next'
import Image from 'next/image'
import {
  ArrowRight,
  Award,
  Factory,
  Handshake,
  HeartHandshake,
  Leaf,
  ShieldCheck,
  Sun,
  TrendingUp,
} from 'lucide-react'
import { Eyebrow, Section, SectionHeading } from '@/components/section'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Discover the journey of Mr. Mrityunjaya Patil, founder of Samar Solutions India Private Limited, and the company’s growth in TATA Power Solar and sustainable energy solutions.',
}

const values = [
  { icon: HeartHandshake, title: 'Customer Trust', body: 'Building lasting relationships through transparency and commitment.' },
  { icon: Award, title: 'Quality Service', body: 'Maintaining a strong focus on quality and customer satisfaction.' },
  { icon: TrendingUp, title: 'Continuous Improvement', body: 'Embracing innovation and new opportunities.' },
  { icon: Leaf, title: 'Sustainable Future', body: 'Contributing towards a cleaner and greener tomorrow.' },
]

const companyStrengths = [
  {
    icon: Sun,
    title: 'End-to-end renewable energy and EV infrastructure delivery',
    body: 'Renewable energy and electric vehicle infrastructure projects, delivered end to end.',
  },
  {
    icon: Factory,
    title: 'Engineering-led planning, procurement, and execution capability',
    body: 'Engineering expertise across project planning, procurement, and execution.',
  },
  {
    icon: Handshake,
    title: 'Authorized channel partnership with TATA Power Renewable Energy',
    body: 'Authorized Channel Partner of TATA Power Renewable Energy Ltd.',
  },
  {
    icon: ShieldCheck,
    title: 'Focus on quality, safety, and long-term technical support',
    body: 'A commitment to quality, safety, and dependable technical support.',
  },
]

export default function AboutPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[linear-gradient(135deg,#f5f9ff_0%,#ffffff_58%,#edf7f1_100%)] pt-28 md:pt-32">
        <div aria-hidden="true" className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-[#00529b]/10 blur-3xl" />
        <div className="mx-auto grid max-w-7xl gap-12 px-4 pb-16 md:px-6 md:pb-20 lg:grid-cols-12 lg:items-center lg:pb-24">
          <div className="animate-fade-up lg:col-span-6">
            <Eyebrow>Founder &amp; Leader</Eyebrow>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.02] tracking-tight text-[#073b70] md:text-6xl">
              MR. MRITYUNJAYA PATIL
            </h1>
            <p className="mt-5 text-lg font-bold text-[#00529b] md:text-xl">
              Founder – Samar Solutions India Private Limited
            </p>
            <p className="mt-3 text-sm font-semibold uppercase tracking-[0.12em] text-[#239b68]">
              Banking Professional | Entrepreneur | Renewable Energy Visionary
            </p>
            <blockquote className="mt-7 max-w-xl border-l-4 border-[#f39a32] pl-5 text-xl leading-relaxed text-[#073b70]/80">
              “A journey built on experience, determination, entrepreneurship, and a vision for a greener tomorrow.”
            </blockquote>
            <div className="mt-9">
              <a
                href="#founder-journey"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-[#00529b] px-6 text-sm font-semibold text-white shadow-[0_12px_30px_-14px_rgba(0,82,155,.75)] transition hover:-translate-y-0.5"
              >
                Explore Our Journey
                <ArrowRight aria-hidden="true" className="size-4 transition group-hover:translate-x-1" />
              </a>
            </div>
          </div>
          <figure className="animate-fade-in lg:col-span-6">
            <div className="relative mx-auto aspect-[4/3] max-w-2xl overflow-hidden rounded-[2rem] border border-white/70 bg-white shadow-[0_35px_90px_-35px_rgba(7,59,112,.55)]">
              <Image
                src="/mrityunjaya-patil-founder.png"
                alt="Mr. Mrityunjaya Patil, Founder of Samar Solutions India Private Limited."
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-contain"
              />
            </div>
            <figcaption className="mt-3 text-center text-xs text-muted-foreground">
              Founder, Samar Solutions India Private Limited
            </figcaption>
          </figure>
        </div>
      </section>

      <Section id="founder-journey" labelledBy="founder-title" tone="soft" className="py-12 md:py-16">
        <div className="mx-auto max-w-4xl">
          <SectionHeading id="founder-title" title="About the Founder" />
          <div className="mt-8 space-y-6 text-base leading-8 text-[#073b70]/80 md:text-lg md:leading-9">
            <p>
              Mr. Mrityunjaya Patil is the Founder of Samar Solutions India Private Limited. Born in 1956 in Haunsbhavi, Karnataka, he has built a varied professional and entrepreneurial career spanning banking, agriculture, financial auditing, manufacturing, business development and renewable energy. His journey reflects a lasting commitment to learning, service and creating opportunities.
            </p>
            <p>
              Mr. Patil completed his SSLC education in Haunsbhavi and his Pre-University studies at P.C. Jabin College in Hubballi. He went on to study at the College of Agriculture in Dharwad, developing a strong grounding in agricultural science, and completed an M.Sc. in Agriculture, specializing in Soil Conservation, in 1980.
            </p>
            <p>
              He began his professional career at Syndicate Bank as a Rural Development Officer. Over the course of his banking career, he also served as a Branch Manager and as Principal of the Rural Development and Self Employment Training Institute in Bijapur. These roles gave him broad experience in banking operations, rural development, administration and institutional management, while strengthening his leadership and ability to support people and communities. He took voluntary retirement from the bank in 2007.
            </p>
            <p>
              Following his retirement, Mr. Patil undertook statutory and concurrent auditing assignments for several banks. This work deepened his understanding of financial management, banking systems, compliance and institutional operations. The perspective he gained through auditing and years of banking experience informed the careful, responsible approach he brought to his subsequent business ventures.
            </p>
            <p>
              With a longstanding ambition to enter manufacturing, Mr. Patil initiated construction of a CNC manufacturing workshop in Peenya Industrial Area, Bengaluru, in 2007, initially planning to install five CNC machines. The workshop was completed in June 2008, but the global economic recession that year significantly affected the project’s prospects, and its launch was temporarily postponed. He treated this setback as a challenge to navigate rather than a reason to abandon his entrepreneurial ambitions.
            </p>
            <p>
              Mr. Patil subsequently founded Samar Solutions India Private Limited, beginning as a raw material supplier to the Karnataka Milk Federation (KMF) and Karnataka Soaps and Detergents Limited (KSDL). Built on dependable service and business relationships, the company served these organizations until the COVID-19 pandemic, when he guided the business toward new opportunities.
            </p>
            <p>
              Samar Solutions entered renewable energy through a channel partnership with Tata Power Solar and developed its rooftop solar business from the ground up. Under Mr. Patil’s leadership, the business expanded, a dedicated team was developed, and operations grew to serve Davanagere and Ramanagara. The company marks its achievement of being the first Tata Power Solar channel partner to install a rooftop solar system in Bengaluru with pride. His commitment to quality installations, reliable after-sales service and customer satisfaction continues to guide this work.
            </p>
            <p>
              In 2026, Samar Solutions became a distributor for Tata Electric Vehicles, extending its work into electric mobility. Mr. Patil sees strong potential in rooftop solar energy, electric mobility and EV charging infrastructure, and believes their wider adoption will be central to a more sustainable future. He continues to encourage practical, reliable solutions that help customers take part in the transition to clean energy.
            </p>
            <p>
              Throughout his career, Mr. Patil has remained guided by customer trust, quality service, continuous improvement, strong business relationships and thoughtful strategic growth. He believes sustainable energy solutions are both an opportunity and a responsibility, and holds to the principle: “We are here to turn our customers&apos; dreams into reality through the generation and adoption of green energy.” With this philosophy, he continues to lead Samar Solutions toward meaningful growth, stronger customer partnerships and a future powered by dependable, sustainable energy.
            </p>
          </div>
        </div>
      </Section>

      <Section labelledBy="strengths-title" tone="soft">
        <SectionHeading
          id="strengths-title"
          eyebrow="Company Strengths"
          title="Engineering capability, trusted partnership, and end-to-end execution"
          intro="SAMAR combines technical planning, on-ground delivery, and lifecycle support to help customers adopt renewable energy and EV infrastructure with confidence."
        />
        <ul className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {companyStrengths.map(({ icon: Icon, title, body }) => (
            <li
              key={title}
              className="group rounded-[1.5rem] border border-[#00529b]/12 bg-white p-5 shadow-[0_16px_45px_-35px_rgba(7,59,112,.55)] transition-all duration-300 hover:-translate-y-1 hover:border-[#239b68]/35 hover:shadow-[0_24px_55px_-35px_rgba(7,59,112,.45)] md:p-6"
            >
              <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-[#239b68]/10 text-[#239b68] transition group-hover:bg-[#239b68] group-hover:text-white">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <h3 className="mt-4 text-base font-bold leading-snug text-[#073b70]">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
            </li>
          ))}
        </ul>
        <dl className="mt-6 grid gap-3 sm:grid-cols-3">
          {[
            { label: 'Established', value: '2013' },
            { label: 'Experience', value: '10+ Years' },
            { label: 'Delivery', value: 'End-to-End EPC' },
          ].map(({ label, value }) => (
            <div key={label} className="rounded-2xl bg-[#073b70] px-5 py-4 text-white">
              <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-white/65">{label}</dt>
              <dd className="mt-1 font-heading text-xl font-extrabold">{value}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section labelledBy="values-title" tone="default">
        <SectionHeading
          id="values-title"
          eyebrow="Our Values"
          title="Trust, quality, progress, and a sustainable future"
          intro="These commitments guide how we work with customers and pursue new opportunities."
        />
        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ icon: Icon, title, body }) => (
            <article key={title} className="group rounded-[1.75rem] border border-[#00529b]/12 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_25px_60px_-45px_rgba(7,59,112,.8)]">
              <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-[#239b68]/10 text-[#239b68] transition group-hover:bg-[#239b68] group-hover:text-white">
                <Icon aria-hidden="true" className="size-6" />
              </span>
              <h3 className="mt-5 text-xl font-bold text-[#073b70]">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{body}</p>
            </article>
          ))}
        </div>
      </Section>
    </>
  )
}
