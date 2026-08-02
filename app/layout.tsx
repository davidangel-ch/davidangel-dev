import type { Metadata } from 'next'
import './globals.css'

const SITE = 'https://davidangel.dev'

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: 'David Angel — AI Product Engineer',
  description:
    'Product engineer in Lima building AI-powered operations software for US school districts. Full-stack: Next.js, NestJS, PostgreSQL.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'David Angel — AI Product Engineer',
    description:
      'Product engineer in Lima building AI-powered operations software for US school districts.',
    url: SITE,
    siteName: 'David Angel',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'David Angel — AI Product Engineer',
    description:
      'Product engineer in Lima building AI-powered operations software for US school districts.',
  },
}

// Person schema ties GitHub, LinkedIn and this site into one entity for Google.
// `name` is the legal name so it matches the résumé; `alternateName` is the brand.
const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'David Angel Chuquichanca',
  alternateName: 'David Angel',
  url: SITE,
  jobTitle: 'AI Product Engineer',
  email: 'mailto:davidchcc1118@gmail.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Lima',
    addressCountry: 'PE',
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Universidad de Ingeniería y Tecnología (UTEC)',
  },
  knowsAbout: [
    'AI product engineering',
    'Large language model applications',
    'Full-stack web development',
    'PostgreSQL',
    'Multi-tenant SaaS architecture',
    'Education technology',
  ],
  knowsLanguage: ['Spanish', 'English'],
  sameAs: [
    'https://github.com/davidangel-ch',
    'https://www.linkedin.com/in/david-angel-ch',
    'https://github.com/davidangel-ch/angelstack',
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        {children}
      </body>
    </html>
  )
}
