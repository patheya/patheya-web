import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Portfolio | Patheya Technologies',
  description: 'Patheya Technologies Business Portfolio 2026 — where human wisdom meets AI precision. Data analytics, AI, strategic consulting, products and the domains we have delivered in, as an interactive deck you can also save as PDF.',
  keywords: [
    'Patheya portfolio',
    'software projects Pune',
    'IT consultancy case studies',
    'data analytics company Pune',
    'AI consulting India',
    'business portfolio 2026',
  ],
  openGraph: {
    title: 'Portfolio | Patheya Technologies',
    description: 'Where human wisdom meets AI precision — our 2026 business portfolio.',
    url: 'https://patheya.tech/portfolio',
    siteName: 'Patheya Technologies',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Patheya Technologies Portfolio',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Portfolio | Patheya Technologies',
    description: 'Where human wisdom meets AI precision — our 2026 business portfolio.',
    images: ['/images/og-image.png'],
  },
  alternates: {
    canonical: 'https://patheya.tech/portfolio',
  },
}

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
