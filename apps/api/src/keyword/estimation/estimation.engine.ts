const HIGH_INTENT = ['buy','custom','personalized','gift','order','shop','premium','handmade','set','bundle','wedding','birthday'];
const LOW_INTENT  = ['idea','diy','tutorial','how','free','inspiration','pattern','meaning'];

export class IntentClassifier {
  static classify(term: string): { score: number; type: 'transactional' | 'commercial' | 'informational' } {
    const t = term.toLowerCase();
    let score = 0.5;
    if (HIGH_INTENT.some(w => t.includes(w))) score += 0.3;
    if (LOW_INTENT.some(w => t.includes(w))) score -= 0.3;
    if (/\b(best|top|review)\b/.test(t)) score += 0.1;
    score = Math.max(0, Math.min(1, Math.round(score * 100) / 100));
    const type = score > 0.66 ? 'transactional' : score > 0.33 ? 'commercial' : 'informational';
    return { score, type };
  }
}

export class VolumeEstimator {
  static estimate(p: { categoryBaseline: number; googleTrend: number; listingCount: number; seasonalIndex: number }): number {
    const trendFactor = p.googleTrend / 50;
    const supplyFactor = Math.log10(Math.max(p.listingCount, 1)) / 3;
    const raw = p.categoryBaseline * trendFactor * (0.6 + 0.4 * supplyFactor);
    return Math.max(0, Math.round((raw * p.seasonalIndex) / 100));
  }
}

export class CompetitionEstimator {
  static score(p: { listingCount: number; avgTopReviews: number; top10ShopShare: number; avgTitleScore: number }): number {
    const supply = Math.min(40, (Math.log10(Math.max(p.listingCount, 1)) / 4) * 40);
    const authority = Math.min(30, (Math.log10(p.avgTopReviews + 1) / 4) * 30);
    const concentration = p.top10ShopShare * 20;
    const quality = (p.avgTitleScore / 100) * 10;
    return Math.min(100, Math.round(supply + authority + concentration + quality));
  }
}

export class DemandEstimator {
  static score(volume: number, growthRate: number, intent: number): number {
    const volNorm = Math.min(70, (Math.log10(volume + 1) / 4) * 70);
    const growthNorm = Math.max(-15, Math.min(15, growthRate / 2));
    const intentNorm = (intent - 0.5) * 30;
    return Math.min(100, Math.max(0, Math.round(volNorm + growthNorm + intentNorm)));
  }
}

export class DifficultyEstimator {
  static score(p: { avgTopReviews: number; avgTitleScore: number; avgDomainAgeDays: number }): number {
    const auth = Math.min(50, (Math.log10(p.avgTopReviews + 1) / 4) * 50);
    const quality = (p.avgTitleScore / 100) * 30;
    const age = Math.min(20, (Math.log10(p.avgDomainAgeDays + 1) / 3) * 20);
    return Math.min(100, Math.round(auth + quality + age));
  }
}

export class OpportunityEstimator {
  static score(demand: number, comp: number, intent: number, difficulty: number): number {
    const raw = (demand * (1 - comp / 100) * (0.5 + intent)) / (1 + difficulty / 50) * 100;
    return Math.min(100, Math.max(0, Math.round(raw)));
  }
}

export class SeasonalityModel {
  static compute(monthly: number[]): { index: Record<number, number>; peakMonth: number; bestTime: string } {
    const avg = monthly.reduce((a, b) => a + b, 0) / 12 || 1;
    const index: Record<number, number> = {};
    let peakMonth = 1, peakVal = -Infinity;
    monthly.forEach((v, i) => {
      const idx = Math.round((v / avg) * 100);
      index[i + 1] = idx;
      if (idx > peakVal) { peakVal = idx; peakMonth = i + 1; }
    });
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    return { index, peakMonth, bestTime: months[peakMonth - 1] };
  }
}

export class QualityEstimator {
  static score(p: { ctr: number; intent: number; demand: number; difficulty: number }): number {
    const trafficQ = Math.min(40, p.ctr * 200);
    const commIntent = p.intent * 30;
    const demandQ = (p.demand / 100) * 20;
    const ease = (1 - p.difficulty / 100) * 10;
    return Math.min(100, Math.round(trafficQ + commIntent + demandQ + ease));
  }
}