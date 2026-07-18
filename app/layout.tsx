import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { Navigation } from './components/layout/Navigation';
import { Footer } from './components/layout/Footer';
import './globals.css';

export const metadata: Metadata = {
  title: 'Archile Feudjio | Software Engineer • AI • Full Stack',
  description: 'Building intelligent software that solves real-world problems. Specialized in AI, Full Stack Development, and Cybersecurity.',
  keywords: 'software engineer, artificial intelligence, full stack developer, cybersecurity, portfolio',
  openGraph: {
    title: 'Archile Feudjio - Software Engineer',
    description: 'Building intelligent software that solves real-world problems.',
    url: 'https://aurluce.dev',
    siteName: 'Aurluce Feudjio',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'fr_FR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Archile Feudjio - Software Engineer',
    description: 'Building intelligent software that solves real-world problems.',
    images: ['/images/og-image.jpg'],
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
        {/* Le padding-top est maintenant géré par chaque section individuellement */}
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}