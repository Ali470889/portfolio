'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GitBranch } from 'lucide-react';
import { ENGINEERING_PROCESS } from '@/data/portfolioData';
import { soundEngine } from '@/lib/soundEngine';

export function ProcessSection() {
  return (
    <section id="process" className="relative py-28 px-4 sm:px-8 bg-minimal-grid">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#121212] border border-[#222222] text-gray-400 font-mono text-xs mb-4">
            <GitBranch className="w-3.5 h-3.5 text-gray-400" />
            <span>SYSTEMATIC METHODOLOGY</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Engineering <span className="text-minimal-gradient">Lifecycle</span>
          </h2>
          <p className="text-gray-400 font-sans max-w-2xl text-sm sm:text-base">
            From initial domain requirements analysis to zero-downtime deployment and telemetry monitoring loops.
          </p>
        </div>

        {/* Process Steps */}
        <div className="relative space-y-6">
          {ENGINEERING_PROCESS.map((step, idx) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}

              className="minimal-card p-6 sm:p-8"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-start gap-4">
                  <span className="font-mono text-3xl font-black text-[#262626] shrink-0">
                    {step.step}
                  </span>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">
                      {step.title}
                    </h3>
                    <p className="font-mono text-xs text-gray-500 mb-3">{step.subtitle}</p>
                    <p className="text-gray-400 text-sm max-w-2xl leading-relaxed font-sans">
                      {step.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-2 shrink-0 md:text-right border-t md:border-t-0 md:border-l border-[#222222] pt-4 md:pt-0 md:pl-6">
                  <div>
                    <span className="block font-mono text-[10px] text-gray-500 uppercase tracking-wider mb-1">
                      Artifacts Produced
                    </span>
                    <div className="flex flex-wrap md:justify-end gap-1.5">
                      {step.artifacts.map((a, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-0.5 rounded-md bg-[#181818] border border-[#262626] text-gray-300 font-mono text-[10px]"
                        >
                          {a}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
