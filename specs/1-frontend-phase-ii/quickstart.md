# Quickstart Guide: Phase II Frontend Implementation

**Date**: 2026-01-08
**Feature**: Phase II Frontend - Todo Application
**Branch**: `1-frontend-phase-ii`

## Quick Links

- **Specification**: [spec.md](./spec.md) — User stories, requirements, success criteria
- **Implementation Plan**: [plan.md](./plan.md) — Phases, architecture, design decisions
- **Research**: [research.md](./research.md) — Technology choices and rationales
- **Data Model**: [data-model.md](./data-model.md) — Entities, state, types, validation
- **API Contracts**:
  - [contracts/auth-endpoints.md](./contracts/auth-endpoints.md) — Authentication API
  - [contracts/task-endpoints.md](./contracts/task-endpoints.md) — Task management API
- **Code**: [frontend/](../../frontend/) — Next.js implementation

## Phase II Scope

**What's Included**:
- ✅ User authentication (signup, login, logout)
- ✅ Task management (create, read, update, delete, complete)
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Accessibility (WCAG AA)
- ✅ Professional UI with Tailwind CSS
- ✅ JWT token-based authentication

**What's Excluded** (Phase III+):
- ❌ Dark mode
- ❌ User profiles or settings
- ❌ Task categories or tags
- ❌ Task scheduling or reminders
- ❌ Offline functionality
- ❌ Server-side rendering

## Technology Stack

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| Framework | Next.js | 16+ | App Router, SSR-capable |
| Language | TypeScript | 5.x | Type safety |
| UI Library | React | 18+ | Component library |
| Styling | Tailwind CSS | 3+ | Utility-first CSS |
| Forms | React Hook Form | Latest | Efficient form handling |
| Auth | Better Auth | Latest | JWT management |
| HTTP | Fetch API | Native | API requests |
| State | React hooks | Native | useState, useContext |

## Project Structure

```
frontend/
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── login/page.tsx
│   │   │   └── signup/page.tsx
│   │   ├── (protected)/
│   │   │   ├── tasks/page.tsx
│   │   │   └── layout.tsx
│   │   ├── layout.tsx
│   │   └── error.tsx
│   ├── components/
│   │   ├── auth/
│   │   │   ├── LoginForm.tsx
│   │   │   ├── SignupForm.tsx
│   │   │   └── ProtectedRoute.tsx
│   │   ├── tasks/
│   │   │   ├── TaskList.tsx
│   │   │   ├── TaskItem.tsx
│   │   │   ├── CreateTaskModal.tsx
│   │   │   └── EditTaskModal.tsx
│   │   ├── common/
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Modal.tsx
│   │   │   └── LoadingSpinner.tsx
│   │   └── layout/
│   │       ├── Header.tsx
│   │       └── Navigation.tsx
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   └── useTasks.ts
│   ├── context/
│   │   └── AuthContext.tsx
│   ├── lib/
│   │   ├── api.ts
│   │   ├── validation.ts
│   │   └── auth.ts
│   ├── types/
│   │   ├── auth.ts
│   │   └── task.ts
│   └── styles/
│       └── globals.css
├── tailwind.config.js
├── tsconfig.json
├── next.config.js
└── package.json
```

## Environment Setup

### Prerequisites

- Node.js 18+
- npm or yarn
- Git

### Installation

```bash
# Clone repository
git clone <repo-url>
cd Fullstack-Todo-app

# Switch to feature branch
git checkout 1-frontend-phase-ii

# Install dependencies
cd frontend
npm install

# Create environment file
cp .env.example .env.local
```

### Environment Variables

```env
# .env.local
NEXT_PUBLIC_API_URL=http://localhost:8000
```

**Note**: `NEXT_PUBLIC_` prefix makes variable accessible in browser (safe for public URLs)

### Development Server

```bash
npm run dev
# Opens http://localhost:3000
```

### Build & Production

```bash
npm run build
npm run start
```

## API Integration

### Backend API Expected

Frontend expects these endpoints from backend:

**Authentication**:
- `POST /api/auth/signup` — Register user
- `POST /api/auth/login` — Login user
- `POST /api/auth/logout` — Logout (optional)

