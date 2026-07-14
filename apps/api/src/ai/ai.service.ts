import { Injectable } from '@nestjs/common';
import OpenAI from 'openai';
@Injectable()
export class AiService {
  private client: OpenAI;
  constructor() { this.client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY }); }

  async *streamSeo(keyword: string, topTitles: string[]): AsyncGenerator<string> {
    const prompt = `Etsy SEO expert. Keyword: ${keyword}. Top titles: ${topTitles.join(' | ')}.
    Return 3 titles (max 140 chars), 13 tags, description. Explain briefly.`;
    const stream = await this.client.chat.completions.create({
      model: 'gpt-4o-mini', messages: [{ role: 'system', content: prompt }], stream: true,
    });
    for await (const chunk of stream) {
      yield chunk.choices[0]?.delta?.content ?? '';
    }
  }

  async *streamKeywordInsight(kw: any): AsyncGenerator<string> {
    const prompt = `You are ETSISY AI. Analyze keyword "${kw.term}".
      Opportunity: ${kw.oppScore}/100, Demand: ${kw.demandScore}, Competition: ${kw.compScore}, Difficulty: ${kw.difficulty}.
      Buyer intent: ${kw.intentType}. Best time: ${kw.bestTimeToTarget}.
      Top tags used: ${Object.keys(kw.tagsUsed || {}).slice(0,5).join(', ')}.
      Provide: 3 title rewrites, 13 tags, and a 2-sentence content gap recommendation.`;
    const stream = await this.client.chat.completions.create({ model: 'gpt-4o-mini', messages: [{ role: 'system', content: prompt }], stream: true });
    for await (const c of stream) yield c.choices[0]?.delta?.content ?? '';
  }

  async chat(userId: string, message: string, prisma: any) {
    const hist = await prisma.aiChat.findFirst({ where: { userId }, orderBy: { createdAt: 'desc' } });
    const messages = [...(hist?.messages ?? []), { role: 'user', content: message }];
    const completion = await this.client.chat.completions.create({ model: 'gpt-4o-mini', messages: messages as any });
    const reply = completion.choices[0].message.content;
    await prisma.aiChat.upsert({
      where: { id: hist?.id ?? 'new' },
      create: { userId, messages: [...messages, { role: 'assistant', content: reply }] },
      update: { messages: [...messages, { role: 'assistant', content: reply }] },
    });
    return reply;
  }
}