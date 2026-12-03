import {
  BadgeCheck,
  Component,
  Headphones,
  Layers3,
  MoveHorizontal,
  ShieldCheck,
  Sun,
} from 'lucide-react'
import { Section, SectionHeading } from '@/components/section'

const comparisons = [
  {
    icon: ShieldCheck,
    title: 'Direct Performance Warranty',
    body: "TATA offers a 30-year performance warranty directly from the brand. And even if your EPC company isn't around, TATA will still provide service. That's reliability.",
  },
  {
    icon: Layers3,
    title: 'Stronger Panel Framing',
    body: 'TATA panels come with stronger framing built to last. Many brands cut costs with thinner frames.',
  },
  {
    icon: Component,
    title: 'Complete Solar System',
    body: 'TATA gives a complete system panel, inverter and full system, structure, and more. Some brands only offer the module, rest will be done by EPC.',
  },
  {
    icon: Sun,
    title: 'Glass-to-Glass Technology',
    body: 'TATA uses advanced glass-to-glass panels for more strength and higher generation. Most others use backsheet panels cheaper, but less durable.',
  },
  {
    icon: MoveHorizontal,
    title: 'Proper Panel Spacing',
    body: 'A proper 25mm gap between panels as per safety standards followed seriously by TATA approved partners like SAMAR.',
  },
  {
    icon: Headphones,
    title: 'Direct Warranty and Customer Support',
    body: 'TATA provides direct warranty and customer support within 48hrs. No middleman, no excuses.',
  },
]

export function TataComparison() {
  return (
    <Section id="tata-comparison" labelledBy="tata-comparison-title" className="bg-white">
      <SectionHeading
        id="tata-comparison-title"
        eyebrow="Make an informed choice"
        title="TATA Solar Rooftop vs. other popular brands"
        intro="Confused between TATA Solar Rooftop & others? Watch this before you decide."
        align="center"
      />
      <ul className="mt-12 grid gap-x-10 gap-y-7 md:grid-cols-2">
        {comparisons.map(({ icon: Icon, title, body }) => (
          <li key={title} className="flex items-start gap-4 rounded-2xl border border-[#00529b]/10 bg-[#f8fafc] p-5 md:p-6">
            <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-[#239b68]/20 bg-[#239b68]/10 text-[#239b68]">
              <Icon aria-hidden="true" className="size-6" strokeWidth={1.8} />
            </span>
            <div>
              <h3 className="text-lg font-bold leading-snug text-[#073b70]">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#243447]/78 md:text-[15px]">{body}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex items-center justify-center rounded-[1.75rem] bg-[#073b70] px-6 py-7 text-center text-white md:px-10">
        <BadgeCheck aria-hidden="true" className="mr-4 hidden size-8 shrink-0 text-[#a6e65a] sm:block" />
        <p className="text-lg font-bold leading-relaxed md:text-xl">
          Solar is a long-term decision. Choose quality. Choose support. Choose TATA with SAMAR SOLUTIONS.
        </p>
      </div>
      <p className="mx-auto mt-4 max-w-3xl text-center text-xs leading-relaxed text-muted-foreground">
        Warranty, panel specification, spacing, and support claims should be confirmed against current approved
        Tata Power documentation before publication as guarantees.
      </p>
    </Section>
  )
}
