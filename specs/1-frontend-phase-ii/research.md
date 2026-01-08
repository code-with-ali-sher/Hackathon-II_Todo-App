# Phase 0 Research: Frontend Architecture & Technology Decisions

**Date**: 2026-01-08
**Feature**: Phase II Frontend - Todo Application
**Branch**: `1-frontend-phase-ii`

## Overview

This document consolidates research on technology choices, best practices, and architectural patterns for the Phase II Todo Frontend implementation.

---

## 1. JWT Authentication & Better Auth Integration

### Decision
Implement JWT authentication using Better Auth client library with HttpOnly cookies for secure token storage.

### Rationale
- **HttpOnly Cookies**: Prevent XSS attacks by making tokens inaccessible to JavaScript; automatically sent with requests
- **Better Auth**: Provides battle-tested JWT handling, automatic token refresh, session management
- **Stateless**: Aligns with REST best practices; no server-side session state needed
- **Standard Approach**: Industry-standard for modern SPAs; compatible with FastAPI backend

### Alternatives Considered
1. **LocalStorage for tokens**: ❌ Rejected (vulnerable to XSS attacks; XSS could steal tokens)
2. **Session cookies**: ❌ Rejected (requires server-side session management; complicates scaling)
3. **OAuth2 flow**: ❌ Rejected (not required for Phase II; adds complexity; can add in Phase III)

### Implementation Details
- Token stored in HttpOnly, Secure, SameSite=Strict cookie
- Token automatically attached to all API requests via Authorization header
- Token expiration triggers automatic redirect to login page
- Refresh token logic implemented for seamless re-authentication
- No token visible in browser DevTools or Application storage

### Reference
- Better Auth docs: https://betterauth.dev
- OWASP JWT Security: https://owasp.org/www-community/attacks/jwt
- @specs/1-frontend-phase-ii/spec.md: FR-007, FR-008, FR-009, FR-020

---

## 2. Next.js App Router vs. Pages Router

### Decision
Use Next.js 16+ App Router with file-based routing and layout groups.

### Rationale
- **Modern Routing**: App Router is the recommended approach for Next.js 13+
- **Layout Groups**: Enable clean separation of (auth) and (protected) route groups without URL impact
- **Built-in Middleware**: Route protection can be implemented via middleware.ts
- **React 18 Features**: Full support for Server Components (future optimization)

### Alternatives Considered
1. **Pages Router**: ❌ Rejected (legacy approach; limited layout flexibility; no layout groups)
2. **Remix**: ❌ Rejected (different ecosystem; learning curve; Phase II focused on speed)
3. **Vite + React Router**: ❌ Rejected (no server-side benefits; adds build complexity)

### Implementation Details
```
app/
  (auth)/
    login/page.tsx
    signup/page.tsx
  (protected)/
    layout.tsx        # Enforces auth check
    tasks/page.tsx
  layout.tsx          # Root layout
```

### Reference
- Next.js App Router: https://nextjs.org/docs/app
- Layout Groups: https://nextjs.org/docs/app/building-your-application/routing/route-groups
- @specs/1-frontend-phase-ii/spec.md: Pages & Layouts requirement

---

## 3. State Management: React Hooks + Context API

### Decision
Use React hooks (useState, useContext, useReducer) with Context API for authentication and task state.

### Rationale
- **Lightweight**: No external dependencies for Phase II scope
- **Native React**: Built-in to React 18+; no learning curve
- **Sufficient for Phase II**: Current requirements don't require Redux/Zustand complexity
- **Flexible Future**: Can migrate to Zustand/Redux in Phase III without code rewrite

