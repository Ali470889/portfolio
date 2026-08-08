'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Cpu, Layers, Target, Terminal } from 'lucide-react';
import { VISION_PRINCIPLES } from '@/data/portfolioData';
import { soundEngine } from '@/lib/soundEngine';

const ICON_MAP: Record<string, React.ElementType> = {
  Zap,
  Cpu,
  Layers,
  Target,
};

export function VisionSection() {
  return (
    <section id="vision" className="relative py-28 px-4 sm:px-8 bg-[#080808]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#121212] border border-[#222222] text-gray-400 font-mono text-xs mb-4">
            <Terminal className="w-3.5 h-3.5 text-gray-400" />
            <span>ENGINEERING MANIFESTO</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Vision & <span className="text-minimal-gradient">Philosophy</span>
          </h2>
          <p className="text-gray-400 font-sans max-w-2xl text-sm sm:text-base">
            "A good developer learns frameworks. An engineer learns how to solve problems, design scalable systems, and adapt to any technology."
          </p>
        </div>

        {/* Manifesto Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {VISION_PRINCIPLES.map((principle, index) => {
            const Icon = ICON_MAP[principle.iconName] || Cpu;
            return (
              <motion.div
                key={principle.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}

                className="minimal-card p-8 flex flex-col justify-between group cursor-default"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3 rounded-xl bg-[#181818] border border-[#262626] text-white group-hover:scale-105 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-3xl font-black text-[#222222] group-hover:text-[#444444] transition-colors">
                      {principle.number}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-1.5 group-hover:text-blue-400 transition-colors">
                    {principle.title}
                  </h3>
                  <h4 className="font-mono text-xs text-gray-500 mb-4">{principle.subtitle}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6 font-sans">
                    {principle.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#1F1F1F]">
                  <p className="font-mono text-xs text-gray-500 italic">
                    "{principle.quote}"
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
