import { Controller, Post, Body, UseGuards, Sse, Query } from '@nestjs/common';
import { AiService } from './ai.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { PrismaService } from '../common/prisma.service';
@Controller('ai')
@UseGuards(JwtAuthGuard)
export class AiController {
  constructor(private ai: AiService, private prisma: PrismaService) {}
  @Sse('seo-stream') async seoStream(@Query('q') q: string) {
    const top = await this.prisma.listing.findMany({ where: { title: { contains: q, mode: 'insensitive' } }, take: 5 });
    return this.ai.streamSeo(q, top.map(t => t.title));
  }
  @Post('chat') chat(@Body() b: { userId: string; message: string }) {
    return this.ai.chat(b.userId, b.message, this.prisma);
  }
}