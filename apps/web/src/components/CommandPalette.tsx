'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.metaKey && e.key === 'k') setOpen(o => !o); };
    window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h);
  }, []);
  if (!open) return null;
  return (
    <div className="fixed inset-0 bg-black/30 z-50 flex items-start justify-center pt-32" onClick={() => setOpen(false)}>
      <input autoFocus placeholder="Search keywords, shops, tools…"
        className="w-1/2 bg-card border border-border rounded-xl p-4 shadow-card outline-none"
        onKeyDown={e => { if (e.key === 'Enter') { router.push('/keyword?q=' + e.currentTarget.value); setOpen(false); } }} />
    </div>
  );
}