### Alternatives Considered
1. **Redux**: ❌ Rejected (overkill for Phase II; boilerplate overhead; can add in Phase III)
2. **Zustand**: ❌ Rejected (external dependency; Phase II scope doesn't require it)
3. **Jotai/Recoil**: ❌ Rejected (atomic state libraries; premature optimization)

### Implementation Pattern
```typescript
// AuthContext.tsx
interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  // Effects handle token from cookies, auto-logout on expiration

  return (
    <AuthContext.Provider value={{user, token, isLoading, login, logout}}>
      {children}
    </AuthContext.Provider>
  );
};
```

### Reference
- React Hooks: https://react.dev/reference/react
- Context API: https://react.dev/reference/react/useContext
- @specs/1-frontend-phase-ii/spec.md: Technical Stack

---

## 4. Form Handling & Validation

### Decision
Use React Hook Form for form state management with TypeScript validation helpers.

### Rationale
- **Performance**: Minimal re-renders; form state managed efficiently
- **DX**: Simple API; minimal boilerplate
- **Validation**: Integrates with zod/yup; TypeScript-first approach
- **Accessibility**: Built-in support for ARIA attributes and error messages

### Alternatives Considered
1. **Formik**: ❌ Rejected (more boilerplate; heavier re-renders; React Hook Form is lighter)
2. **Uncontrolled forms**: ❌ Rejected (harder to validate; less control over UX)
3. **HTML5 validation only**: ❌ Rejected (inconsistent browser support; limited UX feedback)

### Implementation Pattern
```typescript
import { useForm } from 'react-hook-form';

export const LoginForm = () => {
  const { register, handleSubmit, formState: {errors} } = useForm({
    defaultValues: { email: '', password: '' }
  });

  const onSubmit = async (data) => {
    await login(data.email, data.password);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('email', {required: 'Email required'})} />
      {errors.email && <span>{errors.email.message}</span>}
    </form>
  );
};
```

### Validation Helpers
```typescript
// validation.ts
export const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const validateEmail = (email: string) =>
  emailRegex.test(email) ? true : 'Invalid email format';
export const validatePassword = (password: string) =>
  password.length >= 8 ? true : 'Password must be at least 8 characters';
```

### Reference
- React Hook Form: https://react-hook-form.com
- Zod validation: https://zod.dev
- @specs/1-frontend-phase-ii/spec.md: FR-001 through FR-005

---

## 5. Styling: Tailwind CSS Primitives Only

### Decision
Use Tailwind CSS for all styling; build custom components from Tailwind primitives (no external UI libraries).

### Rationale
- **Constraint in Spec**: @specs/1-frontend-phase-ii/spec.md explicitly mandates "no external UI component libraries"
- **Design Control**: Full control over styling; no framework constraints
- **Performance**: CSS utilities are tree-shakeable; small bundle size
- **Consistency**: Single design system across all components

### Alternatives Considered
1. **Material UI / Chakra UI**: ❌ Rejected (violates spec constraint; adds bundle size)
2. **CSS Modules / Styled Components**: ❌ Rejected (Tailwind is faster, more maintainable)
3. **Bootstrap**: ❌ Rejected (heavier; less control; spec mandates Tailwind)

### Component Architecture
```typescript
// Common reusable components built from Tailwind
export const Button = ({ variant, size, children, ...props }) => {
  const baseStyles = 'font-semibold rounded transition-colors';
  const variants = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700',
    secondary: 'bg-gray-200 text-gray-900 hover:bg-gray-300',
  };
  return <button className={`${baseStyles} ${variants[variant]}`} {...props}>{children}</button>;
};
```

### Responsive Design Breakpoints
- `sm`: 640px (mobile landscape)
- `md`: 768px (tablet)
- `lg`: 1024px (desktop)
- `xl`: 1280px (large desktop)
- Mobile-first CSS approach (design for mobile, extend upward)

### Reference
- Tailwind CSS: https://tailwindcss.com
- Responsive Design: https://tailwindcss.com/docs/responsive-design
- @specs/1-frontend-phase-ii/spec.md: Constraints, UI Component Requirements

---

## 6. Responsive Design Strategy

### Decision
Mobile-first responsive design targeting 375px (mobile), 768px (tablet), 1440px (desktop).

### Rationale
- **Mobile-First**: Start with mobile constraints; progressively enhance for larger screens
- **Accessibility**: Forces consideration of touch targets, readability, simplicity
- **Performance**: Smaller devices load faster with optimized layouts
- **Scalability**: Easier to expand from mobile up than to shrink from desktop down

### Breakpoints & Layout Changes
```css
/* Mobile (375px) */
.page { display: grid; grid-template-columns: 1fr; }
.button { padding: 0.75rem; } /* Touch-friendly size */

/* Tablet (768px) - md: prefix */
@media (min-width: 768px) {
  .dashboard-grid { grid-template-columns: repeat(2, 1fr); }
}

/* Desktop (1440px) - lg: prefix */
@media (min-width: 1024px) {
  .max-width { max-width: 1200px; margin: 0 auto; }
}
```

### Viewport Testing
- iPhone SE (375px × 667px)
- iPad (768px × 1024px)
- MacBook (1440px × 900px)
- Tested in Chrome DevTools device emulation + real devices

### Reference
- Mobile-First Approach: https://www.uxpin.com/studio/blog/mobile-first-design/
- @specs/1-frontend-phase-ii/spec.md: Success Criteria SC-006, Responsive Design section

---

## 7. Accessibility (WCAG AA Compliance)

### Decision
Implement WCAG AA accessibility standards throughout frontend.

### Rationale
- **Legal/Compliance**: Many jurisdictions require WCAG AA for public web apps
- **UX**: Accessibility benefits all users (keyboard navigation helps power users)
- **SEO**: Semantic HTML improves search engine indexing
- **Inclusive Design**: Ensures users with disabilities can access features

### WCAG AA Requirements Implementation

| Requirement | Implementation |
|------------|-----------------|
| Semantic HTML | Use `<button>`, `<input>`, `<label>`, not `<div>` |
| Color Contrast | Verify 4.5:1 ratio for text; test with WCAG contrast checker |
| Focus Indicators | Visible `:focus` state on all interactive elements |
| ARIA Labels | Use `aria-label`, `aria-describedby`, `aria-live` where needed |
| Keyboard Navigation | All functionality accessible via TAB/SHIFT+TAB/ENTER |
| Form Accessibility | `<label>` associated with inputs; error messages announced |
| Alt Text | All images have descriptive alt text |
| Skip Links | Optional: skip to main content link |

### Testing Tools
- WAVE Browser Extension: Accessibility audit
- Axe DevTools: Automated accessibility testing
- Screen reader testing: NVDA (Windows), JAWS (paid), VoiceOver (macOS)
- Keyboard-only testing: Navigate site using TAB and ENTER only

### Example Implementation
```typescript
// Form with proper accessibility
<form>
  <label htmlFor="email">Email</label>
  <input
    id="email"
    type="email"
    aria-required="true"
    aria-invalid={hasError}
    aria-describedby="email-error"
  />
  {error && <span id="email-error" role="alert">{error}</span>}
</form>
```

### Reference
- WCAG 2.1 AA: https://www.w3.org/WAI/WCAG21/quickref/
- WebAIM: https://webaim.org
- @specs/1-frontend-phase-ii/spec.md: Success Criteria SC-007, SC-012, Accessibility section

---

## 8. API Integration Pattern

### Decision
Create centralized API client (api.ts) that automatically attaches JWT tokens to all requests.

### Rationale
- **DRY**: Single place to add JWT header; no duplication across components
- **Consistency**: All requests follow same pattern; easier to debug
- **Security**: Ensures tokens never forgotten; enforces HTTPS
- **Error Handling**: Centralized 401/403 handling triggers logout

### Implementation
```typescript
// lib/api.ts
export const apiClient = {
  async request(endpoint: string, options: RequestInit = {}) {
    const token = getTokenFromCookie(); // From Better Auth
    const headers = {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` }),
      ...options.headers,
    };

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${endpoint}`, {
      ...options,
      headers,
    });

    if (response.status === 401) {
      // Token expired or invalid
      logout(); // Clear auth state
      redirect('/login');
    }

    if (!response.ok) {
      throw new APIError(response.status, await response.json());
    }

    return response.json();
  },

  get: (endpoint: string) => apiClient.request(endpoint),
  post: (endpoint: string, body: any) => apiClient.request(endpoint, {
    method: 'POST',
    body: JSON.stringify(body),
  }),
  put: (endpoint: string, body: any) => apiClient.request(endpoint, {
    method: 'PUT',
    body: JSON.stringify(body),
  }),
  delete: (endpoint: string) => apiClient.request(endpoint, { method: 'DELETE' }),
};
```

