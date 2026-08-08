'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layout, Server, Database, Cloud, Terminal, CheckCircle2 } from 'lucide-react';
import { SKILL_CATEGORIES } from '@/data/portfolioData';
import { soundEngine } from '@/lib/soundEngine';

const CATEGORY_ICONS: Record<string, React.ElementType> = {
  Layout,
  Server,
  Database,
  Cloud,
};

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const handleSelectCategory = (id: string) => {
    soundEngine.playToggle();
    setActiveCategory(id);
  };

  const filteredCategories =
    activeCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeCategory);

  return (
    <section id="skills" className="relative py-28 px-4 sm:px-8 bg-minimal-grid">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#121212] border border-[#222222] text-gray-400 font-mono text-xs mb-4">
            <Terminal className="w-3.5 h-3.5 text-gray-400" />
            <span>TECHNICAL CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Skills & <span className="text-minimal-gradient">Architecture Matrix</span>
          </h2>
          <p className="text-gray-400 font-sans max-w-2xl text-sm sm:text-base">
            Engineered capabilities across modern web platforms, distributed databases, cloud orchestration, and edge execution.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          <button

            onClick={() => handleSelectCategory('all')}
            className={`px-4 py-2 rounded-xl font-mono text-xs transition-all ${activeCategory === 'all'
                ? 'bg-white text-black font-semibold shadow-md'
                : 'bg-[#121212] text-gray-400 hover:text-white border border-[#222222]'
              }`}
          >
            All Disciplines
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}

              onClick={() => handleSelectCategory(cat.id)}
              className={`px-4 py-2 rounded-xl font-mono text-xs transition-all ${activeCategory === cat.id
                  ? 'bg-white text-black font-semibold shadow-md'
                  : 'bg-[#121212] text-gray-400 hover:text-white border border-[#222222]'
                }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Bento Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {filteredCategories.map((category) => {
              const Icon = CATEGORY_ICONS[category.iconName] || Layout;
              return (
                <div
                  key={category.id}

                  className="minimal-card p-6 sm:p-8 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2.5 rounded-xl bg-[#181818] border border-[#262626] text-white">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-white">{category.title}</h3>
                        <p className="font-mono text-xs text-gray-500">{category.description}</p>
                      </div>
                    </div>

                    <div className="space-y-4 mt-6">
                      {category.skills.map((skill, i) => (
                        <div key={i} className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs font-mono">
                            <span className="text-gray-200 flex items-center gap-2">
                              {skill.isPrimary && (
                                <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                              )}
                              {skill.name}
                            </span>
                            <span className="text-gray-500">{skill.experience}</span>
                          </div>
                          <div className="w-full h-1.5 rounded-full bg-[#1A1A1A] overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.8, delay: i * 0.04 }}
                              className="h-full rounded-full bg-white"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
