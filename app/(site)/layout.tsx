import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { site } from '@/lib/site'

export const dynamic = 'force-dynamic'

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader partnership={site.partnership} />
      <main id="main" className="min-h-[60vh]">{children}</main>
      <SiteFooter />
    </>
  )
}
