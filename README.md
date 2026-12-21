# ServiceHub – Frontend

The frontend of ServiceHub is a responsive web application that allows customers to discover local services, make bookings, and manage their accounts. Service providers can manage their services and bookings, while administrators can manage the platform.

## Technology Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- DaisyUI
- Lucide React
- React Toastify

## Features

### Public Pages
- Home
- Services
- About Us
- Contact
- FAQ
- Privacy Policy
- Terms & Conditions

### Customer Dashboard
- Dashboard overview
- Browse and save services
- Manage bookings
- Submit reviews and ratings
- Profile management
- Account settings
- Support

### Provider Dashboard
- Dashboard overview
- Create and manage services
- Manage customer bookings
- Update booking statuses
- Profile management
- Account settings
- Support

### Admin Dashboard
- Dashboard overview
- User management
- Provider management
- Service approval and management
- Booking management
- Support management
- Platform settings

## Installation

### 1. Navigate to Frontend

```bash
cd frontend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Variables

Create a `.env.local` file in the frontend root directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:5001/api
```

For production, replace the URL with your deployed backend API URL.

### 4. Run Development Server

```bash
npm run dev
```

Open:

http://localhost:3000

### 5. Build for Production

```bash
npm run build
```

## Backend Integration

The frontend communicates with the ServiceHub REST API using HTTP requests.

Configure the backend API URL through `NEXT_PUBLIC_API_URL`.

## User Roles

- CUSTOMER
- PROVIDER
- ADMIN

## Project Structure

```text
frontend/
├── public/
├── src/
│   ├── app/
│   ├── components/
│   ├── hooks/
│   ├── lib/
│   └── ...
├── package.json
├── next.config.ts
└── tsconfig.json
```

## Important Notes

- Keep environment variables private.
- The backend server must be running for API-dependent features to work locally.
- Do not expose authentication secrets in frontend code.

## Project Information

**Project:** ServiceHub – Local Service Booking & Management Platform  
**Type:** Frontend Application  
**Framework:** Next.js

**ServiceHub – Making Everyday Life Easier.**