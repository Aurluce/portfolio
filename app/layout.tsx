
import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { Navigation } from './components/layout/Navigation';
import { Footer } from './components/layout/Footer';
import './globals.css';

const siteUrl = 'https://aurluce.vercel.app';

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

  alternates: {
    canonical: '/',
  },

  openGraph: {
    title: 'Aurluce Feudjio | Développeur Full-Stack & IA',
    description:
      'Portfolio professionnel d’Aurluce Feudjio : développement logiciel, Python, Django, React, Next.js et intelligence artificielle.',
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
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
