# RoomAI — AI Interior Design Visualizer

Upload a photo of your room, pick a style, and get an AI-redesigned version
with a matching color palette and shopping suggestions — all wrapped in a
dynamic, 3D, motion-driven interface.

## Live feature set

**Public pages**
- Landing page with an interactive 3D room model (mouse parallax + scroll-linked camera), particle ambiance, custom cursor, animated stat counters, and scroll-reveal sections
- Public Style Detail pages (`/styles/:slug`) for all 7 styles - gallery, description, palette, traits - no login required
- Pricing page with Stripe Checkout integration

**Authenticated app**
- JWT auth (signup/login, httpOnly cookie)
- Upload to Style Select to Generate flow with live status messages
- Results page: draggable before/after comparison slider, color palette (click-to-copy hex), AI shopping suggestions
- Dashboard with saved projects (glassmorphism cards, tilt-on-hover)
- Project Detail page - revisit any saved project and its generations anytime
- Account settings - plan, credits, profile
- Toast notifications, page transitions, credit balance with live spring animation

## Stack
- Frontend: React + Vite + Tailwind CSS, Three.js / React Three Fiber (3D), Framer Motion (animation)
- Backend: Node.js + Express.js
- Database: MySQL (Sequelize ORM)
- Auth: Custom JWT (httpOnly cookie) + bcrypt
- File storage: Cloudinary
- AI: Claude API (descriptions/palette/shopping) + Replicate/Stability (image transform) - mockable via USE_MOCK_AI
- Payments: Stripe (credit-based plans: Free / Pro / Studio)

## Project structure
```
roomai/
├── backend/     Express API, MySQL models/migrations, AI + Stripe logic
└── frontend/    React app - landing, style pages, auth, app flow, dashboard
```

## Setup

### 1. Backend
```bash
cd backend
npm install
cp .env.example .env
# fill in: DB credentials, Cloudinary keys, (optional) Stripe + AI keys

mysql -u root -p -e "CREATE DATABASE roomai;"
npm run migrate
npm run seed
npm run dev          # http://localhost:5000
```

### 2. Frontend
```bash
cd frontend
npm install
npm run dev          # http://localhost:5173
```

## Going live with real AI
The backend ships with USE_MOCK_AI=true, so the full upload to generate to
results flow works for free using stock images - ideal for demos and client
pitches with zero API cost.

To use real AI:
1. Set USE_MOCK_AI=false in backend/.env
2. Add ANTHROPIC_API_KEY and REPLICATE_API_TOKEN
3. Uncomment the real implementation blocks in backend/utils/ai.service.js

## Stripe setup
1. Create two recurring Products/Prices in the Stripe Dashboard (Pro, Studio)
2. Add their price IDs to STRIPE_PRICE_PRO / STRIPE_PRICE_STUDIO
3. Run stripe listen --forward-to localhost:5000/api/payments/webhook
   locally and copy the printed secret into STRIPE_WEBHOOK_SECRET

## API endpoints
| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/signup | Create account |
| POST | /api/auth/login | Log in |
| POST | /api/auth/logout | Log out |
| GET  | /api/auth/me | Current user |
| GET  | /api/styles | List style categories |
| POST | /api/projects | Upload room photo (multipart, field: image) |
| GET  | /api/projects | List your projects |
| GET  | /api/projects/:id | Get one project + its generations |
| POST | /api/generations | Generate a redesign { project_id, style_name } |
| GET  | /api/credits/balance | Current credit balance |
| POST | /api/payments/checkout | Start Stripe checkout { plan } |
| POST | /api/payments/webhook | Stripe webhook (raw body) |

## Known tradeoffs
- The 3D hero (Three.js) adds meaningful bundle size (~1.3MB). This is a
  deliberate tradeoff for visual impact on a portfolio/demo site - for a
  production launch optimized for load speed, consider lazy-loading the
  3D component below the fold.
- Footer "Company / Resources / Legal" links are placeholders pending real
  pages for About, Careers, Help Center, etc.