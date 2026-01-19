# Test GoHighLevel Project

A comprehensive test application built with Next.js and integrated with GoHighLevel for lead management.

![dashboard-image](assets/2026-01-19-15-49-57-image.png)

## Project Structure

```shell
test-gohighlevel/
├── backend/          # NestJS backend API
├── frontend/         # Next.js frontend application
├── README.md         # This file
└── .gitignore        # Global git ignore
```

## Prerequisites

- Node.js 24+
- pnpm (recommended package manager)

## Quick Start

1. Install dependencies for the entire monorepo:

```bash
pnpm install
```

1. Set up environment files:

```bash
# Backend
cd backend
cp .env.example .env
# Update .env with your configurations

# Frontend  
cd ../frontend
cp .env.example .env.local
# Update .env.local with your configurations
```

1. Run database migrations:

```bash
cd backend
npx prisma migrate dev
```

1. Start both applications:

```bash
# From root directory
pnpm dev
```

## Backend (GoHighLevel Integration)

The backend is built with NestJS and handles:

- Authentication and user management
- GoHighLevel API integration
- Lead management and processing
- Database operations with Prisma

### Backend Setup

1. Install dependencies:

```bash
pnpm install
```

1. Copy the environment file and configure your settings:

```bash
cd backend
cp .env.example .env
```

1. Update the `.env` file with your database and GoHighLevel configurations.

2. Run database migrations:

```bash
npx prisma migrate dev
```

1. Start the backend server from monorepo root:

```bash
pnpm dev:backend
```

## Frontend (Next.js Application)

The frontend is built with Next.js and provides:

- User authentication (login/register)
- Dashboard for managing leads
- Responsive UI with shadcn/ui components
- Integration with backend APIs

### Frontend Setup

1. Install dependencies:

```bash
pnpm install
```

1. Copy the environment file and configure your settings:

```bash
cd frontend
cp .env.example .env.local
```

1. Update the `.env.local` file with your backend API URL and other configurations.

2. Start the development server from monorepo root:

```bash
pnpm dev:frontend
```

## Available Scripts

### Root (Monorepo)

- `pnpm dev:backend` - Start backend development server
- `pnpm dev:frontend` - Start frontend development server  
- `pnpm dev` - Start both backend and frontend development servers
- `pnpm build:backend` - Build backend application
- `pnpm build:frontend` - Build frontend application
- `pnpm start:backend` - Start backend production server
- `pnpm start:frontend` - Start frontend production server
- `pnpm start` - Start both backend and frontend production servers

### Backend

- `pnpm run start:dev` - Start development server
- `pnpm run build` - Build the application
- `pnpm run start:prod` - Start production server

### Frontend

- `pnpm run dev` - Start development server
- `pnpm run build` - Build the application
- `pnpm run start` - Start production server
- `pnpm run lint` - Lint the code

## API Routes

The application provides the following API routes:

### Authentication (`/auth`)

- `POST /auth/login` - User login
- `POST /auth/register` - User registration  
- `GET /auth/profile` - Get user profile (requires authentication)

### Contacts (`/contacts`)

- `POST /contacts` - Create a new contact in GHL (requires authentication)
- `GET /contacts` - Get all contacts from GHL (requires authentication)

### OAuth Integration (`/oauth`)

- `GET /oauth/install` - Redirect to GHL Authorization URL
- `GET /oauth/callback` - Handle GHL OAuth callback
- `GET /oauth/status` - Check GHL connection status (requires authentication)
- `DELETE /oauth/disconnect` - Disconnect GHL integration (requires authentication)

## API Documentation

Interactive API documentation is available via Swagger UI when the backend is running:

- **Development**: http://localhost:3001/docs
- **Production**: https://your-backend-url/docs

![api-image](assets/2026-01-19-15-52-10-image.png)

## Technologies Used

- **Backend**: NestJS, Prisma, SQLite
- **Frontend**: Next.js 16+, React, TypeScript
- **UI Components**: shadcn/ui, Tailwind CSS
- **Authentication**: JWT
- **API Integration**: GoHighLevel API
- **ORM**: Prisma
- **Styling**: Tailwind CSS with Geist font

## Development

This project uses a monorepo structure with pnpm workspaces. Both applications must be running simultaneously for full functionality.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request
