'use client';
import { useState } from 'react';
import { useKeyword } from './useKeyword';
import { MetricsGrid } from './components/MetricsGrid';
import { TrendChart } from './components/TrendChart';
import { SeasonalityChart } from './components/SeasonalityChart';
import { RelatedTable } from './components/RelatedTable';
import { AiInsightPanel } from './components/AiInsightPanel';
import { Card } from '@/components/ui/Card';
import { exportCsv } from '@/lib/export';

export default function KeywordPage() {
  const [q, setQ] = useState('');
  const [submitted, setSubmitted] = useState<string | undefined>();
  const { data, isLoading } = useKeyword(submitted);

  const seasonData = data ? Object.entries(data.seasonality).map(([m, v]) => ({ month: m, index: v as number })) : [];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex gap-2">
        <input
          value={q} onChange={e => setQ(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && setSubmitted(q)}
          placeholder="Research a keyword (e.g. personalized mug)"
          className="flex-1 border border-border rounded-xl px-4 py-3 outline-none focus:border-primary bg-card"
        />
        <button onClick={() => setSubmitted(q)} className="bg-primary text-white px-6 rounded-xl font-medium hover:bg-primary-deep transition-colors">
          Research
        </button>
      </div>

      {isLoading && <div className="animate-pulse text-slate-muted">Computing intelligence…</div>}

      {data && (
        <>
          <MetricsGrid data={data} />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-5"><h3 className="font-semibold mb-3">Search Trend (Etsy vs Google)</h3><TrendChart data={data.charts.searchTrend} /></Card>
            <Card className="p-5"><h3 className="font-semibold mb-3">Seasonality (Peak: {data.bestTimeToTarget})</h3><SeasonalityChart data={seasonData} /></Card>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2"><RelatedTable terms={[...data.longTail, ...data.questionKw]} /></div>
            <AiInsightPanel term={data.term} opp={data.oppScore} />
          </div>
          <div className="flex gap-2">
            <button onClick={() => exportCsv('etsisy-keyword.csv', [data])} className="text-sm border border-border rounded-lg px-3 py-2 hover:bg-bg">Export CSV</button>
            <button className="text-sm border border-border rounded-lg px-3 py-2 hover:bg-bg">Save to Favorites</button>
          </div>
        </>
      )}
    </div>
  );
}