**Tasks**:
- `GET /api/tasks` — Fetch user's tasks
- `POST /api/tasks` — Create task
- `PUT /api/tasks/{id}` — Update task
- `DELETE /api/tasks/{id}` — Delete task
- `PATCH /api/tasks/{id}/complete` — Toggle completion

See [contracts/](./contracts/) directory for detailed API specifications.

### API Client Usage

```typescript
// lib/api.ts - Centralized API client
import { apiClient } from '@/lib/api';

// All requests automatically include JWT token
const tasks = await apiClient.get('/api/tasks');
const newTask = await apiClient.post('/api/tasks', { title: 'New task' });
const updated = await apiClient.put(`/api/tasks/${id}`, { completed: true });
await apiClient.delete(`/api/tasks/${id}`);
```

## Authentication Flow

### Signup
1. User fills signup form (email, password, password confirmation)
2. Client validates form locally
3. Client sends `POST /api/auth/signup` with email and password
4. Backend validates, creates user, issues JWT
5. Frontend stores JWT in HttpOnly cookie
6. Frontend redirects to login page

### Login
1. User fills login form (email, password)
2. Client validates form locally
3. Client sends `POST /api/auth/login` with email and password
4. Backend validates, issues JWT
5. Frontend stores JWT in HttpOnly cookie
6. Frontend redirects to `/tasks` dashboard

### Protected Routes
1. Unauthenticated users accessing `/tasks` → redirect to `/login`
2. Token attached automatically to all API requests
3. Backend validates token; returns 401 if invalid/expired
4. Frontend catches 401 → logout → redirect to `/login`

## Key Features to Implement

### User Authentication ✅ P1
- [ ] Signup form with email/password validation
- [ ] Login form with email/password
- [ ] Logout functionality
- [ ] JWT token management (storage, refresh, expiration)
- [ ] Protected route enforcement
- [ ] Auto-logout on token expiration

### Task Dashboard ✅ P1
- [ ] Task list display with all user's tasks
- [ ] Empty state when no tasks
- [ ] Loading state while fetching
- [ ] Create task button and modal

### Task Operations ✅ P1
- [ ] Create new task (form validation)
- [ ] Edit existing task (pre-fill, update)
- [ ] Delete task (with confirmation)
- [ ] Mark task as complete/incomplete (checkbox)
- [ ] Visual distinction of completed tasks

### UI/UX Polish ✅ P2
- [ ] Responsive design (mobile, tablet, desktop)
- [ ] Accessibility (keyboard nav, ARIA labels, contrast)
- [ ] Loading indicators for all async operations
- [ ] Error messages (user-friendly, actionable)
- [ ] Success messages (toast notifications)
- [ ] Smooth transitions and animations

## Development Workflow

### 1. Start with Foundation
```bash
# Set up Next.js app structure
npm run dev
# Create (auth) and (protected) layout groups
# Implement root layout
```

### 2. Implement Authentication
```typescript
// Create AuthContext for global state
// Create useAuth hook for accessing auth state
// Implement LoginForm and SignupForm components
// Implement ProtectedRoute wrapper
// Create api.ts client with JWT attachment
```

### 3. Implement Task Management
```typescript
// Create Task components (List, Item, Create, Edit)
// Create useTasks hook for task operations
// Implement tasks page (/tasks)
// Test CRUD operations
```

### 4. Polish & Test
```typescript
// Add responsive design adjustments
// Test accessibility with keyboard/screen reader
// Add loading and error states
// Test all acceptance scenarios from spec
```

## Testing Checklist

### Authentication ✅
- [ ] Signup with valid data creates account
- [ ] Signup validation shows errors (invalid email, mismatch passwords, etc.)
- [ ] Login with valid credentials succeeds
- [ ] Login with invalid credentials shows error
- [ ] Token stored in HttpOnly cookie
- [ ] Protected route redirects unauthenticated users
- [ ] Logout clears token and auth state
- [ ] Expired token triggers redirect to login

