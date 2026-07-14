# ETSISY — Smarter Etsy Research
## Quick Start
1. `docker-compose up -d`
2. `cp .env.example apps/api/.env`
3. `npx prisma migrate dev --name init`
4. `npm install`
5. Terminal 1: `cd apps/api && npm run start:dev`
6. Terminal 2: `cd apps/web && npm run dev`
7. Open http://localhost:3000/keyword
## Module Status: Keyword Intelligence Engine ✅