### Usage in Components
```typescript
const response = await apiClient.post('/api/tasks', {
  title: 'New Task',
  description: 'Task description',
});
```

### Reference
- Fetch API: https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API
- @specs/1-frontend-phase-ii/spec.md: FR-009, FR-022

---

## 9. Error Handling & User Feedback

### Decision
Implement global error boundary + component-level error messages + toast notifications.

### Rationale
- **Resilience**: Errors don't crash app; users see helpful messages
- **UX**: Clear distinction between validation errors, API errors, network errors
- **Debugging**: Error boundaries log to console; easier diagnosis in production

### Implementation Layers

**1. Global Error Boundary (App Router)**
```typescript
// app/error.tsx
export default function Error({error, reset}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4">
      <h1 className="text-2xl font-bold">Something went wrong</h1>
      <button onClick={reset}>Try again</button>
    </div>
  );
}
```

**2. Component-Level Error Messages**
```typescript
{errors.email && (
  <span className="text-red-600 text-sm" role="alert">
    {errors.email.message}
  </span>
)}
```

**3. Toast Notifications**
```typescript
// For success/error feedback during async operations
toast.success('Task created successfully');
toast.error('Failed to create task. Please try again.');
```

**4. API Error Handling**
```typescript
// Catch and handle specific error codes
try {
  await apiClient.post('/api/tasks', data);
} catch (error) {
  if (error.status === 400) {
    // Validation error - display to user
    showValidationError(error.message);
  } else if (error.status === 401) {
    // Unauthorized - handled in api.ts
  } else if (error.status === 500) {
    // Server error - show generic message
    toast.error('Server error. Please try again later.');
  }
}
```

