'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Mail, Code, GitBranch } from 'lucide-react';

const frenchNavItems = [
  { label: 'Accueil', href: '/' },
  { label: 'Projets', href: '/projects' },
  { label: 'AI Playground', href: '/ai-playground' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

const englishNavItems = [
  { label: 'Home', href: '/en' },
  { label: 'Projects', href: '/en/projects' },
  { label: 'AI Playground', href: '/en/ai-playground' },
  { label: 'Journal', href: '/en/blog' },
  { label: 'Contact', href: '/en/contact' },
];

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname() || '/';
  const isEnglish = pathname === '/en' || pathname.startsWith('/en/');
  const navItems = isEnglish ? englishNavItems : frenchNavItems;
  const languageHref = isEnglish
    ? pathname.replace(/^\/en(?=\/|$)/, '') || '/'
    : `/en${pathname === '/' ? '' : pathname}`;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-gray-950/90 backdrop-blur-lg border-b border-gray-800/50' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-14 sm:h-16">
            <Link href={isEnglish ? '/en' : '/'} className="flex items-center gap-2 z-50">
              <Image
                src="/images/profil.jpg"
                alt="Aurluce Feudjio"
                width={36}
                height={36}
                className="h-8 w-8 rounded-full object-cover object-top ring-2 ring-blue-500/40 sm:h-9 sm:w-9"
              />
              <span className="hidden sm:inline text-xs text-gray-500 font-light tracking-wider">
                | Software Engineer
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-6 lg:gap-8">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-gray-400 hover:text-white transition-colors relative group"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 transition-all group-hover:w-full" />
                </Link>
              ))}
            </div>

            <Link
              href={languageHref}
              hrefLang={isEnglish ? 'fr' : 'en'}
              aria-label={isEnglish ? 'Passer en français' : 'Switch to English'}
              className="hidden md:inline-flex rounded-full border border-white/10 px-3 py-1.5 text-xs font-semibold tracking-wider text-gray-300 transition hover:border-blue-400/40 hover:text-white"
            >
              {isEnglish ? 'FR' : 'EN'}
            </Link>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden relative z-50 w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-800/50 transition-colors"
              aria-label={isEnglish ? 'Toggle menu' : 'Ouvrir le menu'}
            >
              <AnimatePresence mode="wait">
                {isOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="w-6 h-6 text-white" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className="w-6 h-6 text-white" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
              onClick={() => setIsOpen(false)}
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3, ease: 'easeInOut' }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-gray-950/95 backdrop-blur-lg border-l border-gray-800 z-40 md:hidden flex flex-col"
            >
              <div className="flex items-center justify-between p-4 border-b border-gray-800">
                <span className="text-lg font-bold text-white">Menu</span>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-lg hover:bg-gray-800 transition-colors"
                >
                  <X className="w-5 h-5 text-gray-400" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                <div className="space-y-2">
                  {navItems.map((item, index) => (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Link
                        href={item.href}
                        className="flex items-center justify-between px-4 py-3 rounded-xl text-gray-300 hover:text-white hover:bg-gray-800/50 transition-all duration-200"
                        onClick={() => setIsOpen(false)}
                      >
                        <span className="text-base font-medium">{item.label}</span>
                        <span className="text-gray-600">→</span>
                      </Link>
                    </motion.div>
                  ))}
                </div>

                <Link
                  href={languageHref}
                  hrefLang={isEnglish ? 'fr' : 'en'}
                  onClick={() => setIsOpen(false)}
                  className="mt-4 flex items-center justify-between rounded-xl border border-gray-800 px-4 py-3 text-gray-300 transition hover:border-blue-500/40 hover:text-white"
                >
                  <span>{isEnglish ? 'Français' : 'English'}</span>
                  <span className="text-xs tracking-wider">{isEnglish ? 'FR' : 'EN'}</span>
                </Link>

                <div className="mt-8 pt-8 border-t border-gray-800">
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-4">
                    {isEnglish ? 'Connect' : 'Connectez-vous'}
                  </p>
                  <div className="flex gap-4">
                    {[
                      { icon: Code, href: 'https://github.com' },
                      { icon: GitBranch, href: '#' },
                      { icon: Mail, href: 'mailto:archile@example.com' },
                    ].map((social, i) => (
                      <motion.a
                        key={i}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 + i * 0.05 }}
                        className="w-10 h-10 rounded-lg bg-gray-800/50 flex items-center justify-center text-gray-400 hover:text-white hover:bg-gray-700 transition-all duration-200"
                      >
                        <social.icon className="w-5 h-5" />
                      </motion.a>
                    ))}
                  </div>
                </div>

                <div className="mt-6 p-4 rounded-xl bg-gray-800/30 border border-gray-800">
                  <p className="text-xs text-gray-500 mb-1">
                    {isEnglish ? 'Available for' : 'Disponible pour'}
                  </p>
                  <p className="text-sm font-medium text-white">
                    {isEnglish ? 'Freelance & collaboration' : 'Freelance & collaboration'}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-xs text-gray-400">
                      {isEnglish ? 'Available' : 'Disponible'}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};