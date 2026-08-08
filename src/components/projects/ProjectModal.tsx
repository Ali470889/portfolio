'use client';

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, CheckCircle, Zap, Layers } from 'lucide-react';
import { Project } from '@/types/portfolio';
import { modalVariants } from '@/animations/variants';
import { GithubIcon } from '@/components/ui/SocialIcons';
import { soundEngine } from '@/lib/soundEngine';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (project) {
      const originalHtmlOverflow = document.documentElement.style.overflow;
      const originalBodyOverflow = document.body.style.overflow;

      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';

      return () => {
        document.documentElement.style.overflow = originalHtmlOverflow;
        document.body.style.overflow = originalBodyOverflow;
      };
    }
  }, [project]);

  if (!project) return null;

  const handleClose = () => {
    soundEngine.playClick();
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-20 flex items-center justify-center p-4 sm:p-6 overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-xl z-20"
        />

        <motion.div
          variants={modalVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="relative z-20 w-full max-w-4xl max-h-[85vh] sm:max-h-[90vh] flex flex-col min-h-0 rounded-2xl bg-[#121212] border border-[#262626] shadow-2xl overflow-hidden"
        >
          <button
            onClick={handleClose}
            className="absolute top-5 right-5 z-20 p-2 rounded-xl bg-[#1C1C1C]/80 hover:bg-[#252525] border border-[#2E2E2E] text-gray-400 hover:text-white backdrop-blur-md transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-6 sm:p-8 custom-scrollbar"
            onWheel={(e) => e.stopPropagation()}
          >
            <div className="mb-6 pr-8">
              <span className="inline-block px-3 py-1 rounded-full bg-[#1A1A1A] border border-[#2E2E2E] text-gray-300 font-mono text-xs mb-2">
                {project.category}
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white mb-1.5">
                {project.title}
              </h2>
              <p className="font-mono text-sm text-gray-400">{project.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              {project.metrics.map((m, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-[#161616] border border-[#222222]">
                  <span className="block text-2xl font-bold font-mono text-white">{m.value}</span>
                  <span className="text-xs font-mono text-gray-500">{m.label}</span>
                </div>
              ))}
            </div>

            <div className="space-y-6 mb-8 text-sm font-sans">
              <div className="p-5 rounded-xl bg-[#181818] border border-[#262626]">
                <h3 className="font-mono text-xs text-gray-300 uppercase font-semibold mb-2 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-yellow-400" /> Problem Statement
                </h3>
                <p className="text-gray-400 leading-relaxed">{project.problem}</p>
              </div>

              <div className="p-5 rounded-xl bg-[#181818] border border-[#262626]">
                <h3 className="font-mono text-xs text-gray-300 uppercase font-semibold mb-2 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400" /> Engineered Solution
                </h3>
                <p className="text-gray-400 leading-relaxed">{project.solution}</p>
              </div>
            </div>

            <div className="mb-8">
              <h3 className="font-mono text-sm font-semibold text-white mb-3 flex items-center gap-2">
                <Layers className="w-4 h-4 text-gray-400" /> Architectural Breakdown
              </h3>
              <ul className="space-y-2 font-sans text-sm text-gray-300">
                {project.architectureDetails.map((detail, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-white mt-2 shrink-0" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-8">
              <h4 className="font-mono text-xs text-gray-500 mb-2">Technologies Used</h4>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((t) => (
                  <span key={t} className="px-3 py-1 rounded-lg bg-[#181818] border border-[#262626] font-mono text-xs text-gray-300">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4 pt-4 border-t border-[#222222]">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundEngine.playClick()}
                  className="px-5 py-2.5 rounded-xl bg-white text-black hover:bg-gray-200 font-mono text-xs font-semibold flex items-center gap-2 transition-colors"
                >
                  <span>Live System Demo</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundEngine.playClick()}
                  className="px-5 py-2.5 rounded-xl bg-[#161616] hover:bg-[#202020] border border-[#262626] text-white font-mono text-xs font-semibold flex items-center gap-2 transition-colors"
                >
                  <span>Repository</span>
                  <GithubIcon className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
