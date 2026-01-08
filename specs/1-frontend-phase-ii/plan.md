# Implementation Plan: Phase II Frontend - Todo Application

**Branch**: `1-frontend-phase-ii` | **Date**: 2026-01-08 | **Spec**: `specs/1-frontend-phase-ii/spec.md`

**Input**: Feature specification from `/specs/1-frontend-phase-ii/spec.md`

## Summary

Implement a professional, fully-functional Phase II Todo Frontend using Next.js 16+ (App Router), TypeScript, Tailwind CSS, and Better Auth JWT authentication. The frontend will deliver complete user authentication (signup/login/logout) and task management capabilities (create, read, update, delete, complete) with responsive design (mobile/tablet/desktop), accessibility compliance (WCAG AA), and polished UX with loading states, error handling, and form validation. All implementation strictly adheres to specification @specs/1-frontend-phase-ii/spec.md with code references and audit trail enforcement per Constitution v1.1.0.

## Technical Context

**Language/Version**: TypeScript 5.x with Next.js 16+ and React 18+
**Primary Dependencies**: Next.js (App Router), React, Tailwind CSS, Better Auth, React Hook Form, TypeScript
**Storage**: Client-side state management (React hooks + Context API); persistent JWT token in HttpOnly cookies
**Testing**: Jest + React Testing Library (integration tests in Phase III)
**Target Platform**: Modern web browsers (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)
**Project Type**: Monorepo (frontend layer within fullstack app)
**Performance Goals**: Initial load < 2s, API operations < 1s, form feedback < 500ms, Core Web Vitals compliant
**Constraints**: Responsive on 375px-1440px viewports, WCAG AA accessibility, no external UI component libraries (Tailwind only), type-safe throughout
**Scale/Scope**: 3 pages (login, signup, tasks), 8+ reusable components, 6 user stories, ~50 screens/states

## Constitution Check

**Gate Status**: ✅ PASS (No violations; full alignment with Phase II Constitution v1.1.0)

**Verified Principles**:
- ✅ **I. Project Structure**: Frontend implementation within monorepo /frontend layer; specs referenced via @specs/1-frontend-phase-ii notation
- ✅ **II. Agent Responsibilities**: Frontend Engineer agent responsible; implements within spec boundaries; security & auth validated by dedicated agent
- ✅ **III. Spec Governance**: All pages, components, API integration referenced to spec @specs/1-frontend-phase-ii/spec.md; no deviations without ADR
- ✅ **IV. Security & Authentication**: JWT tokens managed securely; tokens attached to all API requests; 401/403 handling enforced
- ✅ **V. Integration & Testing**: Integration Tester validates acceptance scenarios; all spec violations reported with line references
- ✅ **VI. Phase Compliance**: Phase II focused; Task CRUD + Authentication only; Phase III explicitly blocked until Phase II complete
- ✅ **VII. Cross-Layer Communication**: All code references specs via `@specs/1-frontend-phase-ii/*` comments; no assumptions outside specs

**No complexity violations**: Frontend is single-layer web app; standard three-page structure with reusable components; complexity is appropriate and justified.

## Project Structure

### Documentation (this feature)

```text
specs/1-frontend-phase-ii/
├── spec.md                      # Feature specification (acceptance scenarios, requirements)
├── plan.md                      # This file (implementation architecture)
├── research.md                  # Phase 0 research (dependencies, patterns)
├── data-model.md                # Phase 1 data model (entities, state)
├── quickstart.md                # Phase 1 quickstart guide
├── contracts/                   # Phase 1 API contracts
│   ├── auth-endpoints.md
│   └── task-endpoints.md
├── checklists/
│   └── requirements.md          # ✅ APPROVED specification quality checklist
└── tasks.md                     # Phase 2 output (actionable implementation tasks)
```

### Source Code (frontend directory)

