# India Women Football DB

A clean, minimal Next.js application for browsing and managing a women's football player database focused on India and the Indian Women's League.

## Stack

- Next.js App Router
- Tailwind CSS
- Prisma
- PostgreSQL

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file from `.env.example` and update the database connection:

3. Push the Prisma schema and seed the database:

```bash
npm run db:push
npm run db:seed
```

4. Start the app:

```bash
npm run dev
```

## Included

- Homepage with player search and club filter
- Player profile page with stats and career history
- Add player form
- Stats editing flow
- Prisma schema and PostgreSQL integration
- Seed data with 38 players
