import type { Metadata } from 'next'
import Image from 'next/image'
import {
  ArrowRight,
  Award,
  Banknote,
  Building2,
  CarFront,
  Factory,
  GraduationCap,
  Handshake,
  HeartHandshake,
  Landmark,
  Leaf,
  MapPin,
  Quote,
  ShieldCheck,
  Sun,
  TrendingUp,
  Users,
} from 'lucide-react'
import { Eyebrow, Section, SectionHeading } from '@/components/section'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Discover the journey of Mr. Mrityunjaya Patil, founder of Samar Solutions India Private Limited, and the company’s growth in TATA Power Solar and sustainable energy solutions.',
}

const education = [
  { title: 'SSLC', detail: 'Haunsbhavi' },
  { title: 'Pre-University', detail: 'P.C. Jabin College, Hubballi' },
  { title: 'College of Agriculture', detail: 'Dharwad' },
  { title: 'M.Sc. Agriculture', detail: 'Soil Conservation, 1980' },
]

const bankingRoles = [
  'Rural Development Officer',
  'Branch Manager',
  'Principal, Rural Development and Self Employment Training Institute, Bijapur',
]

const cncMilestones = [
  { year: '2007', title: 'A new entrepreneurial ambition', detail: 'Initiated the manufacturing venture and began construction of a workshop at Peenya Industrial Area, Bengaluru, with plans to install five CNC machines.' },
  { year: 'June 2008', title: 'Workshop construction completed', detail: 'The workshop construction was completed and the project reached its next stage.' },
  { year: '2008', title: 'Project temporarily put on hold', detail: 'The global economic recession affected business prospects, compelling the project to be paused.' },
]

