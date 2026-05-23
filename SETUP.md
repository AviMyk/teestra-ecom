# 🚀 Teestra E-Commerce Setup Guide

Complete step-by-step guide to get your Teestra e-commerce platform running locally.

## Prerequisites

- **Node.js**: v18 or higher
- **PostgreSQL**: v14 or higher
- **Git**: For version control
- **npm**: v9 or higher
- **Stripe Account**: For payment processing (free tier available)
- **Docker** (Optional): For easier database setup

## Step 1: Clone the Repository

```bash
git clone https://github.com/AviMyk/teestra-ecom.git
cd teestra-ecom
```

## Step 2: Database Setup

### Option A: Using Docker (Recommended)

```bash
# Install Docker from https://www.docker.com/products/docker-desktop

# Start PostgreSQL and Redis
docker-compose up -d

# Verify
docker-compose ps
```

Database will be available at:
- Host: `localhost`
- Port: `5432`
- User: `teestra`
- Password: `teestra123`
- Database: `teestra`

### Option B: Local PostgreSQL

```bash
# macOS (with Homebrew)
brew install postgresql@15
brew services start postgresql@15

# Create database
creatdb -U postgres teestra

# Set password
psql -U postgres
# In psql:
# ALTER USER postgres WITH PASSWORD 'password';
```

## Step 3: Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env with your configuration
# For Docker: DATABASE_URL=postgresql://teestra:teestra123@localhost:5432/teestra
# For local: DATABASE_URL=postgresql://postgres:password@localhost:5432/teestra

# Run database migrations
npx prisma migrate dev --name init

# (Optional) View database GUI
npx prisma studio

# Start backend server
npm run dev
```

Backend should run on: **http://localhost:5000**

## Step 4: Frontend Setup

```bash
cd ../frontend

# Install dependencies
npm install

# Create environment file
cp .env.example .env.local

# Edit .env.local with your configuration
# NEXT_PUBLIC_API_URL=http://localhost:5000
# NEXT_PUBLIC_STRIPE_PUBLIC_KEY=pk_test_...

# Start frontend development server
npm run dev
```

Frontend should run on: **http://localhost:3000**

## Step 5: Stripe Setup

1. **Sign up for Stripe**
   - Visit https://stripe.com
   - Create a free account

2. **Get API Keys**
   - Go to Dashboard → Developers → API Keys
   - Copy Publishable Key and Secret Key

3. **Add to Environment Files**
   - Backend `.env`: `STRIPE_SECRET_KEY=sk_test_...`
   - Frontend `.env.local`: `NEXT_PUBLIC_STRIPE_PUBLIC_KEY=pk_test_...`

4. **Restart Servers**
   ```bash
   # Backend
   npm run dev
   
   # Frontend (in another terminal)
   npm run dev
   ```

## ✅ Verify Everything Works

### Check Backend

```bash
curl http://localhost:5000/api/health
# Should return: {"status":"Server is running"}
```

### Check Frontend

1. Open http://localhost:3000 in your browser
2. You should see the Teestra homepage
3. Test navigation to Shop, Cart, etc.

### Test Database Connection

```bash
# In backend directory
npx prisma studio
# Opens database GUI at http://localhost:5555
```

## 🧪 Testing Stripe

Use these test card numbers in checkout:

| Card Type | Card Number | Expiry | CVC |
|-----------|------------|--------|-----|
| Visa (Success) | 4242 4242 4242 4242 | 12/25 | 123 |
| Mastercard | 5555 5555 5555 4444 | 12/25 | 123 |
| Decline | 4000 0000 0000 0002 | 12/25 | 123 |
| 3D Secure | 4000 0025 0000 3155 | 12/25 | 123 |

## 📦 Useful Commands

### Backend

```bash
cd backend

# Development
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint

# Database migrations
npx prisma migrate dev --name migration_name
npx prisma migrate deploy
npx prisma db push
npx prisma db seed

# View database GUI
npx prisma studio
```

### Frontend

```bash
cd frontend

# Development
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Type checking
npm run type-check

# Run linter
npm run lint
```

### Docker

```bash
# Start containers
docker-compose up -d

# Stop containers
docker-compose down

# View logs
docker-compose logs -f

# Access PostgreSQL
docker exec -it teestra-db psql -U teestra -d teestra
```

## 🐛 Troubleshooting

### Port Already in Use

```bash
# Find process using port 5000 (backend)
lsof -i :5000

# Find process using port 3000 (frontend)
lsof -i :3000

# Kill process
kill -9 <PID>
```

### Database Connection Error

1. Verify PostgreSQL is running:
   ```bash
   psql -U postgres -d postgres -c "SELECT 1"
   ```

2. Check DATABASE_URL in `.env`:
   ```bash
   echo $DATABASE_URL  # On macOS/Linux
   ```

3. Ensure database exists:
   ```bash
   psql -U postgres -l | grep teestra
   ```

### Stripe Keys Not Working

1. Verify keys are correctly copied (no extra spaces)
2. Make sure you're using TEST keys (`pk_test_` and `sk_test_`)
3. Restart both servers after changing `.env` files
4. Clear browser cache (Cmd+Shift+Delete)

### Module Not Found

```bash
# Backend
cd backend && rm -rf node_modules && npm install

# Frontend
cd frontend && rm -rf node_modules && npm install
```

### Prisma Migration Issues

```bash
# Reset database (WARNING: Deletes all data)
npx prisma migrate reset

# Create new migration
npx prisma migrate dev --name new_migration
```

### "Cannot find module" TypeScript Error

```bash
# Clear build cache
rm -rf .next
rm -rf dist

# Rebuild
npm run build
```

## 🚀 Next Steps

1. **Add Sample Products**
   ```bash
   # In backend/prisma/seed.ts (create this file)
   # Add seed data
   npx prisma db seed
   ```

2. **Create Admin Dashboard**
   - Add admin routes
   - Create product management UI
   - Implement order management

3. **Add Email Notifications**
   - Configure SendGrid or Mailgun
   - Send order confirmations
   - Send shipping updates

4. **Implement Search & Filters**
   - Full-text search
   - Advanced filtering
   - Sorting options

5. **Add Analytics**
   - Track user behavior
   - Monitor sales
   - Customer insights

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Express Documentation](https://expressjs.com/)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Stripe API Reference](https://stripe.com/docs/api)
- [PostgreSQL Documentation](https://www.postgresql.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)

## 🆘 Getting Help

1. **Check existing documentation** in README files
2. **Review error messages** carefully
3. **Search GitHub Issues** for similar problems
4. **Create a GitHub Issue** with:
   - Clear description of problem
   - Steps to reproduce
   - Error messages and logs
   - Your OS and Node.js version

---

**Happy coding! 🎉**