'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal, ArrowUpRight, Layers } from 'lucide-react';
import { FEATURED_PROJECTS } from '@/data/portfolioData';
import { Project } from '@/types/portfolio';
import { soundEngine } from '@/lib/soundEngine';
import { ProjectModal } from './ProjectModal';

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleOpenModal = (project: Project) => {
    soundEngine.playClick();
    setSelectedProject(project);
  };

  return (
    <section id="projects" className="relative py-28 px-4 sm:px-8 bg-[#080808]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#121212] border border-[#222222] text-gray-400 font-mono text-xs mb-4">
            <Terminal className="w-3.5 h-3.5 text-gray-400" />
            <span>FEATURED SYSTEMS ARCHITECTURE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Production <span className="text-minimal-gradient">Case Studies</span>
          </h2>
          <p className="text-gray-400 font-sans max-w-2xl text-sm sm:text-base">
            Every project tells a technical story of performance bottlenecks, architectural solutions, resilience design, and measured metrics.
          </p>
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FEATURED_PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
            >
              <div

                onClick={() => handleOpenModal(project)}
                className="minimal-card h-full flex flex-col justify-between group cursor-pointer overflow-hidden"
              >
                <div>
                  <div className="relative h-48 w-full overflow-hidden bg-[#161616]">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-85 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent" />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-[#333333] font-mono text-[10px] text-gray-300">
                      {project.category}
                    </span>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-1 group-hover:text-gray-300 transition-colors flex items-center justify-between">
                      <span>{project.title}</span>
                      <ArrowUpRight className="w-4 h-4 text-gray-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </h3>
                    <p className="font-mono text-xs text-gray-500 mb-3">{project.subtitle}</p>
                    <p className="text-gray-400 text-xs leading-relaxed line-clamp-3 mb-6 font-sans">
                      {project.description}
                    </p>

                    <div className="grid grid-cols-3 gap-2 py-3 px-3 rounded-xl bg-[#161616] border border-[#222222] font-mono text-[10px]">
                      {project.metrics.map((m, i) => (
                        <div key={i} className="text-center">
                          <span className="block font-bold text-white text-xs">{m.value}</span>
                          <span className="text-gray-500 truncate block">{m.label.split(' ')[0]}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenModal(project);
                    }}
                    className="w-full py-2.5 rounded-xl bg-[#181818] hover:bg-[#222222] border border-[#262626] font-mono text-xs font-semibold text-gray-300 flex items-center justify-center gap-2 transition-colors"
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>View Architecture Specs</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