```text
frontend/
├── src/
│   ├── app/                     # Next.js App Router
│   │   ├── (auth)/              # Auth layout group
│   │   │   ├── login/
│   │   │   │   └── page.tsx     # Login page
│   │   │   └── signup/
│   │   │       └── page.tsx     # Signup page
│   │   ├── (protected)/         # Protected routes group
│   │   │   ├── tasks/
│   │   │   │   └── page.tsx     # Tasks dashboard
│   │   │   └── layout.tsx       # Protected layout (enforces auth)
│   │   ├── layout.tsx           # Root layout
│   │   └── error.tsx            # Global error boundary
│   ├── components/
│   │   ├── auth/                # Auth components
│   │   │   ├── LoginForm.tsx
│   │   │   ├── SignupForm.tsx
│   │   │   └── ProtectedRoute.tsx
│   │   ├── tasks/               # Task components
│   │   │   ├── TaskList.tsx
│   │   │   ├── TaskItem.tsx
│   │   │   ├── CreateTaskModal.tsx
│   │   │   └── EditTaskModal.tsx
│   │   ├── common/              # Shared components
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── TextArea.tsx
│   │   │   ├── LoadingSpinner.tsx
│   │   │   ├── ErrorMessage.tsx
│   │   │   ├── SuccessMessage.tsx
│   │   │   └── Modal.tsx
│   │   └── layout/
│   │       ├── Header.tsx
│   │       └── Navigation.tsx
│   ├── hooks/
│   │   ├── useAuth.ts           # Auth context hook
│   │   ├── useTasks.ts          # Task fetching/mutation hook
│   │   └── useForm.ts           # Form validation helper
│   ├── context/
│   │   ├── AuthContext.tsx      # Auth state provider
│   │   └── TasksContext.tsx     # Tasks state provider (optional)
│   ├── lib/
│   │   ├── api.ts               # API client with JWT attachment
│   │   ├── validation.ts        # Form validation helpers
│   │   └── auth.ts              # Better Auth integration
│   ├── styles/
│   │   └── globals.css          # Global Tailwind styles
│   └── types/
│       ├── auth.ts              # Auth types
│       └── task.ts              # Task types
├── public/
│   └── favicon.ico
├── tailwind.config.js           # Tailwind configuration
├── tsconfig.json                # TypeScript configuration
├── next.config.js               # Next.js configuration
├── package.json
└── README.md
```

**Structure Decision**: Selected Option 2 (Web application with frontend/backend separation). Monorepo organization allows independent frontend layer development; Next.js App Router provides modern routing and layouts; Tailwind CSS enables responsive design from primitives; Better Auth library handles client-side JWT management.

## Key Design Decisions

### 1. Authentication & Authorization Strategy
**Decision**: JWT tokens in HttpOnly cookies with Better Auth client library
**Rationale**: HttpOnly cookies prevent XSS attacks; Better Auth provides battle-tested JWT handling; stateless authentication aligns with REST best practices
**Reference**: @specs/1-frontend-phase-ii/spec.md (FR-007, FR-008, FR-009)

### 2. State Management
**Decision**: React hooks (useState, useContext) with optional custom hooks for data fetching
**Rationale**: Lightweight for Phase II scope; Context API for auth state; easy to migrate to Redux/Zustand later
**Reference**: @specs/1-frontend-phase-ii/spec.md (Technical Stack)

### 3. Routing & Layout Groups
**Decision**: Next.js App Router with layout groups ((auth), (protected))
**Rationale**: Clean separation of authenticated vs. public routes; layout groups enable shared UI structure; automatically handles route protection
**Reference**: @specs/1-frontend-phase-ii/spec.md (Pages & Layouts requirement)

### 4. Component Architecture
**Decision**: Small, composable Tailwind-based components; no external UI library
**Rationale**: Tailwind CSS provides design system primitives; composable components enable reuse (Button, Input, Modal, LoadingSpinner); ensures full control over styling and accessibility
**Reference**: @specs/1-frontend-phase-ii/spec.md (Constraints section)