const timeline = [
  { year: '1956', title: 'Born in Haunsbhavi, Karnataka' },
  { year: '1980', title: 'Completed M.Sc. Agriculture – Soil Conservation' },
  { year: 'Before 2007', title: 'Professional career at Syndicate Bank' },
  { year: '2007', title: 'Voluntary retirement and entrepreneurial manufacturing initiative' },
  { year: 'June 2008', title: 'CNC workshop construction completed' },
  { year: 'After retirement', title: 'Statutory and concurrent banking audit assignments' },
  { year: 'Company establishment', title: 'Founded Samar Solutions India Private Limited' },
  { year: 'Solar expansion', title: 'Established TATA POWER SOLAR channel partnership' },
  { year: 'Business expansion', title: 'Operations expanded to Davanagere and Ramanagara' },
  { year: '2026', title: 'Became a distributor for Tata Electric Vehicles' },
]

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

      <Section labelledBy="founder-title" tone="soft" className="py-10 md:py-14">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <SectionHeading
              id="founder-title"
              eyebrow="About the Founder"
              title="Experience shaped by enterprise"
              intro="Mr. Mrityunjaya Patil is an experienced professional and entrepreneur whose career spans agriculture, banking, financial auditing, manufacturing, business development and renewable energy."
            />
            <div className="mt-7 space-y-5 text-base leading-relaxed text-[#073b70]/78 md:text-lg">
              <p>Born in 1956 in Haunsbhavi, Karnataka, his professional journey reflects determination, adaptability and an enduring passion for entrepreneurship.</p>
              <p>From beginning his career in rural banking to establishing and expanding a business in the renewable energy sector, he has consistently embraced new opportunities and challenges.</p>
            </div>
          </div>
          <aside className="lg:col-span-5">
            <div className="rounded-[2rem] border border-[#00529b]/12 bg-[linear-gradient(145deg,#073b70,#00529b)] p-7 text-white shadow-[0_25px_70px_-45px_rgba(7,59,112,.8)] md:p-9">
              <Users aria-hidden="true" className="size-9 text-[#f39a32]" />
              <p className="mt-6 text-sm font-semibold uppercase tracking-[0.18em] text-white/60">Founder Profile</p>
              <p className="mt-3 font-heading text-2xl font-bold">Experience. Entrepreneurship. Leadership. Renewable Energy.</p>
            </div>
          </aside>
        </div>
      </Section>

      <Section labelledBy="education-title" tone="default" className="py-10 md:py-14">
        <SectionHeading
          id="education-title"
          eyebrow="Educational Background"
          title="The foundation of knowledge and leadership"
          intro="An academic journey rooted in agriculture, practical learning, and soil conservation."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {education.map((item, index) => (
            <article key={item.title} className="group relative overflow-hidden rounded-[1.75rem] border border-[#00529b]/12 bg-[#f8fafc] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#239b68]/30 hover:shadow-lg">
              <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-[#00529b]/10 text-[#00529b] transition group-hover:bg-[#239b68] group-hover:text-white">
                {index === 3 ? <GraduationCap aria-hidden="true" className="size-6" /> : <Award aria-hidden="true" className="size-6" />}
              </span>
              <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-[#239b68]">{String(index + 1).padStart(2, '0')}</p>
              <h3 className="mt-2 text-lg font-bold text-[#073b70]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
            </article>
          ))}
        </div>
        <p className="mt-8 max-w-4xl text-base leading-relaxed text-[#073b70]/78 md:text-lg">
          Mr. Patil completed his SSLC education in Haunsbhavi and pursued his Pre-University education at P.C. Jabin College, Hubballi. Driven by an interest in agricultural development and future opportunities in the sector, he joined the College of Agriculture, Dharwad. He subsequently completed his M.Sc. in Agriculture, specializing in Soil Conservation, in 1980.
        </p>
      </Section>

      <Section labelledBy="banking-title" tone="muted" className="py-10 md:py-14">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading id="banking-title" eyebrow="Syndicate Bank" title="A foundation in banking &amp; leadership" />
            <p className="mt-7 text-base leading-relaxed text-[#073b70]/78 md:text-lg">
              Mr. Patil began his professional career with Syndicate Bank as a Rural Development Officer (RDO). During his tenure, he served in several important positions, gaining extensive experience in banking operations, rural development, administration and institutional management.
            </p>
            <div className="mt-8 space-y-3">
              {bankingRoles.map((role) => (
                <div key={role} className="flex items-start gap-3 rounded-2xl border border-[#00529b]/10 bg-white p-4">
                  <Landmark aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-[#00529b]" />
                  <p className="font-semibold text-[#073b70]">{role}</p>
                </div>
              ))}
            </div>
          </div>
          <aside className="lg:col-span-5">
            <div className="rounded-[2rem] bg-[#073b70] p-8 text-white md:p-10">
              <Banknote aria-hidden="true" className="size-9 text-[#f39a32]" />
              <p className="mt-7 text-sm font-semibold uppercase tracking-[0.18em] text-white/60">Voluntary Retirement</p>
              <p className="mt-2 font-heading text-7xl font-extrabold text-white">2007</p>
              <p className="mt-5 leading-relaxed text-white/72">
                His experience in banking provided valuable knowledge of financial management, rural development, leadership and organizational development.
              </p>
            </div>
          </aside>
        </div>
      </Section>

      <section id="founder-journey" className="py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionHeading eyebrow="Entrepreneurial Journey" title="From banking to CNC entrepreneurship" />
          <p className="mt-7 max-w-4xl text-base leading-relaxed text-[#073b70]/78 md:text-lg">
            With a strong ambition to become an entrepreneur, Mr. Patil decided to venture into manufacturing following his retirement.
          </p>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {cncMilestones.map((item, index) => (
              <article key={item.year} className="relative rounded-[1.75rem] border border-[#00529b]/12 bg-white p-7 shadow-[0_20px_60px_-50px_rgba(7,59,112,.7)]">
                <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-[#00529b]/10 text-[#00529b]">
                  {index === 0 ? <Factory aria-hidden="true" className="size-6" /> : index === 1 ? <Building2 aria-hidden="true" className="size-6" /> : <ShieldCheck aria-hidden="true" className="size-6" />}
                </span>
                <p className="mt-6 text-sm font-extrabold uppercase tracking-[0.16em] text-[#239b68]">{item.year}</p>
                <h3 className="mt-2 text-xl font-bold text-[#073b70]">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Section labelledBy="audit-title" tone="soft" className="py-10 md:py-14">
        <div className="grid gap-8 rounded-[2rem] border border-[#00529b]/12 bg-white p-7 md:p-10 lg:grid-cols-[auto_1fr] lg:items-center">
          <span className="inline-flex size-16 items-center justify-center rounded-3xl bg-[#00529b]/10 text-[#00529b]">
            <ShieldCheck aria-hidden="true" className="size-8" />
          </span>
          <div>
            <Eyebrow>Financial Audit &amp; Professional Experience</Eyebrow>
            <h2 id="audit-title" className="mt-4 text-3xl font-extrabold tracking-tight text-[#073b70]">Financial audit &amp; professional experience</h2>
            <p className="mt-4 max-w-4xl text-base leading-relaxed text-[#073b70]/78 md:text-lg">
              Following his retirement from Syndicate Bank, Mr. Patil also undertook statutory and concurrent auditing assignments for several banks. This experience further strengthened his understanding of banking systems, financial management, compliance and institutional operations.
            </p>
          </div>
        </div>
      </Section>

      <Section labelledBy="samar-title" tone="default" className="py-10 md:py-14">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <SectionHeading
              id="samar-title"
              eyebrow="The Beginning of Samar Solutions"
              title="Building relationships through trust and business excellence"
              intro="Driven by his continued ambition to build a successful enterprise, Mr. Patil founded SAMAR SOLUTIONS INDIA PRIVATE LIMITED."
            />
            <p className="mt-7 text-base leading-relaxed text-[#073b70]/78 md:text-lg">
              The company initially established itself as a raw material supplier to reputed organizations, including Karnataka Milk Federation (KMF) and Karnataka Soaps and Detergents Limited (KSDL). Through its business relationships and commitment to supply, Samar Solutions successfully served these organizations until the COVID-19 pandemic.
            </p>
          </div>
          <div className="grid gap-4 lg:col-span-5 sm:grid-cols-2 lg:grid-cols-1">
            <article className="rounded-[1.75rem] border border-[#00529b]/12 bg-[#f5f8fc] p-6">
              <Building2 aria-hidden="true" className="size-7 text-[#00529b]" />
              <p className="mt-4 text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">Company Establishment</p>
              <p className="mt-2 font-heading text-xl font-bold text-[#073b70]">SAMAR SOLUTIONS INDIA PRIVATE LIMITED</p>
            </article>
            <div className="grid grid-cols-2 gap-4">
              {['KMF', 'KSDL'].map((name) => (
                <article key={name} className="rounded-[1.75rem] bg-[#073b70] p-6 text-center text-white">
                  <HandshakeIcon />
                  <p className="mt-3 font-heading text-2xl font-extrabold">{name}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <section className="relative overflow-hidden bg-[#073b70] py-10 text-white md:py-14">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(35,155,104,.28),transparent_38%),radial-gradient(ellipse_at_bottom_left,rgba(0,82,155,.35),transparent_38%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 md:px-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <Eyebrow tone="ink">Renewable Energy</Eyebrow>
            <h2 className="mt-5 text-4xl font-extrabold leading-[1.06] tracking-tight md:text-5xl">Powering a greener tomorrow</h2>
            <p className="mt-3 text-lg text-[#f39a32]">Our Journey into Renewable Energy.</p>
            <p className="mt-7 leading-relaxed text-white/78 md:text-lg">
              Recognizing the growing importance of renewable energy and sustainable development, Mr. Patil continued to explore new business opportunities. Samar Solutions established a channel partnership with TATA POWER SOLAR, marking a significant milestone in the company’s journey.
            </p>
            <p className="mt-5 leading-relaxed text-white/78 md:text-lg">
              With a clear vision and determination, the company focused on rooftop solar solutions and witnessed substantial business growth. Under his leadership, the company developed a strong and dedicated team and expanded its operations to Davanagere and Ramanagara.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/11] overflow-hidden rounded-[2rem] border border-white/10">
              <Image src="/images/projects/14-commercial-rooftop-solar-installation.webp" alt="Rooftop solar installation used to illustrate Samar Solutions’ renewable energy journey" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#073b70]/75 via-transparent to-transparent" />
              <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-white/15 bg-[#073b70]/70 p-5 backdrop-blur-md">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#f39a32]">Channel Partnership</p>
                <p className="mt-2 font-heading text-2xl font-bold">TATA POWER SOLAR</p>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {[
                ['BENGALURU', 'First rooftop solar installation'],
                ['DAVANAGERE', 'Business expansion'],
                ['RAMANAGARA', 'Business expansion'],
              ].map(([location, detail]) => (
                <div key={location} className="rounded-2xl border border-white/10 bg-white/8 p-4">
                  <MapPin aria-hidden="true" className="size-4 text-[#f39a32]" />
                  <p className="mt-2 text-xs font-bold text-white">{location}</p>
                  <p className="mt-1 text-[11px] leading-snug text-white/60">{detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <p className="relative mx-auto mt-10 max-w-7xl px-4 text-center text-white/68 md:px-6">
          Samar Solutions takes pride in being the first Tata Power Solar channel partner to install a rooftop solar system in Bengaluru. The company’s focus remains on delivering quality installations, dependable after-sales service and customer satisfaction.
        </p>
      </section>

      <section className="bg-[linear-gradient(135deg,#edf7f1_0%,#eaf3fb_55%,#ffffff_100%)] py-10 md:py-14">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 md:px-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <Eyebrow>Electric Mobility · 2026</Eyebrow>
            <h2 className="mt-5 text-3xl font-extrabold leading-[1.08] text-[#073b70] md:text-5xl">Moving towards the future of electric mobility</h2>
            <p className="mt-3 text-lg font-semibold text-[#239b68]">Expanding Our Vision Beyond Solar Energy.</p>
            <p className="mt-7 text-base leading-relaxed text-[#073b70]/78 md:text-lg">
              Continuing its journey of growth and diversification, Samar Solutions achieved another important milestone in 2026 by becoming a distributor for TATA ELECTRIC VEHICLES.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#073b70]/78 md:text-lg">
              Mr. Patil strongly believes that rooftop solar energy and electric vehicle charging infrastructure will experience tremendous growth in the coming years. This expansion reflects his forward-looking approach and commitment to exploring emerging business opportunities.
            </p>
          </div>
          <aside className="lg:col-span-5">
            <div className="overflow-hidden rounded-[2rem] border border-[#00529b]/12 bg-white p-8 shadow-[0_25px_70px_-55px_rgba(7,59,112,.7)]">
              <CarFront aria-hidden="true" className="size-12 text-[#239b68]" />
              <p className="mt-7 text-sm font-bold uppercase tracking-[0.16em] text-[#00529b]">2026 Milestone</p>
              <p className="mt-3 font-heading text-2xl font-extrabold text-[#073b70]">TATA ELECTRIC VEHICLES</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Distribution business milestone</p>
              <div className="mt-7 flex items-center gap-3 rounded-2xl bg-[#edf7f1] p-4">
                <Sun aria-hidden="true" className="size-6 text-[#f39a32]" />
                <ArrowRight aria-hidden="true" className="size-4 text-[#00529b]" />
                <CarFront aria-hidden="true" className="size-6 text-[#00529b]" />
                <p className="ml-1 text-sm font-semibold text-[#073b70]">Solar-to-EV vision</p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <Section labelledBy="vision-title" tone="default" className="py-10 md:py-14">
        <SectionHeading
          id="vision-title"
          eyebrow="Vision & Philosophy"
          title="A philosophy rooted in trust and responsibility"
          intro="Mr. Patil believes that the foundation of a successful business lies in customer trust, quality service, continuous improvement and strong relationships."
        />
        <p className="mt-8 max-w-4xl text-base leading-relaxed text-[#073b70]/78 md:text-lg">
          His vision is to expand Samar Solutions through strategic business development, a capable team, reliable service and innovative sustainable energy solutions. He believes renewable energy is not just a business opportunity but also a responsibility towards creating a cleaner and greener future.
        </p>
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

      <section className="bg-[#073b70] py-10 text-white md:py-14">
        <div className="mx-auto max-w-5xl px-4 text-center md:px-6">
          <Quote aria-hidden="true" className="mx-auto size-12 text-[#f39a32]" />
          <Eyebrow tone="ink">The Philosophy That Drives Us</Eyebrow>
          <blockquote className="mt-8 font-heading text-3xl font-bold leading-[1.25] tracking-tight md:text-5xl">
            “We are here to turn our customers’ dreams into reality through the generation and adoption of green energy.”
          </blockquote>
          <p className="mt-8 font-heading text-lg font-bold">MR. MRITYUNJAYA PATIL</p>
          <p className="mt-2 text-sm text-white/65">Founder – Samar Solutions India Private Limited</p>
        </div>
      </section>

      <section className="py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionHeading
            eyebrow="Complete Founder Journey"
            title="A journey across decades"
            intro="Key milestones in the founder’s education, professional career, entrepreneurship and sustainable energy journey."
          />
          <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {timeline.map((item, index) => (
              <li key={`${item.year}-${item.title}`} className="relative rounded-[1.5rem] border border-[#00529b]/12 bg-[linear-gradient(145deg,#ffffff,#f5f8fc)] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#239b68]/30">
                <span className="inline-flex size-8 items-center justify-center rounded-full bg-[#073b70] text-xs font-bold text-white">{index + 1}</span>
                <p className="mt-5 text-xs font-bold uppercase tracking-[0.13em] text-[#239b68]">{item.year}</p>
                <p className="mt-2 text-sm font-semibold leading-relaxed text-[#073b70]">{item.title}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

    </>
  )
}

function HandshakeIcon() {
  return <Leaf aria-hidden="true" className="mx-auto size-6 text-[#f39a32]" />
}
