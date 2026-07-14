import { Controller, Get, Query, Post, Body, UseGuards } from '@nestjs/common';
import { KeywordService } from './keyword.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { BulkDto, ResearchQuery } from './dto/keyword.dto';

@Controller('keyword')
@UseGuards(JwtAuthGuard)
export class KeywordController {
  constructor(private svc: KeywordService) {}

  @Get('research')
  research(@Query() q: ResearchQuery) { return this.svc.research(q.q); }

  @Get('gap')
  gap(@Query('seed') seed: string) { return this.svc.gap(seed); }

  @Post('bulk')
  bulk(@Body() b: BulkDto) { return this.svc.bulk(b.terms); }
}