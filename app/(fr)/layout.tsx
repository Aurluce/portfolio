
import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { Navigation } from '../components/layout/Navigation';
import { Footer } from '../components/layout/Footer';
import { VisitNotifier } from '../components/layout/VisitNotifier';
import '../globals.css';


const siteUrl = 'https://aurluce.vercel.app';

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      name: 'Aurluce Feudjio',
      url: siteUrl,
      image: `${siteUrl}/images/profil.jpg`,
      jobTitle: 'Software Developer',
      description:
        'Développeur logiciel spécialisé en développement Full-Stack, Python, Django, React, Next.js et intelligence artificielle.',
      knowsAbout: [
        'Software Engineering',
        'Full-Stack Development',
        'Python',
        'Django',
        'Django REST Framework',
        'React',
        'Next.js',
        'TypeScript',
        'Artificial Intelligence',
        'Machine Learning',
        'Cybersecurity',
        'Software Architecture',
      ],
      sameAs: [
        'https://www.linkedin.com/in/aurluce-feudjiob41575274',
        'https://github.com/Aurluce',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: 'Aurluce Feudjio',
      description:
        'Portfolio professionnel d’Aurluce Feudjio, développeur logiciel.',
      inLanguage: 'fr',
      publisher: {
        '@id': `${siteUrl}/#person`,
      },
    },
  ],
};


export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: 'Aurluce Feudjio | Développeur Full-Stack & IA',
    template: '%s | Aurluce Feudjio',
  },

  description:
    'Aurluce Feudjio, développeur logiciel camerounais spécialisé en Python, Django, React, Next.js et intelligence artificielle. Découvrez son portfolio, ses projets et ses réalisations.',

  applicationName: 'Aurluce Feudjio Portfolio',

  keywords: [
    'Aurluce Feudjio',
    'Aurluce Feudjio développeur',
    'développeur logiciel camerounais',
    'développeur Full-Stack',
    'Python',
    'Django',
    'Django REST Framework',
    'React',
    'Next.js',
    'TypeScript',
    'intelligence artificielle',
    'machine learning',
    'cybersécurité',
    'génie informatique',
    'Software Engineer',
    'développement logiciel',
  ],

  authors: [
    {
      name: 'Aurluce Feudjio',
      url: siteUrl,
    },
  ],

  creator: 'Aurluce Feudjio',
  publisher: 'Aurluce Feudjio',

  verification: {
    google: '7vOBM49x9ipjxdB1wCieaA-ncGKZYuXNPLMd3AgHBPs',
  },

  alternates: {
    canonical: '/',
  },

  openGraph: {
    title: 'Aurluce Feudjio | Développeur Full-Stack & IA',
    description:
      'Portfolio professionnel d’Aurluce Feudjio : développement logiciel, Python, Django, React, Next.js et intelligence artificielle.',
    images: ['/images/profil.jpg'],
    url: siteUrl,
    siteName: 'Aurluce Feudjio',
    locale: 'fr_FR',
    type: 'website',
  },

  twitter: {
    card: 'summary',
    title: 'Aurluce Feudjio | Développeur Full-Stack & IA',
    description:
      'Découvrez les projets et compétences d’Aurluce Feudjio en développement logiciel et intelligence artificielle.',
    images: ['/images/profil.jpg'],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className="dark">
      <body className={`${GeistSans.className} bg-gray-950 text-white antialiased`}>


<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
  }}
/>

        <Navigation />
        <VisitNotifier />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
