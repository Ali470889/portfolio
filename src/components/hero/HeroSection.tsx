'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Volume2, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '@/data/portfolioData';
import { soundEngine } from '@/lib/soundEngine';
import { InteractiveTerminal } from './InteractiveTerminal';

export function HeroSection() {
  const scrollToSection = (id: string) => {
    soundEngine.playClick();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center pt-32 pb-20 px-4 sm:px-8 bg-minimal-grid">
      <div className="max-w-5xl mx-auto w-full flex flex-col items-center text-center">
        {/* Status Badge */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#121212] border border-[#222222] text-xs font-mono text-gray-300 shadow-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span>{PERSONAL_INFO.availability}</span>
        </motion.div>

        {/* Minimalist Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white max-w-4xl leading-[1.08] mb-6"
        >
          Full Stack Engineer <br />
          <span className="text-minimal-gradient">& System Architect.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-gray-400 text-base sm:text-lg max-w-2xl font-sans leading-relaxed mb-10"
        >
          Designing high-throughput distributed architectures, zero-latency edge services, and clean domain boundaries. Code is only 20% of engineering.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-4 mb-16"
        >
          <button
            onClick={() => scrollToSection('projects')}
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white hover:bg-gray-200 text-black font-mono text-sm font-semibold flex items-center justify-center gap-2 transition-all active:scale-95 shadow-xl"
          >
            <span>Explore Architecture</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => soundEngine.playSuccess()}
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#121212] hover:bg-[#1A1A1A] border border-[#222222] hover:border-[#333333] text-gray-300 font-mono text-sm font-medium flex items-center justify-center gap-2 transition-all"
          >
            <Volume2 className="w-4 h-4 text-blue-400" />
            <span>Test Sound Synth</span>
          </button>
        </motion.div>

        {/* Interactive CLI Terminal Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="w-full"
        >
          <InteractiveTerminal />
        </motion.div>
      </div>
    </section>
  );
}
