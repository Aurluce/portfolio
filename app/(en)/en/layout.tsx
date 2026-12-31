import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { Footer } from '../../components/layout/Footer';
import { Navigation } from '../../components/layout/Navigation';
import { VisitNotifier } from '../../components/layout/VisitNotifier';
import '../../globals.css';

const siteUrl = 'https://aurluce.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Aurluce Feudjio | Software Engineer & AI Developer',
    template: '%s | Aurluce Feudjio',
  },
  description:
    'Aurluce Feudjio is a software engineer building thoughtful web products, applied AI systems, and reliable digital experiences.',
  alternates: {
    canonical: '/en',
    languages: {
      'en-US': '/en',
      'fr-FR': '/',
    },
  },
  openGraph: {
    title: 'Aurluce Feudjio | Software Engineer & AI Developer',
    description:
      'Selected work in full-stack engineering, applied AI, and digital product development.',
    url: '/en',
    siteName: 'Aurluce Feudjio',
    locale: 'en_US',
    type: 'website',
    images: ['/images/profil.jpg'],
  },
  twitter: {
    card: 'summary',
    title: 'Aurluce Feudjio | Software Engineer & AI Developer',
    description:
      'Selected work in full-stack engineering, applied AI, and digital product development.',
    images: ['/images/profil.jpg'],
  },
};

export default function EnglishLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${GeistSans.className} bg-gray-950 text-white antialiased`}>
        <Navigation />
        <VisitNotifier />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
