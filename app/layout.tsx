import type { Metadata } from 'next'
import './globals.css'

const SITE = 'https://davidangel.dev'

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: 'David Angel — Product Engineer, Design & AI',
  description:
    'Product engineer in Lima connecting user discovery, interface design, and hands-on engineering. Explore my work in education, optimization, and AI-assisted development.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'David Angel — Product Engineer, Design & AI',
    description:
      'User discovery, thoughtful interfaces, and hands-on engineering. Product work by David Angel.',
    url: SITE,
    siteName: 'David Angel',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'David Angel — Product Engineer, Design & AI',
    description:
      'User discovery, thoughtful interfaces, and hands-on engineering. Product work by David Angel.',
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
  jobTitle: 'Product Engineer',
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
    'AI-assisted software development',
    'User experience design',
    'Operations research',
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
        <a className="skip-link" href="#main-content">Skip to content</a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        {children}
      </body>
    </html>
  )
}
