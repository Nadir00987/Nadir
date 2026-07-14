import { render, screen } from '@testing-library/react';
import { MetricsGrid } from '@/app/keyword/components/MetricsGrid';
it('renders opportunity score', () => {
  render(<MetricsGrid data={{ oppScore: 87, searchVolume: 5000, demandScore: 70, compScore: 40, difficulty: 30, buyerIntent: 0.8, estTraffic: 200, estRevenuePotential: 500, confidence: {} }} />);
  expect(screen.getByText('87')).toBeDefined();
});