import * as Est from './estimation.engine';
describe('Estimation Engine', () => {
  it('IntentClassifier marks gift as transactional', () => {
    expect(Est.IntentClassifier.classify('personalized gift mug').type).toBe('transactional');
  });
  it('VolumeEstimator positive', () => {
    expect(Est.VolumeEstimator.estimate({ categoryBaseline: 5000, googleTrend: 50, listingCount: 100, seasonalIndex: 100 })).toBeGreaterThan(0);
  });
  it('Seasonality peak detected', () => {
    const r = Est.SeasonalityModel.compute([10,10,10,10,10,10,10,10,10,10,10,100]);
    expect(r.peakMonth).toBe(12);
  });
});