### Reference
- React Error Boundaries: https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary
- @specs/1-frontend-phase-ii/spec.md: FR-022, Edge Cases, Error Path Testing

---

## 10. Performance Optimization Strategy

### Decision
Implement code splitting, lazy loading, image optimization, and Core Web Vitals monitoring.

### Rationale
- **LCP (Largest Contentful Paint)**: < 2.5s required for good UX
- **FID (First Input Delay)**: < 100ms required for responsiveness
- **CLS (Cumulative Layout Shift)**: < 0.1 required to prevent layout jank
- **Code Splitting**: Load only necessary code per route

### Optimization Techniques

**1. Code Splitting**
```typescript
// Lazy load heavy components
const EditTaskModal = dynamic(() => import('@/components/tasks/EditTaskModal'), {
  loading: () => <LoadingSpinner />,
});
```

**2. Image Optimization**
```typescript
// Use Next.js Image component for automatic optimization
import Image from 'next/image';
<Image src="avatar.png" alt="User avatar" width={40} height={40} />
```

**3. Memoization**
```typescript
// Prevent unnecessary re-renders
const TaskItem = React.memo(({ task, onEdit, onDelete }) => {
  return <div>...</div>;
});
```

**4. Bundle Analysis**
```bash
npm install --save-dev @next/bundle-analyzer
# Analyze bundle to identify large dependencies
```

**5. Performance Monitoring**
```typescript
// Next.js built-in Web Vitals reporting
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals';

getCLS(console.log);
getLCP(console.log);
```

### Reference
- Next.js Performance: https://nextjs.org/docs/app/building-your-application/optimizing
- Web Vitals: https://web.dev/vitals/
- @specs/1-frontend-phase-ii/spec.md: Success Criteria SC-001, SC-002, SC-010

---

## 11. TypeScript Configuration

### Decision
Enable TypeScript strict mode for type safety and early error detection.

### Rationale
- **Safety**: Catch type errors at compile time, not runtime
- **DX**: Better IDE autocomplete and refactoring
- **Maintainability**: Self-documenting code; easier to understand intent
- **Quality**: Reduces bugs; enforces consistency

### Configuration (tsconfig.json)
```json
{
  "compilerOptions": {
    "strict": true,
    "exactOptionalPropertyTypes": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "strictFunctionTypes": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noImplicitReturns": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "moduleResolution": "node",
    "module": "esnext",
    "target": "es2020",
    "jsx": "preserve",
    "jsxImportSource": "react",
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

### Type Definitions
```typescript
// types/auth.ts
export interface User {
  id: string;
  email: string;
  createdAt: string;
}

export interface AuthToken {
  token: string;
  expiresIn: number;
}