### 5. Error Handling & User Feedback
**Decision**: Global error boundary + component-level error messages; loading spinners for all async operations
**Rationale**: Spec requires loading/error states visible to users; 401 errors trigger auto-logout; user-friendly messages (no stack traces)
**Reference**: @specs/1-frontend-phase-ii/spec.md (FR-022, FR-021, Edge Cases)

### 6. Form Validation
**Decision**: Client-side validation with React Hook Form; TypeScript types enforce contracts
**Rationale**: Fast feedback (< 500ms); prevents invalid submissions; TypeScript ensures type safety
**Reference**: @specs/1-frontend-phase-ii/spec.md (FR-001, FR-018, Success Criteria SC-005)

## Implementation Phases

### Phase 0: Research & Foundation (1 day)
**Objective**: Resolve technical unknowns; establish build foundation

**Tasks**:
1. [ ] Research Better Auth JWT implementation patterns for Next.js
2. [ ] Document API endpoint contracts (@specs/api/rest-endpoints.md)
3. [ ] Verify Tailwind CSS responsive breakpoints and accessibility utilities
4. [ ] Set up TypeScript strict mode and ESLint configuration
5. [ ] Create research.md with findings and architecture decisions

**Output**: research.md, API contracts documentation

**Gate**: No unresolved dependencies; all technical choices documented

---

### Phase 1: Architecture & Design (1-2 days)
**Objective**: Define data models, component contracts, and implementation approach

**Tasks**:
1. [ ] Create data-model.md with User, Task, AuthToken entities
2. [ ] Document API contracts in contracts/auth-endpoints.md and contracts/task-endpoints.md
3. [ ] Design component hierarchy and prop contracts
4. [ ] Create quickstart.md with setup instructions
5. [ ] Establish folder structure and configuration files
6. [ ] Create TypeScript types (auth.ts, task.ts)

**Output**: data-model.md, contracts/, quickstart.md, project scaffold

**Gate**: Data models and contracts approved; technical context complete

---

### Phase 2: Implementation - Authentication (2-3 days)
**Objective**: Implement signup, login, and session management

**Tasks**:
1. [ ] Implement AuthContext for global auth state
2. [ ] Implement useAuth hook with JWT token management
3. [ ] Create api.ts client with automatic JWT attachment
4. [ ] Build LoginForm component with validation
5. [ ] Build SignupForm component with validation
6. [ ] Implement ProtectedRoute wrapper for auth enforcement
7. [ ] Create login page (/login)
8. [ ] Create signup page (/signup)
9. [ ] Implement auto-logout on token expiration (401 handling)
10. [ ] Add loading and error states to auth forms

**Output**: Login/Signup pages fully functional with JWT authentication

**Spec References**: @specs/1-frontend-phase-ii/spec.md (User Story 1, 2, 6; FR-006 through FR-010, FR-020)

**Validation Checkpoints**:
- ✅ Signup: Form validation, error messages, success redirect
- ✅ Login: Authentication success, invalid credentials error, session expired handling
- ✅ Auth Context: Token persists across page reloads, logout clears state
- ✅ Protected Routes: Unauthenticated users redirected to login

---

### Phase 3: Implementation - Task Management (3-4 days)
**Objective**: Implement task CRUD operations with full UI/UX

**Tasks**:
1. [ ] Create useTasks hook for fetching and managing tasks
2. [ ] Build TaskList component to display tasks
3. [ ] Build TaskItem component with complete/delete actions
4. [ ] Build CreateTaskModal component
5. [ ] Build EditTaskModal component
6. [ ] Create tasks page (/tasks) with dashboard layout
7. [ ] Implement task creation form and API integration
8. [ ] Implement task editing form and API integration
9. [ ] Implement task completion toggle (checkbox)
10. [ ] Implement task deletion with success message
11. [ ] Add empty state messaging (no tasks)
12. [ ] Add loading skeletons for task list

**Output**: Tasks dashboard fully functional with CRUD operations

