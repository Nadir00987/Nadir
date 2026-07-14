import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';
import { RedisService } from '../common/redis.service';
import * as Est from './estimation/estimation.engine';
import { KeywordGenerator } from './estimation/keyword-generator';
import { KeywordClusterer } from './estimation/keyword-cluster';

@Injectable()
export class KeywordService {
  constructor(private prisma: PrismaService, private redis: RedisService) {}

  private clip(v: number) { return Math.min(100, Math.max(0, v)); }

  async research(term: string) {
    const key = `kw:${term.toLowerCase()}`;
    const cached = await this.redis.get(key);
    if (cached) return JSON.parse(cached);

    let kw = await this.prisma.keyword.findUnique({ where: { term: term.toLowerCase() } });
    if (!kw) kw = await this.computeAndStore(term);

    const enriched = await this.enrich(kw);
    await this.redis.set(key, JSON.stringify(enriched), 3600);
    return enriched;
  }

  private async computeAndStore(term: string) {
    const listings = await this.prisma.listing.findMany({
      where: { title: { contains: term, mode: 'insensitive' } },
      orderBy: { estSales: 'desc' }, take: 100,
    });
    const listingCount = Math.max(1, listings.length);
    const avgPrice = listings.length ? listings.reduce((a, l) => a + l.price, 0) / listings.length : 15;
    const avgReviews = listings.length ? listings.reduce((a, l) => a + l.reviewCount, 0) / listings.length : 50;
    const avgFavs = listings.length ? listings.reduce((a, l) => a + l.favCount, 0) / listings.length : 30;
    const avgSales = listings.length ? listings.reduce((a, l) => a + l.estSales, 0) / listings.length : 10;
    const avgTitleScore = 72;
    const top10Share = 0.35;
    const googleTrend = 55;
    const seasonalMonthly = Array.from({ length: 12 }, (_, i) => 80 + Math.round(40 * Math.sin((i - 3) / 2)));

    const intent = Est.IntentClassifier.classify(term);
    const searchVolume = Est.VolumeEstimator.estimate({ categoryBaseline: 5000, googleTrend, listingCount, seasonalIndex: 100 });
    const comp = Est.CompetitionEstimator.score({ listingCount, avgTopReviews: avgReviews, top10ShopShare: top10Share, avgTitleScore });
    const demand = Est.DemandEstimator.score(searchVolume, 12, intent.score);
    const difficulty = Est.DifficultyEstimator.score({ avgTopReviews: avgReviews, avgTitleScore, avgDomainAgeDays: 800 });
    const opp = Est.OpportunityEstimator.score(demand, comp, intent.score, difficulty);
    const ctr = 0.12 + (intent.score - 0.5) * 0.1;
    const clicks = searchVolume * ctr;
    const seas = Est.SeasonalityModel.compute(seasonalMonthly);
    const quality = Est.QualityEstimator.score({ ctr, intent: intent.score, demand, difficulty });
    const estTraffic = searchVolume * ctr * 0.4;
    const estConv = 0.02 + intent.score * 0.04;
    const estRev = estTraffic * estConv * avgPrice;
    const longTail = KeywordGenerator.longTail(term);
    const question = KeywordGenerator.question(term);
    const semantic = KeywordGenerator.semantic(term);
    const cluster = KeywordClusterer.cluster([term, ...longTail.slice(0, 5)]);
    const tagsUsed = this.aggregateTags(listings);
    const titlesUsed = listings.slice(0, 10).map(l => l.title);

    return this.prisma.keyword.create({
      data: {
        term: term.toLowerCase(),
        normalizedTerm: term.toLowerCase().replace(/[^a-z0-9 ]/g, ''),
        searchVolume, estSearches: searchVolume, clicks, ctr,
        demandScore: demand, compScore: comp, oppScore: opp, difficulty,
        buyerIntent: intent.score, intentType: intent.type,
        avgPrice, avgReviews, avgFavorites: avgFavs, avgSales,
        seasonality: seas.index, googleTrend: { index: seasonalMonthly },
        trend7d: 5, trend30d: 12, trend90d: 8, growthRate: 12,
        related: semantic, longTail, questionKw: question, semanticKw: semantic,
        clusters: cluster.assignment, topListings: listings.slice(0, 10),
        topShops: [], tagsUsed, titlesUsed,
        qualityScore: quality, trafficPotential: estTraffic,
        commercialIntentScore: intent.score * 100, bestTimeToTarget: seas.bestTime,
        estTraffic, estRevenuePotential: estRev, estConversion: estConv,
        contentGap: { missingTags: this.findGap(tagsUsed), weakTitles: 3 },
        confidence: { searchVolume: 'estimated', compScore: 'estimated', avgPrice: 'measured' },
      },
    });
  }

  private aggregateTags(listings: any[]): Record<string, number> {
    const freq: Record<string, number> = {};
    listings.forEach(l => (l.tags || []).forEach((t: string) => (freq[t] = (freq[t] || 0) + 1)));
    return Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0, 20).reduce((o, [k, v]) => ({ ...o, [k]: v }), {});
  }

  private findGap(tags: Record<string, number>): string[] {
    const common = ['handmade', 'personalized', 'gift', 'custom'];
    return common.filter(c => !Object.keys(tags).some(t => t.includes(c)));
  }

  private async enrich(kw: any) {
    return {
      ...kw,
      charts: {
        searchTrend: this.buildTrend(kw),
        seasonality: Object.entries(kw.seasonality).map(([m, v]) => ({ month: m, index: v })),
        competition: { score: kw.compScore, breakdown: { supply: 40, authority: 30, concentration: 20, quality: 10 } },
      },
      aiPromptContext: `Keyword ${kw.term} has oppScore ${kw.oppScore}, demand ${kw.demandScore}, competition ${kw.compScore}.`,
    };
  }

  private buildTrend(kw: any) {
    return Array.from({ length: 12 }, (_, i) => ({
      month: i + 1,
      etsy: Math.round(kw.searchVolume * ((kw.seasonality[i + 1] || 100) / 100)),
      google: (kw.googleTrend as any).index?.[i] ?? 50,
    }));
  }

  async gap(seed: string) {
    const kw = await this.prisma.keyword.findUnique({ where: { term: seed } });
    if (!kw) throw new NotFoundException();
    return kw.contentGap;
  }

  async bulk(terms: string[]) {
    return Promise.all(terms.map(t => this.research(t)));
  }
}