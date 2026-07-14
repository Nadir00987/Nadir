export class KeywordGenerator {
  private static MODIFIERS = ['personalized','custom','handmade','vintage','modern','minimalist','boho','rustic','gold','silver'];
  private static QUESTION_PREFIX = ['how to make','what is','where to buy','why','when to gift','who makes'];
  private static SEMANTIC: Record<string, string[]> = {
    'mug': ['cup','coffee mug','tea cup','ceramic cup'],
    'shirt': ['tee','t-shirt','top','blouse'],
  };

  static longTail(seed: string): string[] {
    return this.MODIFIERS.map(m => `${m} ${seed}`).slice(0, 13);
  }
  static question(seed: string): string[] {
    return this.QUESTION_PREFIX.map(q => `${q} ${seed}`);
  }
  static semantic(seed: string): string[] {
    const base = seed.split(' ')[0];
    return this.SEMANTIC[base] ?? [`${seed} alternative`, `${seed} ideas`, `${seed} inspiration`];
  }
}