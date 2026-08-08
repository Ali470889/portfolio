'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, Cpu, CheckCircle2 } from 'lucide-react';
import { WORK_EXPERIENCE } from '@/data/portfolioData';
import { soundEngine } from '@/lib/soundEngine';

export function ExperienceSection() {
  return (
    <section id="experience" className="relative py-28 px-4 sm:px-8 bg-[#080808]">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#121212] border border-[#222222] text-gray-400 font-mono text-xs mb-4">
            <Briefcase className="w-3.5 h-3.5 text-gray-400" />
            <span>CAREER MILESTONES</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            System & <span className="text-minimal-gradient">Leadership History</span>
          </h2>
          <p className="text-gray-400 font-sans max-w-2xl text-sm sm:text-base">
            Track record of driving architectural transformations, building core platform systems, and scaling engineering teams.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative border-l border-[#222222] pl-6 sm:pl-10 space-y-12 ml-4 sm:ml-8">
          {WORK_EXPERIENCE.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}

              className="relative"
            >
              <div className="absolute -left-[31px] sm:-left-[47px] top-2 w-3.5 h-3.5 rounded-full bg-white border-4 border-[#080808]" />

              <div className="minimal-card p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                    <p className="font-mono text-sm text-gray-400">{exp.company}</p>
                  </div>
                  <div className="flex items-center gap-4 text-xs font-mono text-gray-500">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <p className="text-gray-300 text-sm font-sans mb-4 leading-relaxed">
                  {exp.summary}
                </p>

                <div className="mb-4 p-3 rounded-xl bg-[#161616] border border-[#242424] font-mono text-xs text-gray-300 flex items-center gap-2">
                  <Cpu className="w-4 h-4 shrink-0 text-white" />
                  <span>Architecture Focus: {exp.architectureFocus}</span>
                </div>

                <div className="space-y-2 mb-6">
                  {exp.highlights.map((item, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-gray-300 font-sans">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-md bg-[#161616] border border-[#262626] font-mono text-[11px] text-gray-400"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
