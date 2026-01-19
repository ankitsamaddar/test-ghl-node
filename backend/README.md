# GoHighLevel Integration Backend

A NestJS backend application for GoHighLevel integration with authentication, contact management, and OAuth flow.

## Description

Backend API built with NestJS framework that handles GoHighLevel integration, user authentication, and contact management.

## Features

- User authentication (JWT-based)
- GoHighLevel OAuth integration
- Contact/Lead management
- Prisma ORM with SQLite database
- Swagger API documentation
- Cookie-based session management

## Project Setup

```bash
pnpm install
```

## Environment Configuration

Copy the environment file and configure your settings:

```bash
cp .env.example .env
```

## Database Setup

Run database migrations:

```bash
npx prisma migrate dev
```

## Compile and Run the Project

```bash
# development
pnpm run start:dev

# watch mode (same as start:dev)
pnpm run start:dev

# production mode
pnpm run start:prod
```

## API Documentation

Interactive API documentation is available via Swagger UI:

- **Development**: http://localhost:3001/docs
- **Production**: https://your-backend-url/docs

## Available Scripts

- `pnpm run start:dev` - Start development server with watch mode
- `pnpm run build` - Build the application
- `pnpm run start:prod` - Start production server
- `pnpm run lint` - Lint the code
- `pnpm run test` - Run unit tests
- `pnpm run test:e2e` - Run end-to-end tests
- `pnpm run test:cov` - Run test coverage

## API Endpoints

### Authentication

- `POST /auth/login` - User login
- `POST /auth/register` - User registration
- `GET /auth/profile` - Get user profile (authenticated)

### Contacts

- `POST /contacts` - Create contact in GHL (authenticated)
- `GET /contacts` - Get contacts from GHL (authenticated)

### OAuth Integration

- `GET /oauth/install` - Redirect to GHL authorization
- `GET /oauth/callback` - Handle GHL OAuth callback
- `GET /oauth/status` - Check GHL connection status (authenticated)
- `DELETE /oauth/disconnect` - Disconnect GHL integration (authenticated)

## Technologies Used

- **Framework**: NestJS
- **Database**: SQLite with Prisma ORM
- **Authentication**: JWT with Passport
- **API Documentation**: Swagger/OpenAPI
- **Integration**: GoHighLevel API Client
- **Language**: TypeScript
