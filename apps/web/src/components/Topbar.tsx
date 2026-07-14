'use client';
import { Command } from 'lucide-react';
export function Topbar() {
  return (
    <header className="h-14 border-b border-border bg-card flex items-center justify-between px-6">
      <div className="text-sm text-slate-muted">Smarter Etsy Research. Better Decisions. Higher Sales.</div>
      <button className="flex items-center gap-2 text-xs text-slate-muted border border-border rounded-md px-2 py-1 hover:bg-bg">
        <Command size={14} /> K
      </button>
    </header>
  );
}