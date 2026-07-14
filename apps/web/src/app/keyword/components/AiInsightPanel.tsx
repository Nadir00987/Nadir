'use client';
import { useEffect, useRef, useState } from 'react';
import { Card } from '@/components/ui/Card';
export function AiInsightPanel({ term, opp }: { term: string; opp: number }) {
  const [text, setText] = useState('');
  const ref = useRef<EventSource | null>(null);
  useEffect(() => {
    ref.current = new EventSource(`/api/ai/seo-stream?q=${encodeURIComponent(term)}`);
    ref.current.onmessage = e => setText(t => t + e.data);
    return () => ref.current?.close();
  }, [term]);
  return (
    <Card className="p-4">
      <h3 className="font-semibold mb-2">AI SEO Insights</h3>
      <p className="text-sm text-slate-muted whitespace-pre-wrap">{text || `Analyzing "${term}" (opp ${opp})…`}</p>
    </Card>
  );
}