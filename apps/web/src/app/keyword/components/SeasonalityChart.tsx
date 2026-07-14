'use client';
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer } from 'recharts';
export function SeasonalityChart({ data }: { data: { month: string; index: number }[] }) {
  return (
    <div className="h-64">
      <ResponsiveContainer>
        <RadarChart data={data}>
          <PolarGrid />
          <PolarAngleAxis dataKey="month" />
          <Radar dataKey="index" stroke="#F59E0B" fill="#F59E0B" fillOpacity={0.4} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}