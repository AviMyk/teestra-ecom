# 🛍️ Teestra - Premium Apparel E-Commerce Platform

A modern, full-stack e-commerce application for Teestra apparel brand built with Next.js, Node.js, PostgreSQL, and Stripe payment integration.

## ✨ Features

- **Beautiful Product Catalog** - Browse apparel with advanced filters
- **User Authentication** - Secure sign up and login with JWT
- **Shopping Cart** - Seamless cart management with Zustand
- **Stripe Checkout** - Secure payment processing
- **Order Management** - Track orders and order history
- **Admin Dashboard** - Manage products, inventory, and orders
- **Responsive Design** - Mobile-first, works on all devices
- **Product Reviews** - Customer reviews and ratings
- **Wishlist** - Save favorite items
- **Advanced Filters** - Filter by category, price, size, color

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework with SSR
- **TypeScript** - Type safety
- **Tailwind CSS** - Modern styling
- **Zustand** - State management
- **Stripe.js** - Payment integration
- **Axios** - HTTP client
- **React Hot Toast** - Notifications

### Backend
- **Node.js + Express** - REST API server
- **PostgreSQL** - Relational database
- **Prisma** - ORM for database management
- **JWT** - Authentication
- **Bcryptjs** - Password hashing
- **Stripe API** - Payment processing
- **Helmet** - Security headers
- **Morgan** - HTTP logging

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- Stripe account (free tier available)

### Installation

1. **Clone repository**
```bash
git clone https://github.com/AviMyk/teestra-ecom.git
cd teestra-ecom
```

2. **Setup Backend**
```bash
cd backend
npm install
cp .env.example .env
npx prisma migrate dev --name init
npm run dev
```

3. **Setup Frontend**
```bash
cd ../frontend
npm install
cp .env.example .env.local
npm run dev
```

4. **Open in Browser**
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

## 📁 Project Structure

```
teestra-ecom/
├── frontend/                 # Next.js frontend
│   ├── src/
│   │   ├── app/             # Next.js pages
│   │   ├── components/      # React components
│   │   ├── lib/            # Utilities
│   │   ├── store/          # Zustand stores
│   │   ├── types/          # TypeScript types
│   │   └── styles/         # Tailwind CSS
│   ├── package.json
│   ├── tsconfig.json
│   ├── next.config.js
│   └── .env.example
│
├── backend/                  # Express backend
│   ├── src/
│   │   ├── index.ts        # Server entry
│   │   ├── middleware/     # Auth & validation
│   │   ├── controllers/    # Business logic
│   │   ├── routes/         # API endpoints
│   │   └── config/         # Configuration
│   ├── prisma/
│   │   └── schema.prisma   # Database schema
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
│
├── docker-compose.yml       # Docker setup
├── .gitignore
└── SETUP.md                # Setup guide
```

## 🔑 Environment Variables

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_STRIPE_PUBLIC_KEY=pk_test_your_key_here
```

### Backend (.env)
```env
DATABASE_URL=postgresql://teestra:teestra123@localhost:5432/teestra
JWT_SECRET=your_super_secret_key_here
STRIPE_SECRET_KEY=sk_test_your_key_here
PORT=5000
FRONTEND_URL=http://localhost:3000
```

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product details

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get order details

### Checkout
- `POST /api/checkout/session` - Create Stripe session
- `POST /api/checkout/webhook` - Stripe webhook

## 🎨 Pages & Features

### Frontend Pages
- **Home** - Hero, featured products, collections
- **Shop** - Product listing with filters & search
- **Product Detail** - Full product info, reviews, size guide
- **Cart** - Shopping cart management
- **Checkout** - Secure payment with Stripe
- **Thank You** - Order confirmation
- **Account** - User profile & order history
- **Login/Register** - User authentication

## 💳 Stripe Integration

Includes:
- Secure checkout flow
- Payment method management
- Webhook handling
- Invoice generation
- Refund processing

### Test Cards
- Visa: `4242 4242 4242 4242`
- Mastercard: `5555 5555 5555 4444`
- Decline: `4000 0000 0000 0002`
Use any future date and any 3-digit CVC.

## 🔒 Security Features

- JWT authentication with 30-day expiry
- Password hashing with bcryptjs
- CORS configured
- Security headers with Helmet
- Input validation
- SQL injection prevention (Prisma)
- XSS protection
- Environment variable management

## 📊 Database Schema

Core tables:
- **users** - User accounts with profiles
- **products** - Product catalog
- **product_variants** - Sizes, colors, SKU
- **orders** - Customer orders
- **order_items** - Items in each order
- **reviews** - Product reviews & ratings
- **addresses** - Shipping & billing addresses

## 🚢 Deployment

### Frontend (Vercel)
```bash
vercel deploy
```

### Backend (Railway/Render)
1. Push to GitHub
2. Connect repository to Railway/Render
3. Set environment variables
4. Deploy automatically

## 📚 Documentation

- [Setup Guide](./SETUP.md)
- [Frontend README](./frontend/README.md)
- [Backend README](./backend/README.md)

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Commit with clear messages
4. Push and create a pull request

## 📄 License

MIT License

## 💬 Support

For issues, questions, or suggestions:
1. Check existing documentation
2. Review README files
3. Create a GitHub issue with details

---

**Built with ❤️ for Teestra Apparel**

**Happy coding! 🚀**