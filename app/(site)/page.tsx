import type { Metadata } from 'next'
import { TataComparison } from '@/components/home/tata-comparison'
import { WhyChooseSamar } from '@/components/home/why-choose-samar'

const title = 'Samar Solutions India Pvt. Ltd. | Tata Power Solar Rooftop – PM Surya Ghar Muft Bijli Yojana'
const description =
  'Authorised Channel Partner of Tata Power Solar Rooftop. Switch to solar rooftop under PM Surya Ghar: Muft Bijli Yojana and say goodbye to higher electricity bills.'
const bannerUrl = 'https://samarsolutions.in/images/home/pm-surya-ghar-banner.jpeg'

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: 'https://samarsolutions.in/',
  },
  openGraph: {
    title,
    description,
    type: 'website',
    url: 'https://samarsolutions.in/',
    images: [
      {
        url: bannerUrl,
        width: 1223,
        height: 649,
        alt: 'Tata Power Solar Rooftop – PM Surya Ghar Muft Bijli Yojana',
      },
    ],
  },
}

export default function HomePage() {
  return (
    <>
      <section className="home-banner" aria-labelledby="home-banner-title">
        <h1 id="home-banner-title" className="sr-only">
          Samar Solutions India Pvt. Ltd. | Tata Power Solar Rooftop | PM Surya Ghar Muft Bijli Yojana
        </h1>
        <img
          src="/images/home/pm-surya-ghar-banner.jpeg"
          alt="Tata Power Solar Rooftop – PM Surya Ghar Muft Bijli Yojana. Switch to Solar Rooftop and say goodbye to higher electricity bills. Samar Solutions India Pvt. Ltd., Authorised Channel Partner of Tata Power Solar Rooftop."
          width="1223"
          height="649"
          fetchPriority="high"
          decoding="async"
          className="home-banner__img"
        />
      </section>
      <TataComparison />
      <WhyChooseSamar />
    </>
  )
}
