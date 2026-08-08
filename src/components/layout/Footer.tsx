'use client';

import React from 'react';
import { Cpu, ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '@/data/portfolioData';
import { GithubIcon, LinkedinIcon, TwitterIcon } from '@/components/ui/SocialIcons';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#0A0A0C] py-16 px-4 sm:px-8 overflow-hidden">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Brand Info */}
        <div className="flex flex-col gap-2 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2">
            <div className="p-1.5 rounded-lg bg-blue-500/10 text-blue-400">
              <Cpu className="w-4 h-4" />
            </div>
            <span className="font-mono text-base font-bold tracking-wide text-white">
              ALEX VANCE<span className="text-blue-500">.STUDIO</span>
            </span>
          </div>
          <p className="text-xs font-mono text-gray-500 max-w-sm">
            Architecting high-throughput distributed systems & resilient web platforms with clean architecture.
          </p>
        </div>

        {/* Quick Social Links */}
        <div className="flex items-center gap-4">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl bg-[#15161B] border border-white/10 text-gray-400 hover:text-white hover:border-blue-500/50 hover:bg-blue-500/10 transition-all"
            aria-label="GitHub"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl bg-[#15161B] border border-white/10 text-gray-400 hover:text-white hover:border-blue-500/50 hover:bg-blue-500/10 transition-all"
            aria-label="LinkedIn"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>
          <a
            href={PERSONAL_INFO.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl bg-[#15161B] border border-white/10 text-gray-400 hover:text-white hover:border-blue-500/50 hover:bg-blue-500/10 transition-all"
            aria-label="Twitter"
          >
            <TwitterIcon className="w-4 h-4" />
          </a>
        </div>

        {/* Back to top & copyright */}
        <div className="flex items-center gap-4">
          <span className="text-xs font-mono text-gray-500">
            © {new Date().getFullYear()} Alex Vance. All systems operational.
          </span>
          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-xl bg-[#15161B] border border-white/10 text-gray-400 hover:text-white hover:border-blue-500/50 hover:scale-105 transition-all"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
