# GoHighLevel Integration Frontend

A Next.js frontend application for GoHighLevel integration with user authentication, lead management, and responsive UI components.

## Description

Frontend application built with Next.js that provides a user interface for managing GoHighLevel contacts, user authentication, and lead creation with integration to the backend API.

## Features

- User authentication (login/register)
- Lead/Contact creation and management
- GoHighLevel OAuth integration flow
- Responsive UI with shadcn/ui components
- Real-time contact display
- Dummy data generation for testing
- Dark/Light theme support

## Project Setup

```bash
pnpm install
```

## Environment Configuration

Copy the environment file and configure your settings:

```bash
cp .env.example .env.local
```

Update the `.env.local` file with your backend API configuration:

```env
# Frontend Environment Variables
PORT=3002
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_BACKEND_URL=http://localhost:3001
```

## Getting Started

Run the development server:

```bash
pnpm run dev
```

Open [http://localhost:3002](http://localhost:3002) with your browser to see the application.

## Available Scripts

- `pnpm run dev` - Start development server
- `pnpm run build` - Build the application for production
- `pnpm run start` - Start production server
- `pnpm run lint` - Lint the code

## Project Structure

```
frontend/
├── src/
│   ├── app/                 # Next.js app directory
│   ├── components/          # React components
│   │   ├── ui/             # shadcn/ui components
│   │   └── lead-form.tsx   # Lead creation form
│   ├── lib/                # Utility functions
│   │   ├── auth.ts         # Authentication functions
│   │   ├── api.ts          # API client configuration
│   │   └── utils.ts        # General utilities
│   └── styles/             # Global styles
├── public/                 # Static assets
└── package.json
```

## Key Components

### Authentication

- Login and registration forms
- JWT token management
- Protected routes

### Lead Management

- Lead creation form with validation
- Recent contacts display
- Dummy data generation for testing
- Integration with GoHighLevel API

### UI Components

- Built with shadcn/ui and Tailwind CSS
- Responsive design
- Form components (Input, Button, Select, etc.)
- Card layouts for content organization

## Technologies Used

- **Framework**: Next.js 16+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui, Radix UI
- **HTTP Client**: Axios
- **Form Handling**: React Hook Form
- **Notifications**: Sonner
- **Fake Data**: Faker.js
- **Fonts**: Geist font family

## API Integration

The frontend communicates with the backend API for:

- User authentication (`/auth/*`)
- Contact management (`/contacts/*`)
- GoHighLevel OAuth flow (`/oauth/*`)

## Development

This application is part of a monorepo structure and requires the backend API to be running for full functionality.

Make sure the backend is running on the configured API URL before starting the frontend development server.
