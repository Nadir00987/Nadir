import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export function MetricsGrid({ data }: { data: any }) {
  const items = [
    { label: 'Opportunity', value: data.oppScore, color: 'text-accent', conf: data.confidence?.compScore },
    { label: 'Search Volume', value: data.searchVolume?.toLocaleString(), color: 'text-primary', conf: data.confidence?.searchVolume },
    { label: 'Demand', value: data.demandScore, color: 'text-primary' },
    { label: 'Competition', value: data.compScore, color: 'text-accent-warm' },
    { label: 'Difficulty', value: data.difficulty, color: 'text-danger' },
    { label: 'Buyer Intent', value: `${Math.round(data.buyerIntent * 100)}%`, color: 'text-accent' },
    { label: 'Est. Traffic', value: Math.round(data.estTraffic), color: 'text-primary' },
    { label: 'Rev. Potential', value: `$${Math.round(data.estRevenuePotential)}`, color: 'text-accent' },
  ];
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {items.map(i => (
        <Card key={i.label} className="p-4">
          <p className="text-xs text-slate-muted">{i.label}</p>
          <p className={`text-2xl font-bold ${i.color}`}>{i.value}</p>
          {i.conf && <Badge variant="soft">{i.conf}</Badge>}
        </Card>
      ))}
    </div>
  );
}