// types/task.ts
export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}
```

### Reference
- TypeScript Handbook: https://www.typescriptlang.org/docs/
- @specs/1-frontend-phase-ii/spec.md: Output Requirements (Type-safe code)

---

## 12. Development Workflow & Tools

### Decision
Use industry-standard dev tools: ESLint, Prettier, Husky for code quality.

### Rationale
- **Code Quality**: ESLint catches common errors; Prettier enforces consistent formatting
- **CI/CD Ready**: Pre-commit hooks prevent broken code from being committed
- **Team Alignment**: Consistent code style reduces review friction

### Configuration

**ESLint (.eslintrc.json)**
```json
{
  "extends": ["next/core-web-vitals"],
  "rules": {
    "react-hooks/rules-of-hooks": "error",
    "react-hooks/exhaustive-deps": "error",
    "@next/next/no-html-link-for-pages": "off"
  }
}
```

**Prettier (.prettierrc)**
```json
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": true,
  "printWidth": 100,
  "tabWidth": 2
}
```

**Pre-commit Hook (.husky/pre-commit)**
```bash
#!/bin/sh
npm run lint
npm run type-check
```

### Commands
```bash
npm run dev          # Development server
npm run build        # Production build
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript type checking
npm run format       # Run Prettier
```

### Reference
- ESLint: https://eslint.org
- Prettier: https://prettier.io
- Husky: https://typicode.github.io/husky/

---

## 13. Environment Configuration

### Decision
Use Next.js .env.local for development; .env.production for production.

### Rationale
- **Security**: Never commit secrets; use environment variables
- **Flexibility**: Easy to switch between dev/staging/production APIs
- **Standard Practice**: Next.js built-in support for env files

### Environment Variables
```env
# .env.local (development)
NEXT_PUBLIC_API_URL=http://localhost:8000

# .env.production (production)
NEXT_PUBLIC_API_URL=https://api.todotapp.com
```

**Note**: `NEXT_PUBLIC_` prefix makes variables accessible in browser; never prefix secrets with this.

### Reference
- Next.js Environment Variables: https://nextjs.org/docs/app/building-your-application/configuring/environment-variables

---

## 14. Browser Support & Polyfills

### Decision
Support modern browsers (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+); no IE11 support.

### Rationale
- **Spec Requirement**: @specs/1-frontend-phase-ii/spec.md explicitly states modern browser support
- **Simplicity**: No legacy polyfills needed; modern JavaScript features available
- **Performance**: Modern APIs are faster; no polyfill overhead

### Modern JavaScript Features Used
- ES2020+: Optional chaining (`?.`), nullish coalescing (`??`), logical operators
- Fetch API: `fetch()` for HTTP requests (all target browsers support)
- Async/await: Native async support
- Template literals: String interpolation
- Destructuring: Object/array destructuring

### Testing
- Chrome: Latest version
- Firefox: Latest version
- Safari: Latest version (macOS + iOS)
- Edge: Latest version

### Reference
- Can I Use: https://caniuse.com
- MDN Browser Support: https://developer.mozilla.org/
- @specs/1-frontend-phase-ii/spec.md: Browser Support section

---

## Summary of Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Auth | JWT + Better Auth | Secure, stateless, standard |
| Routing | Next.js App Router | Modern, layout groups, built-in middleware |
| State Mgmt | React hooks + Context | Lightweight, sufficient for Phase II |
| Forms | React Hook Form + TypeScript | Performance, DX, type safety |
| Styling | Tailwind CSS primitives | Spec requirement, design control |
| Responsive | Mobile-first 375px-1440px | Accessibility, performance, scalability |
| A11y | WCAG AA compliance | Legal, inclusive, benefits all users |
| API | Centralized client | DRY, consistent, security |
| Errors | Global boundary + toast | Resilience, UX, debugging |
| Perf | Code splitting + monitoring | LCP/FID/CLS compliance |
| Types | TypeScript strict mode | Safety, DX, maintainability |
| Quality | ESLint + Prettier + Husky | Consistency, CI-ready |
| Env | .env.local/.env.production | Security, flexibility, standard |
| Browsers | Modern only (90+) | Simplicity, performance, spec-compliant |

---

## Next Steps

1. ✅ Research completed and consolidated in this document
2. → Create data-model.md with entity definitions and state structure
3. → Create API contracts in contracts/ directory
4. → Set up Next.js project scaffold with configurations
5. → Begin Phase 2 implementation per plan.md
