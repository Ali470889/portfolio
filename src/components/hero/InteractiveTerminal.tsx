'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Terminal as TerminalIcon, Volume2, Play, CornerDownLeft } from 'lucide-react';
import { soundEngine } from '@/lib/soundEngine';

interface LogEntry {
  command?: string;
  output: string;
  type?: 'info' | 'success' | 'error' | 'system';
}

const COMMAND_CHIPS = ['help', 'arch', 'skills', 'projects', 'sound-test', 'clear'];

export function InteractiveTerminal() {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<LogEntry[]>([
    {
      output: 'Vance Arch OS v4.2.0 (x86_64-apple-darwin23.0)',
      type: 'system',
    },
    {
      output: 'Type "help" or click any action chip below to inspect system specs.',
      type: 'info',
    },
  ]);

  const outputContainerRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (outputContainerRef.current) {
      outputContainerRef.current.scrollTo({
        top: outputContainerRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [history]);

  const executeCommand = (cmdStr: string) => {
    const cmd = cmdStr.trim().toLowerCase();
    soundEngine.playClick();

    if (!cmd) return;

    const newHistory: LogEntry[] = [...history, { command: cmdStr, output: '' }];

    switch (cmd) {
      case 'help':
        newHistory[newHistory.length - 1].output =
          'Available commands:\n  • arch       - System architecture principles\n  • skills     - Core engineering stack\n  • projects   - Key production case studies\n  • sound-test - Play Web Audio synthesizer test\n  • clear      - Reset terminal output';
        newHistory[newHistory.length - 1].type = 'info';
        break;

      case 'arch':
        newHistory[newHistory.length - 1].output =
          'ARCHITECTURE SPECS:\n  [1] Blast Radius Isolation\n  [2] Sub-50ms Global TTFB Latency Budget\n  [3] Event-driven Microservices (Kafka / Go / Redis)\n  [4] Zero-Trust Edge Wasm Verification';
        newHistory[newHistory.length - 1].type = 'success';
        break;

      case 'skills':
        newHistory[newHistory.length - 1].output =
          'ENGINEERING MATRIX:\n  • Languages: TypeScript, Go, Python, Rust, SQL\n  • Runtimes: Node.js, Bun, Cloudflare Workers, Docker, K8s\n  • Storage: PostgreSQL, Redis, ClickHouse, Pinecone';
        newHistory[newHistory.length - 1].type = 'success';
        break;

      case 'projects':
        newHistory[newHistory.length - 1].output =
          'PRODUCTION SYSTEMS:\n  [1] Hyperion Edge Platform (52,000 RPS)\n  [2] Nexus Realtime Telemetry (1.2M events/min)\n  [3] Cortex Vector Engine (4.5M docs indexed)';
        newHistory[newHistory.length - 1].type = 'success';
        break;

      case 'sound-test':
        soundEngine.playSuccess();
        newHistory[newHistory.length - 1].output =
          '♪ Synthesized 4-Tone Web Audio Chime Triggered!';
        newHistory[newHistory.length - 1].type = 'success';
        break;

      case 'clear':
        setHistory([]);
        setInput('');
        return;

      default:
        newHistory[newHistory.length - 1].output = `Command not recognized: "${cmd}". Type "help" for options.`;
        newHistory[newHistory.length - 1].type = 'error';
        break;
    }

    setHistory(newHistory);
    setInput('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeCommand(input);
  };

  return (
    <div className="w-full max-w-3xl mx-auto rounded-2xl bg-[#121212] border border-[#222222] overflow-hidden shadow-2xl">
      {/* Terminal Window Bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#181818] border-b border-[#222222]">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
          <span className="ml-2 font-mono text-xs text-gray-400 flex items-center gap-1.5">
            <TerminalIcon className="w-3.5 h-3.5 text-gray-500" /> vance@arch-studio:~
          </span>
        </div>
        <div className="flex items-center gap-2 font-mono text-[11px] text-gray-500">
          <Volume2 className="w-3.5 h-3.5 text-blue-400" /> Audio Synthesizer Ready
        </div>
      </div>

      {/* Output Console */}
      <div
        ref={outputContainerRef}
        className="p-4 sm:p-6 font-mono text-xs sm:text-sm space-y-3 min-h-[220px] max-h-[320px] overflow-y-auto no-scrollbar bg-[#0C0C0C]"
      >
        {history.map((item, idx) => (
          <div key={idx} className="space-y-1">
            {item.command && (
              <div className="flex items-center gap-2 text-gray-400">
                <span className="text-emerald-400">vance@arch-studio:~$</span>
                <span className="text-white font-semibold">{item.command}</span>
              </div>
            )}
            <pre
              className={`whitespace-pre-wrap font-mono text-xs leading-relaxed ${item.type === 'success'
                  ? 'text-emerald-400'
                  : item.type === 'error'
                    ? 'text-red-400'
                    : item.type === 'system'
                      ? 'text-blue-400 font-bold'
                      : 'text-gray-300'
                }`}
            >
              {item.output}
            </pre>
          </div>
        ))}
      </div>

      {/* Action Chips */}
      <div className="px-4 py-2.5 bg-[#141414] border-t border-[#222222] flex flex-wrap items-center gap-1.5">
        <span className="font-mono text-[10px] text-gray-500 uppercase mr-1">Quick Action:</span>
        {COMMAND_CHIPS.map((chip) => (
          <button
            key={chip}

            onClick={() => executeCommand(chip)}
            className="px-2.5 py-1 rounded-md bg-[#1C1C1C] hover:bg-[#252525] border border-[#2A2A2A] text-gray-300 font-mono text-[11px] transition-colors flex items-center gap-1 active:scale-95"
          >
            <Play className="w-2.5 h-2.5 text-blue-400" />
            {chip}
          </button>
        ))}
      </div>

      {/* Input prompt */}
      <form onSubmit={handleSubmit} className="flex items-center px-4 py-3 bg-[#121212] border-t border-[#222222]">
        <span className="font-mono text-xs text-emerald-400 mr-2 shrink-0">$</span>
        <input
          type="text"
          value={input}

          onChange={(e) => setInput(e.target.value)}
          placeholder="Type command ('help', 'projects', 'sound-test')..."
          className="w-full bg-transparent font-mono text-xs sm:text-sm text-white focus:outline-none placeholder-gray-600"
        />
        <button type="submit" className="p-1 rounded text-gray-500 hover:text-white">
          <CornerDownLeft className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
