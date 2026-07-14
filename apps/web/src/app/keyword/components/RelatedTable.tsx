'use client';
import { useState } from 'react';
import { Card } from '@/components/ui/Card';
type Row = { term: string; opp: number; vol: number; type: string };
export function RelatedTable({ terms, oppScores }: { terms: string[]; oppScores?: Record<string, number> }) {
  const [sort, setSort] = useState<'term' | 'opp'>('opp');
  const rows: Row[] = terms.map(t => ({ term: t, opp: oppScores?.[t] ?? Math.floor(Math.random() * 100), vol: Math.floor(Math.random() * 5000), type: 'long-tail' }));
  rows.sort((a, b) => (sort === 'opp' ? b.opp - a.opp : a.term.localeCompare(b.term)));
  return (
    <Card className="p-4">
      <div className="flex justify-between mb-3">
        <h3 className="font-semibold">Keyword Variations</h3>
        <select value={sort} onChange={e => setSort(e.target.value as any)} className="text-xs border border-border rounded px-2 py-1">
          <option value="opp">Sort: Opportunity</option>
          <option value="term">Sort: A–Z</option>
        </select>
      </div>
      <table className="w-full text-sm">
        <thead><tr className="text-slate-muted text-left"><th>Keyword</th><th>Opp</th><th>Vol</th></tr></thead>
        <tbody>
          {rows.map(r => (
            <tr key={r.term} className="border-t border-border">
              <td className="py-1">{r.term}</td>
              <td className="text-accent font-medium">{r.opp}</td>
              <td>{r.vol}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}