'use client';

import Link from 'next/link';
import { Mail, MessageCircle } from 'lucide-react';
import { GitBranch } from "lucide-react";

const socialLinks = [
   { icon: GitBranch, href: '#', label: 'GitHub' },
  { icon: GitBranch, href: '#', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:aurlucefeudjio8@gmail.com', label: 'Email' },
  { icon: MessageCircle, href: '#', label: 'WhatsApp' },
];

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-800/50 bg-gray-950">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="text-sm text-gray-500">
              Designed & Built by
            </p>
            <p className="text-lg font-semibold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              FEUDJIO Archile Aurluce
            </p>
          </div>

          <div className="flex items-center gap-4">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-gray-800/50 flex items-center justify-center text-gray-400 hover:text-white hover:bg-gray-700 transition-all duration-300"
                aria-label={link.label}
              >
                <link.icon className="w-4 h-4" />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3 text-xs text-gray-600">
            <span>Next.js</span>
            <span>•</span>
            <span>React</span>
            <span>•</span>
            <span>TypeScript</span>
            <span>•</span>
            <span>Framer Motion</span>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800/30 text-center">
          <p className="text-xs text-gray-600">
            © {currentYear} Archile Feudjio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};