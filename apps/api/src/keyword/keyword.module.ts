import { Module } from '@nestjs/common';
import { KeywordService } from './keyword.service';
import { KeywordController } from './keyword.controller';
import { PrismaService } from '../common/prisma.service';
import { RedisService } from '../common/redis.service';
import { AiModule } from '../ai/ai.module';
@Module({ imports: [AiModule], providers: [KeywordService, PrismaService, RedisService], controllers: [KeywordController] })
export class KeywordModule {}