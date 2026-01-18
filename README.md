# Clothes Recommendation System

A modern clothes recommendation web application built with Next.js, Prisma ORM, and NextAuth.js for authentication.

## Tech Stack

- **Frontend**: Next.js 16, React 19, TailwindCSS 4
- **Backend**: Next.js API Routes
- **Database**: SQLite with Prisma ORM
- **Authentication**: NextAuth.js v5

---

## Prerequisites

Before running the project, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn** / **pnpm** / **bun**

---

## Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd php-complaint-manage
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory (if not already present) with the following variables:

```env
# Database
DATABASE_URL="file:./dev.db"

# NextAuth.js
AUTH_SECRET="your-secret-key-here"
AUTH_TRUST_HOST=true
```

> **Note**: Generate a secure `AUTH_SECRET` using: `openssl rand -base64 32`

---

## Database Setup

### 1. Generate Prisma Client

```bash
npx prisma generate
```

### 2. Run Database Migrations

```bash
npx prisma migrate dev
```

### 3. Seed the Database (Optional)

Populate the database with sample data:

```bash
npm run db:seed
```

---

## Running the Application

### Development Mode

Start the development server with hot-reloading:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Mode

Build and start the production server:

```bash
# Build the application
npm run build

# Start the production server
npm start
```

---

## Available Scripts

| Script    | Command           | Description                        |
| --------- | ----------------- | ---------------------------------- |
| `dev`     | `npm run dev`     | Start development server           |
| `build`   | `npm run build`   | Build for production               |
| `start`   | `npm start`       | Start production server            |
| `lint`    | `npm run lint`    | Run ESLint                         |
| `db:seed` | `npm run db:seed` | Seed the database with sample data |

---

## Database Management

### View Database in Prisma Studio

```bash
npx prisma studio
```

This opens a web-based database browser at [http://localhost:5555](http://localhost:5555).

### Reset Database

```bash
npx prisma migrate reset
```

> **Warning**: This will delete all data and re-run migrations and seed.

---

## Project Structure

```
├── prisma/
│   ├── schema.prisma    # Database schema
│   ├── seed.ts          # Database seed script
│   └── migrations/      # Database migrations
├── src/
│   ├── app/             # Next.js App Router pages
│   └── components/      # React components
├── public/              # Static assets
├── .env                 # Environment variables
└── package.json         # Project dependencies
```

---

## User Roles

The application supports two user roles:

- **user**: Regular users with standard access
- **admin**: Administrators with full access to manage clothes, categories, and users

---

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [NextAuth.js Documentation](https://authjs.dev)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)

---

## Deploy on Vercel

The easiest way to deploy this app is using the [Vercel Platform](https://vercel.com/new):

1. Push your code to a Git repository
2. Import the project on Vercel
3. Configure environment variables in Vercel dashboard
4. Deploy!

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
