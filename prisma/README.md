# Prisma 7 + Neon PostgreSQL Setup

This project uses **Prisma 7.8.0** with **Neon PostgreSQL**.

## Key Prisma 7 Changes

### Driver Adapter Required
Prisma 7 requires a driver adapter instead of the old connection string approach. We use `@prisma/adapter-pg` for PostgreSQL.

### Usage

```typescript
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
  max: 10,
  min: 1,
});

const prisma = new PrismaClient({ adapter });
```

## Database Commands

```bash
# Generate Prisma Client
npm run db:generate

# Create a new migration
npm run db:migrate:dev

# Deploy migrations (production)
npm run db:migrate:deploy

# Seed database with system ItemTypes
npm run db:seed

# Open Prisma Studio
npm run db:studio

# Check migration status
npx prisma migrate status
```

## Database URL

The `DATABASE_URL` in `.env` points to the **development** Neon branch. For production, you'll use a separate connection string pointing to the production branch.

## Schema

The schema includes:
- **NextAuth Models**: Account, Session, VerificationToken
- **Devhub Models**: User, Item, ItemType, Collection, Tag, ItemTag

## System ItemTypes

Seeded by default:
- Snippet (</>) - Blue
- Prompt (🤖) - Purple
- Note (📝) - Green
- Command ($_) - Orange
- File (📎) - Gray
- Image (🖼️) - Pink
- URL (🔗) - Cyan

## Important Notes

1. **Always use migrations**: Never use `db:push` directly. Always create migrations with `db:migrate:dev` to keep dev and production in sync.
2. **Pool configuration**: The adapter uses a connection pool with min=1, max=10.
3. **SSL Mode**: Neon requires SSL. The connection string includes `sslmode=require`.