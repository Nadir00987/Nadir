import { Test } from '@nestjs/testing';
import { KeywordService } from './keyword.service';
import { PrismaService } from '../common/prisma.service';
import { RedisService } from '../common/redis.service';
import { OpportunityEstimator } from './estimation/estimation.engine';

describe('KeywordService', () => {
  let svc: KeywordService;
  const prismaMock = { keyword: { findUnique: jest.fn(), create: jest.fn(), findMany: jest.fn() }, listing: { findMany: jest.fn() } };
  const redisMock = { get: jest.fn(() => null), set: jest.fn() };

  beforeEach(async () => {
    const mod = await Test.createTestingModule({
      providers: [{ provide: PrismaService, useValue: prismaMock }, { provide: RedisService, useValue: redisMock }, KeywordService],
    }).compile();
    svc = mod.get(KeywordService);
  });

  it('research returns cached when present', async () => {
    redisMock.get.mockResolvedValueOnce(JSON.stringify({ term: 'mug', oppScore: 80 }));
    const res = await svc.research('mug');
    expect(res.oppScore).toBe(80);
  });

  it('opportunity formula clamps 0-100', () => {
    expect(OpportunityEstimator.score(100, 100, 1, 100)).toBeLessThanOrEqual(100);
    expect(OpportunityEstimator.score(0, 0, 0, 0)).toBeGreaterThanOrEqual(0);
  });
});