**Spec References**: @specs/1-frontend-phase-ii/spec.md (User Story 3, 4, 5; FR-012 through FR-019)

**Validation Checkpoints**:
- ✅ Task List: Displays all user's tasks; empty state when no tasks
- ✅ Task Create: Form validation, API integration, success feedback
- ✅ Task Edit: Pre-fills current data, updates on save, error handling
- ✅ Task Complete: Checkbox toggles completion, visual distinction
- ✅ Task Delete: Removal from list, success message

---

### Phase 4: Responsive Design & Accessibility (2-3 days)
**Objective**: Ensure mobile-first responsive design and WCAG AA compliance

**Tasks**:
1. [ ] Implement mobile-first responsive layout (375px, 768px, 1440px)
2. [ ] Add focus indicators and keyboard navigation
3. [ ] Implement ARIA labels and descriptions
4. [ ] Test color contrast ratios (WCAG AA minimum)
5. [ ] Add alt text to icons/images
6. [ ] Verify form accessibility (labels, error announcements)
7. [ ] Test on mobile browsers (iOS Safari, Chrome Android)
8. [ ] Add media query animations (prefers-reduced-motion)

**Output**: Responsive, accessible UI on all breakpoints

**Spec References**: @specs/1-frontend-phase-ii/spec.md (Success Criteria SC-006, SC-007, SC-012; Accessibility section)

**Validation Checkpoints**:
- ✅ Mobile (375px): Single column, touch-friendly buttons, readable text
- ✅ Tablet (768px): Optimized spacing, proper form field sizing
- ✅ Desktop (1440px): Centered layout, optimal line lengths
- ✅ Keyboard Navigation: TAB/SHIFT+TAB works throughout
- ✅ Screen Reader: All elements have proper labels

---

### Phase 5: UX Polish & Performance (2 days)
**Objective**: Optimize performance, smooth interactions, and visual polish

**Tasks**:
1. [ ] Implement button hover/active/disabled states
2. [ ] Add smooth transitions and animations
3. [ ] Implement loading state spinners for all async operations
4. [ ] Add success/error toast messages
5. [ ] Implement form field validation feedback (real-time)
6. [ ] Optimize component re-renders (React.memo, useMemo)
7. [ ] Implement code splitting for pages
8. [ ] Test Core Web Vitals (LCP, FID, CLS < thresholds)
9. [ ] Add skeleton loaders for data fetches
10. [ ] Verify performance on slow connections (3G simulation)

**Output**: Polished, performant UI with smooth interactions

**Spec References**: @specs/1-frontend-phase-ii/spec.md (Success Criteria SC-001 through SC-011)

**Validation Checkpoints**:
- ✅ Initial Load: < 2s on standard broadband
- ✅ API Operations: < 1s response + UI update
- ✅ Form Feedback: < 500ms validation messages
- ✅ Core Web Vitals: LCP < 2.5s, FID < 100ms, CLS < 0.1

---

## Integration Points with Backend

### API Endpoints Expected (per @specs/api/rest-endpoints.md)

**Authentication**:
- `POST /api/auth/signup` — Register new user
- `POST /api/auth/login` — Authenticate user, return JWT
- `POST /api/auth/logout` — Invalidate session (optional)

**Tasks**:
- `GET /api/tasks` — Fetch all user's tasks
- `POST /api/tasks` — Create new task
- `PUT /api/tasks/{id}` — Update task
- `DELETE /api/tasks/{id}` — Delete task
- `PATCH /api/tasks/{id}/complete` — Toggle completion status

**Error Responses**:
- `401 Unauthorized` — Token missing/expired/invalid
- `403 Forbidden` — Insufficient permissions
- `400 Bad Request` — Validation error
- `500 Internal Server Error` — Server error (generic message)

### Frontend ← → Backend Data Contract

