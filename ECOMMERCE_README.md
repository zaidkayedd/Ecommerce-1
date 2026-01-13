# LuxeStore - E-Commerce Template

A modern, elegant e-commerce template built with Next.js 15, Tailwind CSS, and shadcn/ui components.

## Features

### Client Features
- **Home Page**: Hero section with featured products
- **Products Page**: Product listing with search and category filtering
- **Contact Page**: Contact form for customer inquiries
- **Favorites Page**: Save favorite products (requires login)
- **Responsive Design**: Mobile-first approach

### Admin Features
- **Dashboard**: Overview of products and messages
- **Product Management**: Add, edit, and delete products
- **Image Upload**: Upload product images from device
- **Message Management**: View customer contact form messages
- **Read Status**: Mark messages as read

## Design

- **Dark Mode**: Elegant dark theme with amber secondary accent color
- **Modern UI**: Built with shadcn/ui components
- **Responsive**: Mobile-first responsive design
- **White Background Images**: All product images have white backgrounds

## Authentication

### Demo Accounts

**Client:**
- Email: `client@example.com`
- Password: `password123`

**Admin:**
- Email: `admin@example.com`
- Password: `admin123`

## Pages

### Client Pages
- `/` - Home
- `/products` - Products listing
- `/contact` - Contact form
- `/favorites` - Saved favorites (requires login)
- `/login` - Login page

### Admin Pages
- `/admin` - Admin Dashboard (requires admin login)

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login

### Contact
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all messages (admin only)

### Products (Admin)
- `GET /api/admin/products` - Get all products
- `POST /api/admin/products` - Add new product
- `PUT /api/admin/products/[id]` - Update product
- `DELETE /api/admin/products/[id]` - Delete product

### Messages (Admin)
- `GET /api/admin/messages` - Get all messages
- `PUT /api/admin/messages/[id]` - Mark message as read
- `DELETE /api/admin/messages/[id]` - Delete message

## Technology Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **UI Components**: shadcn/ui
- **Database**: SQLite with Prisma ORM
- **State Management**: Zustand
- **Authentication**: Custom implementation

## Getting Started

### Prerequisites
- Node.js 18+ or Bun
- SQLite

### Installation
1. Install dependencies:
   ```bash
   bun install
   ```

2. Set up the database:
   ```bash
   bun run db:push
   ```

3. Seed the database:
   ```bash
   bun prisma/seed.ts
   ```

4. Run the development server:
   ```bash
   bun run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/
│   ├── admin/          # Admin dashboard
│   ├── contact/        # Contact page
│   ├── favorites/      # Favorites page
│   ├── login/          # Login page
│   ├── products/       # Products page
│   ├── api/            # API routes
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Home page
├── components/
│   ├── navigation.tsx  # Navigation component
│   ├── theme-provider.tsx
│   └── ui/             # shadcn/ui components
├── store/
│   └── auth.ts         # Authentication store
└── hooks/
    └── use-toast.ts    # Toast hook

prisma/
├── schema.prisma       # Database schema
└── seed.ts            # Database seed script
```

## Notes

- No cart functionality - this is a product showcase only
- No ordering system - customers can only browse products
- Admin can upload product images directly from device
- All product images should have white backgrounds
- The footer is sticky/fixed to the bottom

## License

MIT
