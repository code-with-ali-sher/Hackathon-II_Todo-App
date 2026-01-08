# Phase II Todo Frontend

Professional, fully-functional Todo Frontend built with Next.js 16+, TypeScript, Tailwind CSS, and Better Auth JWT authentication.

## Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Create environment file
cp .env.example .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build production bundle
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier
- `npm run type-check` - Run TypeScript type checking
- `npm run test` - Run tests
- `npm run test:watch` - Run tests in watch mode

## Project Structure

```
frontend/
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── (auth)/         # Auth routes (public)
│   │   │   ├── login/
│   │   │   └── signup/
│   │   ├── (protected)/    # Protected routes (require auth)
│   │   │   ├── tasks/
│   │   │   └── layout.tsx
│   │   ├── layout.tsx      # Root layout
│   │   └── error.tsx       # Global error boundary
│   ├── components/          # React components
│   │   ├── auth/           # Auth components
│   │   ├── tasks/          # Task components
│   │   ├── common/         # Shared components
│   │   └── layout/         # Layout components
│   ├── hooks/              # Custom React hooks
│   ├── context/            # React context providers
│   ├── lib/                # Utility functions
│   ├── types/              # TypeScript type definitions
│   └── styles/             # Global styles
├── public/                  # Static assets
└── package.json
```

## Environment Variables

### Required

- `NEXT_PUBLIC_API_URL` - Backend API endpoint (e.g., http://localhost:8000)

### Optional

- `NEXT_PUBLIC_JWT_SECRET` - JWT secret for client-side validation

## Feature Overview

### User Stories

- **Signup (P1)**: Users can create accounts with email/password
- **Login (P1)**: Users can authenticate and receive JWT tokens
- **Tasks Dashboard (P1)**: Users can view their tasks
- **Create Task (P1)**: Users can create new tasks
- **Edit Task (P2)**: Users can edit existing tasks
- **Logout (P2)**: Users can securely log out

### Technology Stack

- **Framework**: Next.js 16+ (App Router)
- **Language**: TypeScript 5+
- **Styling**: Tailwind CSS 3+
- **Authentication**: Better Auth
- **Forms**: React Hook Form
- **API Client**: Fetch API with JWT attachment

## Responsive Design

- Mobile (375px): Single column, touch-friendly
- Tablet (768px): Optimized spacing
- Desktop (1440px): Centered max-width layout

## Accessibility

- WCAG AA compliant
- Keyboard navigation
- Screen reader support
- Semantic HTML
- Proper color contrast

## Security

- JWT token in HttpOnly cookies
- Automatic token attachment to API requests
- 401 handling with auto-logout
- User data isolation
- No hardcoded secrets

## API Integration

Backend API expected endpoints:

- `POST /api/auth/signup` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/tasks` - Fetch user's tasks
- `POST /api/tasks` - Create task
- `PUT /api/tasks/{id}` - Update task
- `DELETE /api/tasks/{id}` - Delete task
- `PATCH /api/tasks/{id}/complete` - Toggle completion

## Specification & Documentation

- **Specification**: [`specs/1-frontend-phase-ii/spec.md`](../specs/1-frontend-phase-ii/spec.md)
- **Implementation Plan**: [`specs/1-frontend-phase-ii/plan.md`](../specs/1-frontend-phase-ii/plan.md)
- **Data Model**: [`specs/1-frontend-phase-ii/data-model.md`](../specs/1-frontend-phase-ii/data-model.md)
- **API Contracts**: [`specs/1-frontend-phase-ii/contracts/`](../specs/1-frontend-phase-ii/contracts/)

## Development

### Code Quality

- TypeScript strict mode enabled
- ESLint configuration
- Prettier formatting
- No console errors/warnings

### Testing

Run Jest tests:

```bash
npm run test
```

## Troubleshooting

### Port already in use

```bash
# Use different port
npm run dev -- -p 3001
```

### Module not found

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### TypeScript errors

```bash
# Type check
npm run type-check

# Ensure tsconfig.json is correct
```

## Performance

- Initial load: < 2s
- API operations: < 1s
- Form feedback: < 500ms
- Core Web Vitals compliant

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## License

MIT

## References

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com)