```typescript
// Auth
interface SignupRequest { email: string; password: string; }
interface LoginRequest { email: string; password: string; }
interface AuthResponse { token: string; user: { id: string; email: string; }; }

// Tasks
interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

interface CreateTaskRequest { title: string; description?: string; }
interface UpdateTaskRequest { title?: string; description?: string; completed?: boolean; }
interface TasksResponse { tasks: Task[]; }
```

## Testing Strategy

### Unit Tests (Phase III)
- Component rendering and prop validation
- Form validation logic
- Custom hook behavior (useAuth, useTasks)

### Integration Tests (Phase III)
- Authentication flow (signup → login → access protected route)
- Task CRUD operations end-to-end
- Error handling (401, 403, 500 responses)

### Manual Acceptance Testing (Phase II)
- All 26+ acceptance scenarios in spec verified
- Edge cases tested (token expiration, rapid submission, network errors)
- Responsive design validated on multiple devices
- Accessibility checklist verified

## Deployment & Environment

### Environment Variables
```env
NEXT_PUBLIC_API_URL=http://localhost:8000  # Backend API endpoint
NEXT_PUBLIC_JWT_SECRET=<from-backend>      # JWT secret for client-side validation (optional)
```

### Build & Deployment
- `npm run build` — Production build
- `npm run start` — Run production server
- `npm run dev` — Development server

### Browser Support
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari 14+, Chrome Android 90+)

## Success Metrics

✅ **Functional Completeness**: All 6 user stories fully implemented with acceptance scenarios passing
✅ **Spec Compliance**: Zero deviations from @specs/1-frontend-phase-ii/spec.md (all FRs implemented)
✅ **Performance**: Initial load < 2s, API operations < 1s, form feedback < 500ms
✅ **Responsiveness**: Functional and visually correct on 375px, 768px, 1440px viewports
✅ **Accessibility**: WCAG AA compliance verified; keyboard navigation functional
✅ **Security**: JWT tokens managed securely; no sensitive data exposed; all requests authenticated
✅ **Code Quality**: TypeScript strict mode, ESLint compliance, no console errors/warnings
✅ **UX Polish**: Smooth interactions, clear loading/error states, professional design

## Risk Mitigation

| Risk | Mitigation | Owner |
|------|-----------|-------|
| JWT token expiration during user interaction | Implement auto-refresh or redirect to login with clear message | Frontend Engineer |
| API integration issues | Define contracts early; mock API for UI development | Frontend Engineer + Backend Engineer |
| Responsive design issues on mobile | Test early and often; mobile-first CSS approach | Frontend Engineer |
| Accessibility failures | Use semantic HTML; test with screen readers; WCAG checker tools | Frontend Engineer |
| Performance degradation | Code splitting; lazy loading; Core Web Vitals monitoring | Frontend Engineer |
| Browser compatibility issues | Test on target browsers early; use feature detection | Frontend Engineer |

## Assumptions

1. Backend API endpoints are implemented per @specs/api/rest-endpoints.md before frontend integration
2. JWT token issued by backend includes `exp` claim for expiration validation
3. Backend enforces user-scoped task access (frontend trusts backend for authorization)
4. Tailwind CSS is already configured in Next.js project
5. Better Auth library is compatible with backend's JWT implementation
6. No offline functionality required (online-only in Phase II)

## Out of Scope

- Backend API implementation
- Database schema or migrations
- User profile pages or settings
- Task categories, tags, or advanced filtering
- Task scheduling or reminders
- Dark mode (future phase)
- Mobile app (web-only)
- Server-side rendering (CSR in Phase II; can optimize later)

---

## Next Steps

1. ✅ Phase 0 Research: Complete research.md and resolve technical unknowns
2. ✅ Phase 1 Design: Create data-model.md and API contracts
3. → Phase 2 Implementation: Run `/sp.tasks` to generate actionable task list for development
4. → Phase 2 Execution: Frontend Engineer implements tasks sequentially per task dependencies
5. → Phase 3 Testing: Integration Tester validates all acceptance scenarios against spec
6. → Phase 3 Review: Orchestrator confirms spec compliance before Phase III initiation
