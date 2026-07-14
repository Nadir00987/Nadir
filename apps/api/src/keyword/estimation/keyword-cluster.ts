export interface ClusterResult { clusters: { name: string; terms: string[] }[]; assignment: Record<string, number>; }

export class KeywordClusterer {
  static cluster(terms: string[]): ClusterResult {
    const buckets: Record<string, string[]> = {};
    const assignment: Record<string, number> = {};
    terms.forEach(t => {
      const token = t.split(' ').sort()[0] || t;
      if (!buckets[token]) buckets[token] = [];
      buckets[token].push(t);
    });
    const clusters = Object.entries(buckets).map(([name, ts], i) => {
      ts.forEach(t => (assignment[t] = i));
      return { name, terms: ts };
    });
    return { clusters, assignment };
  }
}