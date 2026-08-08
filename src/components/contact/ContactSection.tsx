'use client';

import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Mail, Send, Copy, Check, Terminal, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '@/data/portfolioData';
import { GithubIcon, LinkedinIcon, TwitterIcon } from '@/components/ui/SocialIcons';
import { soundEngine } from '@/lib/soundEngine';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    projectScope: 'System Architecture Audit',
  });

  const handleCopyEmail = () => {
    soundEngine.playClick();
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundEngine.playSuccess();
    setSubmitted(true);

    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#FFFFFF', '#3B82F6', '#888888'],
    });

    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
        projectScope: 'System Architecture Audit',
      });
    }, 4000);
  };

  return (
    <section id="contact" className="relative py-28 px-4 sm:px-8 bg-minimal-grid overflow-hidden">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#121212] border border-[#222222] text-gray-400 font-mono text-xs mb-4">
            <Terminal className="w-3.5 h-3.5 text-gray-400" />
            <span>COMMUNICATION CHANNEL</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Let's Build Something <span className="text-minimal-gradient">Remarkable Together.</span>
          </h2>
          <p className="text-gray-400 font-sans max-w-2xl text-sm sm:text-base">
            Whether you need a high-throughput system architecture audit, full-stack platform modernization, or lead technical execution.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left Panel */}
          <div className="lg:col-span-2 space-y-6">
            <div className="minimal-card p-8 flex flex-col justify-between h-full">
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Direct Channel</h3>
                <p className="text-gray-400 text-xs font-sans mb-6">
                  Fastest turnaround time is via email. Responses guaranteed within 24 hours.
                </p>

                <div className="mb-8">
                  <span className="block font-mono text-[10px] text-gray-500 uppercase mb-2">
                    Primary Email
                  </span>
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-[#080808] border border-[#222222]">
                    <Mail className="w-4 h-4 text-gray-400 shrink-0" />
                    <span className="font-mono text-xs text-gray-200 truncate flex-1">
                      {PERSONAL_INFO.email}
                    </span>
                    <button
                      onClick={handleCopyEmail}

                      className="p-1.5 rounded-lg bg-[#181818] hover:bg-[#252525] text-gray-400 hover:text-white transition-colors"
                      title="Copy Email"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#161616] border border-[#222222] mb-8">
                  <div className="flex items-center gap-2 font-mono text-xs text-white mb-1">
                    <Sparkles className="w-4 h-4 text-yellow-400" />
                    <span>Current Capacity</span>
                  </div>
                  <p className="text-xs text-gray-400 font-sans">
                    Accepting Q3/Q4 engineering consulting & advisory projects.
                  </p>
                </div>
              </div>

              <div>
                <span className="block font-mono text-[10px] text-gray-500 uppercase mb-3">
                  Connect Across Platforms
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"

                    onClick={() => soundEngine.playClick()}
                    className="p-3 rounded-xl bg-[#161616] border border-[#222222] text-gray-400 hover:text-white hover:border-[#333333] transition-all flex items-center justify-center"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"

                    onClick={() => soundEngine.playClick()}
                    className="p-3 rounded-xl bg-[#161616] border border-[#222222] text-gray-400 hover:text-white hover:border-[#333333] transition-all flex items-center justify-center"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={PERSONAL_INFO.twitter}
                    target="_blank"
                    rel="noopener noreferrer"

                    onClick={() => soundEngine.playClick()}
                    className="p-3 rounded-xl bg-[#161616] border border-[#222222] text-gray-400 hover:text-white hover:border-[#333333] transition-all flex items-center justify-center"
                  >
                    <TwitterIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="lg:col-span-3">
            <div className="minimal-card p-8 sm:p-10">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-mono text-xs text-gray-300 mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}

                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Elon Musk"
                      className="w-full px-4 py-3 rounded-xl bg-[#080808] border border-[#222222] focus:border-white focus:outline-none text-sm text-white font-sans placeholder-gray-600 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-xs text-gray-300 mb-2">
                      Your Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}

                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="elon@x.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#080808] border border-[#222222] focus:border-white focus:outline-none text-sm text-white font-sans placeholder-gray-600 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-xs text-gray-300 mb-2">
                    Engagement Scope
                  </label>
                  <select
                    value={formData.projectScope}
                    onChange={(e) => setFormData({ ...formData, projectScope: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#080808] border border-[#222222] focus:border-white focus:outline-none text-sm text-white font-sans transition-colors"
                  >
                    <option>System Architecture Audit</option>
                    <option>Full Stack Web Application</option>
                    <option>Cloud & Performance Tuning</option>
                    <option>Lead Technical Advisory</option>
                  </select>
                </div>

                <div>
                  <label className="block font-mono text-xs text-gray-300 mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.subject}

                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="High-Throughput Edge Infrastructure Project"
                    className="w-full px-4 py-3 rounded-xl bg-[#080808] border border-[#222222] focus:border-white focus:outline-none text-sm text-white font-sans placeholder-gray-600 transition-colors"
                  />
                </div>

                <div>
                  <label className="block font-mono text-xs text-gray-300 mb-2">
                    Project Specifications & Goals *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}

                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your current system bottlenecks, target scale, timeline, and goals..."
                    className="w-full px-4 py-3 rounded-xl bg-[#080808] border border-[#222222] focus:border-white focus:outline-none text-sm text-white font-sans placeholder-gray-600 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitted}

                  className="w-full py-4 rounded-xl bg-white hover:bg-gray-200 text-black font-mono text-sm font-semibold flex items-center justify-center gap-2 shadow-xl transition-all active:scale-95"
                >
                  {submitted ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span>Transmission Dispatched!</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Transmit Message</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
