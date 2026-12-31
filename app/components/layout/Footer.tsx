'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Mail, MessageCircle } from 'lucide-react';
import { GitBranch } from "lucide-react";

const socialLinks = [
  { icon: GitBranch, href: 'https://github.com/Aurluce', label: 'GitHub' },
  { icon: GitBranch, href: 'https://linkedin.com/in/aurluce-feudjio', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:aurlucefeudjio8@gmail.com', label: 'Email' },
  { icon: MessageCircle, href: 'https://wa.me/237698032857', label: 'WhatsApp' },
];

export const Footer = () => {
  const currentYear = new Date().getFullYear();
  const isEnglish = usePathname()?.startsWith('/en') ?? false;

  return (
    <footer className="border-t border-gray-800/50 bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6">
          <div className="text-center md:text-left">
            <p className="text-sm text-gray-500 mb-1">
              {isEnglish ? 'Designed and built by' : 'Conçu et développé par'}
            </p>
            <p className="text-lg font-semibold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Aurluce Feudjio
            </p>
            <p className="text-xs text-gray-600 mt-1">
              {isEnglish
                ? 'Software Engineer & AI Developer'
                : 'Ingénieur Logiciel & Expert IA'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-gray-800/50 flex items-center justify-center text-gray-400 hover:text-white hover:bg-blue-500/20 hover:border-blue-500/30 border border-transparent transition-all duration-300"
                aria-label={link.label}
              >
                <link.icon className="w-4 h-4" />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3 text-xs text-gray-600">
            <span>Next.js</span>
            <span className="text-gray-700">•</span>
            <span>React</span>
            <span className="text-gray-700">•</span>
            <span>TypeScript</span>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800/30 text-center">
          <p className="text-xs text-gray-600">
            © {currentYear} Aurluce Feudjio.{' '}
            {isEnglish ? 'All rights reserved.' : 'Tous droits réservés.'}
          </p>
        </div>
      </div>
    </footer>
  );
};