### Task Management ✅
- [ ] Task list displays all user's tasks
- [ ] Creating task updates list immediately
- [ ] Editing task updates content
- [ ] Deleting task removes from list
- [ ] Completing task toggles status
- [ ] Empty state message shown when no tasks
- [ ] Loading state visible during API calls

### UI/UX ✅
- [ ] Mobile layout functional and readable (375px)
- [ ] Tablet layout optimized (768px)
- [ ] Desktop layout properly centered (1440px)
- [ ] All buttons have visible focus states
- [ ] Tab navigation works throughout
- [ ] Form error messages announced by screen readers
- [ ] Loading indicators visible during async operations
- [ ] All interactions feel responsive (< 1s)

### Performance ✅
- [ ] Initial page load < 2s
- [ ] API operations < 1s
- [ ] Form feedback < 500ms
- [ ] Core Web Vitals pass (LCP, FID, CLS)
- [ ] No layout shifts during load

## Acceptance Criteria Validation

All 26+ acceptance scenarios from [spec.md](./spec.md) must pass:

**User Story 1** (Signup): 6 scenarios
**User Story 2** (Login): 7 scenarios
**User Story 3** (Tasks Dashboard): 6 scenarios
**User Story 4** (Create Task): 6 scenarios
**User Story 5** (Edit Task): 5 scenarios
**User Story 6** (Logout): 2 scenarios

See spec.md for detailed acceptance scenarios.

## Code Quality Standards

### TypeScript
- Strict mode enabled
- No `any` types without justification
- All interfaces/types defined in `src/types/`

### Components
- Functional components only
- React hooks for state management
- Memoization where necessary (React.memo)
- Proper prop typing

### Styling
- Tailwind CSS utilities only
- Mobile-first responsive design
- Consistent spacing and sizing
- Accessible color contrasts

### Accessibility
- Semantic HTML
- Proper form labels and ARIA
- Keyboard navigation
- Screen reader compatible

### Code Style
- ESLint configuration followed
- Prettier formatting applied
- Descriptive variable names
- Comments for complex logic

## Common Issues & Solutions

### Issue: Token not attached to API requests
**Solution**: Verify api.ts correctly reads token from cookies and attaches to Authorization header

### Issue: Protected routes not working
**Solution**: Ensure ProtectedRoute/layout.tsx checks auth context and redirects unauthenticated users

### Issue: Responsive design broken on mobile
**Solution**: Use mobile-first Tailwind classes (no prefix = mobile, `md:` = tablet, `lg:` = desktop)

### Issue: Accessibility failures
**Solution**: Verify semantic HTML, ARIA labels, focus indicators, color contrast (min 4.5:1)

### Issue: Session expires but user not logged out
**Solution**: Check 401 handling in api.ts; should trigger logout and redirect

## Next Steps

1. ✅ Read and understand spec.md (acceptance criteria)
2. ✅ Review plan.md (implementation strategy)
3. ✅ Study research.md (technology decisions)
4. ✅ Review data-model.md (entities and state)
5. ✅ Read API contracts (auth-endpoints.md, task-endpoints.md)
6. → Set up frontend project structure
7. → Implement authentication (signup, login, logout)
8. → Implement task management (CRUD)
9. → Add responsive design and accessibility
10. → Run acceptance scenario tests
11. → Get code review and spec validation

## Resources

- **Next.js Docs**: https://nextjs.org/docs
- **React Docs**: https://react.dev
- **TypeScript Docs**: https://www.typescriptlang.org/docs/
- **Tailwind CSS Docs**: https://tailwindcss.com
- **React Hook Form**: https://react-hook-form.com
- **Better Auth**: https://betterauth.dev
- **WCAG 2.1 AA**: https://www.w3.org/WAI/WCAG21/quickref/
- **Spec**: [spec.md](./spec.md)
- **API Contracts**: [contracts/](./contracts/)

## Support & Questions

For implementation questions:
1. Check the relevant documentation (spec.md, plan.md, research.md)
2. Review data-model.md for type definitions
3. Check contracts/ for API specifications
4. Refer to references in comments for external resources

---

**Ready to implement?** Start with setup and follow the Development Workflow above!
