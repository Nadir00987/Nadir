import { Injectable } from '@nestjs/common';
import Redis from 'ioredis';
@Injectable()
export class RedisService {
  private client: Redis;
  constructor() { this.client = new Redis(process.env.REDIS_URL); }
  get = (k: string) => this.client.get(k);
  set = (k: string, v: string, ex?: number) => this.client.set(k, v, 'EX', ex ?? 3600);
  del = (k: string) => this.client.del(k);
}