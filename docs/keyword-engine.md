# Keyword Intelligence Engine
## Endpoints
- `GET /api/keyword/research?q=` → full report
- `GET /api/keyword/gap?seed=` → content gap
- `POST /api/keyword/bulk` → compare terms
## Scoring Math
- Demand: min(70, log10(V+1)/4*70) + growth + intent
- Competition: supply(40) + authority(30) + concentration(20) + quality(10)
- Opportunity: clip( D*(1-C/100)*(0.5+I)/(1+d/50)*100 )
## Compliance
Etsy Open API + licensed volume + Google Trends. Rate-limited. Confidence flags included.