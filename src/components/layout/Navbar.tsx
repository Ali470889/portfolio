'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Volume2, VolumeX, Cpu, Terminal } from 'lucide-react';
import { useActiveSection } from '@/hooks/useActiveSection';
import { soundEngine } from '@/lib/soundEngine';

const NAV_ITEMS = [
  { id: 'hero', label: 'Overview' },
  { id: 'vision', label: 'Manifesto' },
  { id: 'skills', label: 'Capabilities' },
  { id: 'projects', label: 'Architecture' },
  { id: 'process', label: 'Process' },
  { id: 'experience', label: 'Milestones' },
  { id: 'contact', label: 'Connect' },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const activeSection = useActiveSection(NAV_ITEMS.map((item) => item.id));

  const toggleAudio = () => {
    const muted = soundEngine.toggleMute();
    setIsMuted(muted);
  };

  const scrollToSection = (id: string) => {
    soundEngine.playClick();
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-10 px-4 sm:px-8 py-4 pointer-events-none">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        {/* Brand Logo */}
        <div className="pointer-events-auto">
          <button

            onClick={() => scrollToSection('hero')}
            className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-[#121212] border border-[#222222] hover:border-[#444444] transition-all group"
          >
            <div className="p-1 rounded-md bg-white/10 text-white group-hover:scale-110 transition-transform">
              <Cpu className="w-4 h-4" />
            </div>
            <span className="font-mono text-xs font-bold tracking-wider text-white">
              ALEX VANCE<span className="text-gray-500">.STUDIO</span>
            </span>
          </button>
        </div>

        {/* Minimalist Navigation Bar */}
        <nav className="hidden md:flex pointer-events-auto items-center gap-1 px-3 py-1.5 rounded-full bg-[#121212]/90 border border-[#222222] backdrop-blur-xl shadow-xl">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}

                onClick={() => scrollToSection(item.id)}
                className={`relative px-3.5 py-1.5 text-xs font-mono transition-colors duration-200 rounded-full ${isActive ? 'text-white font-semibold' : 'text-gray-400 hover:text-white'
                  }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="minimalNavTab"
                    className="absolute inset-0 rounded-full bg-[#222222] border border-[#333333]"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Sound Toggle & Actions */}
        <div className="pointer-events-auto flex items-center gap-3">
          {/* Sound Toggle Button */}
          <button

            onClick={toggleAudio}
            title={isMuted ? 'Unmute UI Sound Effects' : 'Mute UI Sound Effects'}
            className={`p-2.5 rounded-xl border transition-all flex items-center gap-2 font-mono text-xs ${isMuted
              ? 'bg-[#181818] border-[#2A2A2A] text-gray-500 hover:text-gray-300'
              : 'bg-[#181818] border-blue-500/40 text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.15)]'
              }`}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            <span className="hidden sm:inline text-[11px]">
              {isMuted ? 'Sound OFF' : 'Sound ON'}
            </span>
          </button>

          <button

            onClick={() => scrollToSection('contact')}
            className="hidden sm:flex items-center gap-2 px-4 py-2 text-xs font-mono font-medium rounded-xl bg-white hover:bg-gray-200 text-black shadow-lg transition-all active:scale-95"
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>Connect</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            className="md:hidden p-2 rounded-xl bg-[#121212] border border-[#222222] text-gray-300 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="pointer-events-auto md:hidden absolute top-20 left-4 right-4 p-4 rounded-2xl bg-[#121212] border border-[#222222] shadow-2xl flex flex-col gap-2"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}

                onClick={() => scrollToSection(item.id)}
                className={`w-full text-left px-4 py-3 rounded-xl font-mono text-sm transition-colors ${activeSection === item.id
                  ? 'bg-[#222222] text-white font-medium'
                  : 'text-gray-400 hover:bg-[#1A1A1A] hover:text-white'
                  }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={toggleAudio}
              className="w-full mt-2 py-3 rounded-xl bg-[#181818] border border-[#262626] font-mono text-xs text-gray-300 flex items-center justify-center gap-2"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              <span>{isMuted ? 'Unmute Sound Effects' : 'Sound Effects Active'}</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
