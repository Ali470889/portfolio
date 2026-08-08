'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface GlowBorderProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
}

export function GlowBorder({ children, className = '', ...props }: GlowBorderProps) {
  return (
    <div className={cn('relative group p-[1px] rounded-2xl overflow-hidden', className)} {...props}>
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 opacity-20 group-hover:opacity-100 blur-sm transition-opacity duration-500" />
      <div className="relative z-10 w-full h-full rounded-2xl bg-[#0A0A0C]">
        {children}
      </div>
    </div>
  );
}
