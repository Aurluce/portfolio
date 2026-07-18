import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { Navigation } from './components/layout/Navigation';
import { Footer } from './components/layout/Footer';
import './globals.css';

export const metadata: Metadata = {
  title: 'Aurluce Feudjio | Ingénieur Logiciel & DevOps - Portfolio',
  description: 'Ingénieur logiciel spécialisé en développement full stack, intelligence artificielle et DevOps. Découvrez mes projets innovants et mon expertise technique.',
  keywords: 'ingénieur logiciel, intelligence artificielle, IA, cybersécurité, développement full stack, portfolio, Aurluce Feudjio, développeur web, architecte cloud, DevOps',
  authors: [{ name: 'Aurluce Feudjio' }],
  creator: 'Aurluce Feudjio',
  publisher: 'Aurluce Feudjio',
  openGraph: {
    title: 'Aurluce Feudjio | Ingénieur Logiciel & DevOps',
    description: 'Ingénieur logiciel spécialisé en développement full stack, intelligence artificielle et DevOps. Des solutions innovantes pour des défis complexes.',
    url: 'https://aurluce.dev',
    siteName: 'Aurluce Feudjio - Portfolio',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Aurluce Feudjio - Ingénieur Logiciel & DevOps | Portfolio',
      },
    ],
    locale: 'fr_FR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aurluce Feudjio | Ingénieur Logiciel & DevOps',
    description: 'Ingénieur logiciel spécialisé en développement full stack, intelligence artificielle et DevOps.',
    images: ['/images/og-image.jpg'],
    creator: '@aurluce',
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
  alternates: {
    canonical: 'https://aurluce.dev',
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
        {/* Le padding-top est maintenant géré par chaque section individuellement */}
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );    
}