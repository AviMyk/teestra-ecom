# Backend README

## Project Structure

```
src/
├── index.ts              # Server entry
├── middleware/           # Express middleware
├── controllers/          # Business logic
└── config/              # Configuration

prisma/
└── schema.prisma        # Database schema
```

## Installation

```bash
npm install
cp .env.example .env
npx prisma migrate dev --name init
npm run dev
```

## API Endpoints

### Auth
- POST /api/auth/register
- POST /api/auth/login
- GET /api/auth/profile

### Products
- GET /api/products
- GET /api/products/:id

### Orders
- POST /api/orders
- GET /api/orders
- GET /api/orders/:id

## Scripts

- `npm run dev` - Development server
- `npm run build` - Build for production
- `npm start` - Production server

## Documentation

See [SETUP.md](../SETUP.md) for detailed setup instructions.