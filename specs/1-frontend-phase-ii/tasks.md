---
description: "Actionable implementation tasks for Phase II Todo Frontend"
---

# Tasks: Phase II Frontend - Todo Application

**Input**: Design documents from `/specs/1-frontend-phase-ii/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), data-model.md, contracts/

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story?] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Web app**: `frontend/src/`, `frontend/public/`
- Paths shown below follow Next.js App Router structure

---

# Phase 1: Setup & Project Initialization

**Purpose**: Initialize Next.js project structure and configuration

- [ ] T001 Create frontend project structure per plan.md (package.json, tsconfig.json, next.config.js)
- [ ] T002 [P] Install dependencies: next, react, typescript, tailwind, better-auth, react-hook-form
- [ ] T003 [P] Configure TypeScript strict mode (frontend/tsconfig.json)
- [ ] T004 [P] Set up Tailwind CSS configuration (frontend/tailwind.config.js)
- [ ] T005 [P] Create environment configuration files (.env.local with NEXT_PUBLIC_API_URL)
- [ ] T006 [P] Initialize global styles (frontend/src/styles/globals.css with Tailwind base)
- [ ] T007 [P] Set up ESLint and Prettier configuration (frontend/.eslintrc, frontend/.prettierrc)
- [ ] T008 Create Next.js App Router root layout (frontend/src/app/layout.tsx)
- [ ] T009 Create global error boundary (frontend/src/app/error.tsx)
- [ ] T010 Create folder structure for components, hooks, context, types, lib

---

# Phase 2: Foundational Infrastructure (BLOCKING)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T011 [P] Create TypeScript type definitions for User entity (frontend/src/types/auth.ts) - ref: @specs/1-frontend-phase-ii/data-model.md
- [ ] T012 [P] Create TypeScript type definitions for Task entity (frontend/src/types/task.ts) - ref: @specs/1-frontend-phase-ii/data-model.md
- [ ] T013 [P] Create TypeScript type definitions for API requests/responses (frontend/src/types/api.ts)
- [ ] T014 [P] Create validation helper functions (frontend/src/lib/validation.ts) - email, password, task title - ref: @specs/1-frontend-phase-ii/data-model.md
- [ ] T015 Create centralized API client with JWT attachment (frontend/src/lib/api.ts) - handles Bearer token, 401 responses - ref: @specs/1-frontend-phase-ii/plan.md (API Integration Pattern)
- [ ] T016 Create AuthContext for global authentication state (frontend/src/context/AuthContext.tsx) - user, token, isLoading, error, login, logout
- [ ] T017 Create useAuth hook for accessing auth context (frontend/src/hooks/useAuth.ts)
- [ ] T018 Create common reusable Button component (frontend/src/components/common/Button.tsx) - variants, sizes, loading state, accessibility
- [ ] T019 [P] Create common Input component (frontend/src/components/common/Input.tsx) - label, error, helper text, required indicator
- [ ] T020 [P] Create common TextArea component (frontend/src/components/common/TextArea.tsx)
- [ ] T021 [P] Create common LoadingSpinner component (frontend/src/components/common/LoadingSpinner.tsx) - sizes, message
- [ ] T022 [P] Create common ErrorMessage component (frontend/src/components/common/ErrorMessage.tsx)
- [ ] T023 [P] Create common SuccessMessage component (frontend/src/components/common/SuccessMessage.tsx)
- [ ] T024 Create common Modal component (frontend/src/components/common/Modal.tsx) - open/close, title, footer, accessibility

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

# Phase 3: User Story 1 - User Registration & Account Setup (Priority: P1) 🎯 MVP

**Goal**: Enable new users to create accounts with email/password signup

**Independent Test**: Visit /signup, enter valid email + matching passwords, submit, verify redirect to /login with success message. Test validation errors (invalid email, mismatched passwords, short password, duplicate email).

**Reference Spec**: @specs/1-frontend-phase-ii/spec.md (User Story 1, FR-001 through FR-005)

### Implementation for User Story 1

- [ ] T025 [US1] Create SignupForm component (frontend/src/components/auth/SignupForm.tsx)
  - Email, password, password confirmation fields
  - Client-side validation using React Hook Form
  - Submit button with loading state
  - Error message display per field and form-level
  - Password match validation
  - Reference: @specs/1-frontend-phase-ii/spec.md acceptance scenarios 1-6

- [ ] T026 [US1] Create signup page layout (frontend/src/app/(auth)/signup/page.tsx)
  - Route group: (auth) for public routes
  - Form centered on page
  - Link to login page
  - Responsive design

- [ ] T027 [US1] Implement signup API integration (frontend/src/lib/auth.ts - signup function)
  - POST /api/auth/signup with email, password
  - Handle 201 response (create AuthToken, store)
  - Handle 400 response (validation errors - email taken, invalid format, etc.)
  - Return user data
  - Reference: @specs/1-frontend-phase-ii/contracts/auth-endpoints.md (POST /api/auth/signup)

- [ ] T028 [US1] Add signup form validation with error messages (frontend/src/components/auth/SignupForm.tsx)
  - Email format validation: "Please enter a valid email address"
  - Password length validation: "Password must be at least 8 characters"
  - Password match validation: "Passwords do not match"
  - Email required: "Email is required"
  - Password required: "Password is required"
  - Duplicate email handling: "Email already registered" (from backend 400)
  - Reference: @specs/1-frontend-phase-ii/data-model.md (Validation Schema)

- [ ] T029 [US1] Implement loading state on signup submit (frontend/src/components/auth/SignupForm.tsx)
  - Disable submit button during submission
  - Show loading indicator on button
  - Show loading state per spec: "submit button is disabled and shows a loading indicator"
  - Reference: @specs/1-frontend-phase-ii/spec.md scenario 6

- [ ] T030 [US1] Test signup form independently (manual)
  - ✅ Valid signup creates account and redirects to /login
  - ✅ Invalid email shows error
  - ✅ Mismatched passwords show error
  - ✅ Short password shows error
  - ✅ Duplicate email shows error from backend
  - ✅ Loading state visible during submission
  - Reference: @specs/1-frontend-phase-ii/spec.md (User Story 1 acceptance scenarios)

**Checkpoint**: User Story 1 should be fully functional and testable independently

---

# Phase 4: User Story 2 - User Login & Authentication (Priority: P1)

**Goal**: Enable registered users to log in with email/password and receive JWT token

**Independent Test**: Visit /login, enter valid credentials, verify redirect to /tasks with welcome. Test error scenarios (invalid password, non-existent email, missing fields, session expiration).

**Reference Spec**: @specs/1-frontend-phase-ii/spec.md (User Story 2, FR-006 through FR-011, FR-020)

### Implementation for User Story 2

- [ ] T031 [US2] Create LoginForm component (frontend/src/components/auth/LoginForm.tsx)
  - Email and password fields
  - Client-side validation using React Hook Form
  - Submit button with loading state
  - Error message display per field and form-level
  - Reference: @specs/1-frontend-phase-ii/spec.md acceptance scenarios 1-7

- [ ] T032 [US2] Create login page layout (frontend/src/app/(auth)/login/page.tsx)
  - Route group: (auth) for public routes
  - Form centered on page
  - Link to signup page
  - Responsive design

- [ ] T033 [US2] Implement login API integration (frontend/src/lib/auth.ts - login function)
  - POST /api/auth/login with email, password
  - Handle 200 response (create AuthToken, store in context, redirect)
  - Handle 401 response: "Invalid email or password"
  - Handle 400 response (validation errors)
  - Reference: @specs/1-frontend-phase-ii/contracts/auth-endpoints.md (POST /api/auth/login)

- [ ] T034 [US2] Update AuthContext to handle login/logout (frontend/src/context/AuthContext.tsx)
  - login() function calls auth.ts login
  - logout() function clears user, token, redirects to /login
  - isAuthenticated derived state
  - Token expiration check
  - Reference: @specs/1-frontend-phase-ii/data-model.md (AuthContextType)

- [ ] T035 [US2] Add login form validation with error messages (frontend/src/components/auth/LoginForm.tsx)
  - Email required: "Email is required"
  - Password required: "Password is required"
  - Invalid credentials: "Invalid email or password" (from backend 401)
  - Reference: @specs/1-frontend-phase-ii/data-model.md (Login Error Messages)

- [ ] T036 [US2] Implement loading state on login submit (frontend/src/components/auth/LoginForm.tsx)
  - Disable submit button during submission
  - Show loading indicator on button
  - Reference: @specs/1-frontend-phase-ii/spec.md scenario 7

- [ ] T037 [US2] Create ProtectedRoute wrapper component (frontend/src/components/auth/ProtectedRoute.tsx)
  - Redirect unauthenticated users to /login
  - Show loading spinner while checking auth
  - Reference: @specs/1-frontend-phase-ii/spec.md (FR-011)

- [ ] T038 [US2] Create protected layout group (frontend/src/app/(protected)/layout.tsx)
  - Wraps /tasks and other protected routes
  - Uses ProtectedRoute wrapper
  - Enforces authentication before rendering children
  - Reference: @specs/1-frontend-phase-ii/plan.md (Routing & Layout Groups)

- [ ] T039 [US2] Implement 401 error handling in api.ts (frontend/src/lib/api.ts)
  - On 401 response: logout, clear auth context, redirect to /login
  - Show error message: "Your session has expired"
  - Reference: @specs/1-frontend-phase-ii/spec.md scenario 6 (login/US2)

- [ ] T040 [US2] Implement token refresh logic (frontend/src/context/AuthContext.tsx)
  - On app load: check if token in cookie, restore auth state
  - Validate token expiration
  - Auto-logout if expired
  - Reference: @specs/1-frontend-phase-ii/data-model.md (Token Validation)

- [ ] T041 [US2] Test login flow independently (manual)
  - ✅ Valid login succeeds and redirects to /tasks
  - ✅ Invalid credentials show error
  - ✅ Missing email shows "Email is required"
  - ✅ Missing password shows "Password is required"
  - ✅ Session expiration redirects to /login
  - ✅ Token stored in cookie
  - ✅ Protected routes redirect unauthenticated users
  - Reference: @specs/1-frontend-phase-ii/spec.md (User Story 2 acceptance scenarios)

**Checkpoint**: User Stories 1 AND 2 should both work independently. Users can signup and login.

---

# Phase 5: User Story 3 - View and Manage Tasks Dashboard (Priority: P1)

**Goal**: Display authenticated user's tasks with create, edit, complete, delete options

**Independent Test**: Login, view tasks page, verify tasks displayed, test mark complete, delete, create new task.

**Reference Spec**: @specs/1-frontend-phase-ii/spec.md (User Story 3, FR-012 through FR-016, FR-021, FR-023)

### Implementation for User Story 3

- [ ] T042 [US3] Create useTasks hook (frontend/src/hooks/useTasks.ts)
  - Fetch tasks from GET /api/tasks
  - Cache tasks in state
  - Handle loading and error states
  - Provide methods: fetchTasks, createTask, updateTask, deleteTask, toggleTaskComplete
  - Reference: @specs/1-frontend-phase-ii/data-model.md (TasksContextType)

- [ ] T043 [US3] Create TaskList component (frontend/src/components/tasks/TaskList.tsx)
  - Display all tasks in list format
  - Show task title, description, completion status
  - Map over tasks array and render TaskItem for each
  - Loading spinner while fetching
  - Empty state when no tasks: "No tasks yet. Create one to get started!"
  - Reference: @specs/1-frontend-phase-ii/spec.md scenarios 1, 5, 6

- [ ] T044 [US3] Create TaskItem component (frontend/src/components/tasks/TaskItem.tsx)
  - Checkbox for completion status
  - Task title
  - Task description (if provided)
  - Edit button (opens edit modal)
  - Delete button
  - Visual distinction for completed tasks (strikethrough, opacity, or color)
  - Reference: @specs/1-frontend-phase-ii/spec.md scenarios 2, 3, 4

- [ ] T045 [US3] Create tasks page (frontend/src/app/(protected)/tasks/page.tsx)
  - Protected route (requires authentication)
  - Display Header with logout button
  - Display "Create Task" button
  - Render TaskList component
  - Reference: @specs/1-frontend-phase-ii/plan.md (Project Structure)

- [ ] T046 [US3] Implement mark task complete/incomplete (frontend/src/components/tasks/TaskItem.tsx)
  - Click checkbox to toggle completed status
  - Optimistic UI update (update immediately, confirm with API)
  - PATCH /api/tasks/{id}/complete with new status
  - Show loading state during submission
  - Revert optimistic update on error
  - Reference: @specs/1-frontend-phase-ii/spec.md scenario 2

- [ ] T047 [US3] Implement delete task (frontend/src/components/tasks/TaskItem.tsx)
  - Delete button removes task from list
  - Optimistic delete (remove immediately)
  - DELETE /api/tasks/{id}
  - Show success message on delete
  - Show error message if delete fails (revert optimistic delete)
  - Reference: @specs/1-frontend-phase-ii/spec.md scenario 3

- [ ] T048 [US3] Create Header component with logout (frontend/src/components/layout/Header.tsx)
  - Display user email or "Welcome" message
  - Logout button that clears auth and redirects to /login
  - Responsive layout
  - Reference: @specs/1-frontend-phase-ii/spec.md (FR-020)

- [ ] T049 [US3] Test tasks dashboard independently (manual)
  - ✅ Tasks page displays all user's tasks
  - ✅ Empty state shown when no tasks
  - ✅ Loading spinner visible while fetching
  - ✅ Checkbox toggles task completion
  - ✅ Completed tasks visually distinguished
  - ✅ Delete button removes task
  - ✅ Success message shown on delete
  - Reference: @specs/1-frontend-phase-ii/spec.md (User Story 3 acceptance scenarios)

**Checkpoint**: User Stories 1, 2, AND 3 should work together. Users can signup, login, and see their tasks dashboard.

---

# Phase 6: User Story 4 - Create New Task (Priority: P1)

**Goal**: Enable users to create new tasks with title and optional description

**Independent Test**: On tasks page, click "Create Task", fill form with title and description, submit, verify task appears in list.

**Reference Spec**: @specs/1-frontend-phase-ii/spec.md (User Story 4, FR-017 through FR-019, FR-021)

### Implementation for User Story 4

- [ ] T050 [US4] Create CreateTaskModal component (frontend/src/components/tasks/CreateTaskModal.tsx)
  - Modal with title "Create Task"
  - Title input field (required)
  - Description textarea (optional)
  - Create and Cancel buttons
  - Form validation using React Hook Form
  - Error message display
  - Submit button disabled during loading with spinner
  - Reference: @specs/1-frontend-phase-ii/spec.md scenarios 1-6

- [ ] T051 [US4] Add form validation to CreateTaskModal (frontend/src/components/tasks/CreateTaskModal.tsx)
  - Title required: "Task title is required"
  - Title non-empty (trim whitespace)
  - Description length check (max 2000 chars)
  - Real-time validation feedback
  - Reference: @specs/1-frontend-phase-ii/data-model.md (Create Task Validation)

- [ ] T052 [US4] Integrate CreateTaskModal into TaskList (frontend/src/components/tasks/TaskList.tsx)
  - "Create Task" button opens modal
  - Modal state managed in TaskList
  - On form submit: call useTasks.createTask()
  - POST /api/tasks with { title, description }
  - Add new task to list on success
  - Show error message on failure
  - Reference: @specs/1-frontend-phase-ii/contracts/task-endpoints.md (POST /api/tasks)

- [ ] T053 [US4] Implement create task API integration (frontend/src/hooks/useTasks.ts)
  - Call apiClient.post('/api/tasks', { title, description })
  - Handle 201 response (add task to state)
  - Handle 400 response (validation error)
  - Show success message on creation
  - Reference: @specs/1-frontend-phase-ii/contracts/task-endpoints.md

- [ ] T054 [US4] Add loading state to CreateTaskModal (frontend/src/components/tasks/CreateTaskModal.tsx)
  - Submit button disabled during POST request
  - Loading spinner on button
  - Form fields disabled during submission
  - Reference: @specs/1-frontend-phase-ii/spec.md scenario 6

- [ ] T055 [US4] Test create task independently (manual)
  - ✅ Create Task button opens modal
  - ✅ Form validation shows errors (empty title, etc.)
  - ✅ Valid submission creates task and adds to list
  - ✅ Success message shown
  - ✅ Loading state visible during submission
  - ✅ Modal closes after creation
  - ✅ Can cancel and modal closes without creating
  - Reference: @specs/1-frontend-phase-ii/spec.md (User Story 4 acceptance scenarios)

**Checkpoint**: User Story 4 complete. Users can now create new tasks.

---

# Phase 7: User Story 5 - Edit Existing Task (Priority: P2)

**Goal**: Enable users to edit task title and description

**Independent Test**: On tasks page, click edit on a task, modify fields, save, verify changes appear in list.

**Reference Spec**: @specs/1-frontend-phase-ii/spec.md (User Story 5, FR-019)

### Implementation for User Story 5

- [ ] T056 [US5] Create EditTaskModal component (frontend/src/components/tasks/EditTaskModal.tsx)
  - Modal with title "Edit Task"
  - Pre-fill title and description from existing task
  - Title input field (required)
  - Description textarea (optional)
  - Save and Cancel buttons
  - Form validation using React Hook Form
  - Error message display
  - Save button disabled during loading with spinner
  - Reference: @specs/1-frontend-phase-ii/spec.md scenarios 1-5

- [ ] T057 [US5] Add form validation to EditTaskModal (frontend/src/components/tasks/EditTaskModal.tsx)
  - Title required: "Task title is required"
  - Title non-empty (trim whitespace)
  - Description length check (max 2000 chars)
  - Reference: @specs/1-frontend-phase-ii/data-model.md (Edit Task Validation)

- [ ] T058 [US5] Integrate EditTaskModal into TaskItem (frontend/src/components/tasks/TaskItem.tsx)
  - Edit button opens modal with current task data
  - Modal state managed in TaskItem
  - On form submit: call useTasks.updateTask(id, updates)
  - PUT /api/tasks/{id} with { title, description }
  - Update task in list on success
  - Show error message on failure
  - Reference: @specs/1-frontend-phase-ii/contracts/task-endpoints.md (PUT /api/tasks/{id})

- [ ] T059 [US5] Implement edit task API integration (frontend/src/hooks/useTasks.ts)
  - Call apiClient.put(`/api/tasks/${id}`, updates)
  - Handle 200 response (update task in state)
  - Handle 400 response (validation error)
  - Handle 403 response (permission denied)
  - Show success message on update
  - Reference: @specs/1-frontend-phase-ii/contracts/task-endpoints.md

- [ ] T060 [US5] Add loading state to EditTaskModal (frontend/src/components/tasks/EditTaskModal.tsx)
  - Save button disabled during PUT request
  - Loading spinner on button
  - Form fields disabled during submission
  - Reference: @specs/1-frontend-phase-ii/spec.md scenario 5

- [ ] T061 [US5] Test edit task independently (manual)
  - ✅ Edit button opens modal with current data
  - ✅ Form validation shows errors (empty title, etc.)
  - ✅ Valid submission updates task
  - ✅ Changes appear in list
  - ✅ Success message shown
  - ✅ Loading state visible during submission
  - ✅ Can cancel and modal closes without updating
  - Reference: @specs/1-frontend-phase-ii/spec.md (User Story 5 acceptance scenarios)

**Checkpoint**: User Story 5 complete. Users can edit task details.

---

# Phase 8: User Story 6 - User Logout (Priority: P2)

**Goal**: Enable users to log out securely and clear their session

**Independent Test**: On tasks page, click logout, verify redirect to /login, verify cannot access /tasks without re-authenticating.

**Reference Spec**: @specs/1-frontend-phase-ii/spec.md (User Story 6, FR-020)

### Implementation for User Story 6

- [ ] T062 [US6] Implement logout function (frontend/src/lib/auth.ts)
  - Clear user from auth context
  - Clear token from cookie
  - POST /api/auth/logout (optional, for server cleanup)
  - Redirect to /login page
  - Reference: @specs/1-frontend-phase-ii/contracts/auth-endpoints.md (POST /api/auth/logout)

- [ ] T063 [US6] Add logout button to Header (frontend/src/components/layout/Header.tsx)
  - Button labeled "Logout"
  - Calls logout function on click
  - Confirmation optional (depends on UX preference)
  - Reference: @specs/1-frontend-phase-ii/spec.md scenario 1

- [ ] T064 [US6] Verify protected routes on logout (frontend/src/components/auth/ProtectedRoute.tsx)
  - After logout, accessing /tasks redirects to /login
  - Cannot access protected routes without valid token
  - Reference: @specs/1-frontend-phase-ii/spec.md scenario 2

- [ ] T065 [US6] Test logout independently (manual)
  - ✅ Logout button clears session
  - ✅ Redirect to /login
  - ✅ Cannot access /tasks after logout
  - ✅ Must log back in to access tasks
  - Reference: @specs/1-frontend-phase-ii/spec.md (User Story 6 acceptance scenarios)

**Checkpoint**: User Story 6 complete. All P1 stories done; P2 stories complete.

---

# Phase 9: Responsive Design & Accessibility (Priority: Cross-Cutting)

**Purpose**: Ensure responsive design and WCAG AA accessibility compliance

**Reference Spec**: @specs/1-frontend-phase-ii/spec.md (Success Criteria SC-006, SC-007, SC-012)

- [ ] T066 [P] Implement mobile layout (375px) (frontend/src/**/*.tsx)
  - Single column layout
  - Touch-friendly button sizes (min 44x44px)
  - Readable text (min 16px)
  - Proper padding and margins for mobile
  - Modal responsive on mobile

- [ ] T067 [P] Implement tablet layout (768px) (frontend/src/**/*.tsx)
  - Optimized spacing and sizing
  - Readable text (min 16px)
  - Proper form field sizing

- [ ] T068 [P] Implement desktop layout (1440px) (frontend/src/**/*.tsx)
  - Centered content with max-width
  - Optimized readability
  - Proper line lengths

- [ ] T069 [P] Add keyboard navigation (frontend/src/**/*.tsx)
  - TAB moves focus through interactive elements
  - SHIFT+TAB moves focus backward
  - ENTER submits forms
  - ESC closes modals
  - All interactive elements reachable via keyboard

- [ ] T070 [P] Add focus indicators (frontend/src/**/*.tsx)
  - Visible :focus state on all interactive elements
  - Sufficient contrast (meets WCAG AA 3:1)
  - Not removed or hidden

- [ ] T071 [P] Add ARIA labels and descriptions (frontend/src/**/*.tsx)
  - Form inputs have associated <label> elements
  - Buttons have descriptive text or aria-label
  - Error messages use role="alert"
  - Modal has aria-modal="true" and aria-labelledby
  - Task completion checkbox has aria-label

- [ ] T072 [P] Verify color contrast ratios (frontend/src/**/*.tsx)
  - Text color contrast 4.5:1 (WCAG AA minimum)
  - Use WAVE or axe DevTools to audit
  - Verify on all color backgrounds

- [ ] T073 [P] Add alt text to images/icons (frontend/src/**/*.tsx)
  - All images have descriptive alt text
  - Icons have aria-label or descriptive text
  - Decorative elements have alt=""

- [ ] T074 Test accessibility with keyboard only (manual)
  - ✅ Navigate entire app using TAB/SHIFT+TAB
  - ✅ Tab order is logical
  - ✅ Focus visible on all interactive elements
  - ✅ Can submit forms via keyboard
  - ✅ Can open/close modals via keyboard

- [ ] T075 Test accessibility with screen reader (manual)
  - ✅ NVDA/JAWS can read all content
  - ✅ Form fields announced with labels
  - ✅ Error messages announced
  - ✅ Loading states announced
  - ✅ Modal structure understood

- [ ] T076 [P] Verify responsive design on devices (manual)
  - ✅ iPhone SE (375px) layout correct and readable
  - ✅ iPad (768px) layout optimized
  - ✅ Desktop (1440px) layout centered and readable
  - ✅ No horizontal scrolling (except for complex tables)
  - ✅ Touch targets min 44x44px on mobile

---

# Phase 10: UX Polish & Performance

**Purpose**: Optimize performance and add visual polish

**Reference Spec**: @specs/1-frontend-phase-ii/spec.md (Success Criteria SC-001 through SC-011)

- [ ] T077 [P] Add button hover/active/disabled states (frontend/src/components/common/Button.tsx)
  - Hover: color change or background shift
  - Active/pressed: visual feedback
  - Disabled: reduced opacity, no pointer events
  - Smooth transition (200ms)

- [ ] T078 [P] Add input focus/error states (frontend/src/components/common/Input.tsx)
  - Focus: border color change, shadow
  - Error: border red, icon indicator
  - Smooth transition

- [ ] T079 [P] Add smooth animations and transitions (frontend/src/**/*.tsx)
  - Modal fade in/out
  - Task list item add/remove
  - Loading spinner smooth rotation
  - Button transitions

- [ ] T080 [P] Implement error handling with toast messages (frontend/src/components/common/*.tsx)
  - Error toast on failed API calls
  - Success toast on successful operations
  - Dismissible toasts
  - Auto-dismiss after 5 seconds

- [ ] T081 [P] Add skeleton loaders for data fetches (frontend/src/components/tasks/TaskList.tsx)
  - Skeleton placeholder while fetching tasks
  - Matches layout of actual content
  - Reduces perceived load time

- [ ] T082 [P] Optimize component re-renders (frontend/src/components/**/*.tsx)
  - Use React.memo for non-data components
  - useMemo for expensive calculations
  - Proper dependency arrays

- [ ] T083 Implement code splitting for pages (frontend/next.config.js)
  - Dynamic import for modals (lazy load)
  - Reduces initial bundle size
  - Faster page load

- [ ] T084 Add performance monitoring (frontend/src/lib/performance.ts)
  - Log Core Web Vitals (LCP, FID, CLS)
  - Monitor API response times
  - Optional: send to analytics

- [ ] T085 Test performance (manual)
  - ✅ Initial page load < 2s (check with DevTools)
  - ✅ API operations < 1s
  - ✅ Form feedback < 500ms
  - ✅ No layout shifts (CLS < 0.1)
  - ✅ Smooth 60fps animations

- [ ] T086 Test on slow connection (manual)
  - ✅ Simulate 3G in DevTools
  - ✅ Loading indicators visible
  - ✅ No broken UI
  - ✅ Forms responsive

- [ ] T087 Test browser compatibility (manual)
  - ✅ Chrome 90+
  - ✅ Firefox 88+
  - ✅ Safari 14+
  - ✅ Edge 90+
  - ✅ Mobile browsers (iOS Safari 14+, Chrome Android 90+)

- [ ] T088 Add console logging and debug mode (frontend/src/lib/logger.ts)
  - Structured logging
  - Optional DEBUG env var
  - No sensitive data logged

---

# Phase 11: Final Integration & Testing

**Purpose**: Validate entire application and acceptance scenarios

- [ ] T089 Test full signup → login → tasks flow (manual)
  - ✅ Create account on /signup
  - ✅ Redirected to /login
  - ✅ Log in with new account
  - ✅ Access /tasks dashboard
  - ✅ Create, edit, complete, delete tasks
  - ✅ Logout and re-authenticate
  - Reference: @specs/1-frontend-phase-ii/spec.md (All user stories)

- [ ] T090 Verify all acceptance scenarios (manual)
  - ✅ User Story 1: 6 acceptance scenarios
  - ✅ User Story 2: 7 acceptance scenarios
  - ✅ User Story 3: 6 acceptance scenarios
  - ✅ User Story 4: 6 acceptance scenarios
  - ✅ User Story 5: 5 acceptance scenarios
  - ✅ User Story 6: 2 acceptance scenarios
  - Reference: @specs/1-frontend-phase-ii/spec.md (all scenarios)

- [ ] T091 Verify edge cases (manual)
  - ✅ Token expiration during interaction → auto-logout
  - ✅ Network error → user-friendly message
  - ✅ Rapid button clicks → prevented (button disabled)
  - ✅ Browser autofill → validation works
  - ✅ Empty/whitespace task titles → rejected
  - Reference: @specs/1-frontend-phase-ii/spec.md (Edge Cases)

- [ ] T092 Verify all FRs implemented (checklist)
  - ✅ FR-001 through FR-023: All functional requirements met
  - Reference: @specs/1-frontend-phase-ii/spec.md (Functional Requirements)

- [ ] T093 Verify all SCsin spec (checklist)
  - ✅ SC-001 through SC-012: All success criteria met
  - Reference: @specs/1-frontend-phase-ii/spec.md (Success Criteria)

- [ ] T094 Code quality review (manual)
  - ✅ No TypeScript errors (strict mode)
  - ✅ ESLint passes
  - ✅ No console warnings
  - ✅ Proper error handling throughout
  - ✅ Comments on complex logic

- [ ] T095 Verify Constitution compliance (manual)
  - ✅ All code references specs via @specs/1-frontend-phase-ii comments
  - ✅ No hardcoded secrets or API URLs
  - ✅ JWT tokens managed securely
  - ✅ User data isolation verified
  - Reference: @specs/1-frontend-phase-ii/plan.md (Constitution Check)

- [ ] T096 Create README for frontend setup (frontend/README.md)
  - Installation instructions
  - Environment setup
  - Available npm commands
  - Troubleshooting

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-8)**: All depend on Foundational phase completion
  - US1 (Signup): Can start after Foundational
  - US2 (Login): Can start after Foundational; benefits from US1 complete
  - US3 (Tasks Dashboard): Can start after Foundational; can run parallel with US2
  - US4 (Create Task): Depends on US3
  - US5 (Edit Task): Depends on US3; can run parallel with US4
  - US6 (Logout): Can start after Foundational; depends on US2
- **Responsive & Accessibility (Phase 9)**: Depends on all user stories
- **UX Polish (Phase 10)**: Depends on user stories, can start before Phase 9 completion
- **Final Testing (Phase 11)**: Depends on all previous phases

### User Story Dependencies

- **User Story 1 (Signup - P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (Login - P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories (but benefits from US1)
- **User Story 3 (Dashboard - P1)**: Can start after Foundational (Phase 2) - No dependencies on US4/US5 (but better with them)
- **User Story 4 (Create - P1)**: Depends on US3
- **User Story 5 (Edit - P2)**: Depends on US3; can run parallel with US4
- **User Story 6 (Logout - P2)**: Can start after Foundational (Phase 2)

### Within Each User Story

- Tests (if included) MUST be written and FAIL before implementation
- Models/Types before services/hooks
- Services/hooks before components
- Components before pages/integration
- Story complete before moving to next

### Parallel Opportunities

- **Setup (Phase 1)**: All marked [P] can run in parallel
- **Foundational (Phase 2)**: All marked [P] can run in parallel (within Phase 2)
- **User Stories**: After Foundational, all stories can START in parallel:
  - Team member A: US1 (Signup)
  - Team member B: US2 (Login)
  - Team member C: US3 (Dashboard)
  - Team member D: US6 (Logout)
  - After US3 complete:
    - Team member E: US4 (Create)
    - Team member F: US5 (Edit)
- **Phase 9 & 10**: Can run in parallel once UI components exist
  - Different team members work on mobile, tablet, desktop, accessibility, animations, performance
- **Final testing (Phase 11)**: Serial validation

---

## Parallel Example: Phase 2 (Foundational)

```bash
# These can all run in parallel:
Task: "Create TypeScript type definitions for User entity"
Task: "Create TypeScript type definitions for Task entity"
Task: "Create TypeScript type definitions for API requests/responses"
Task: "Create validation helper functions"
Task: "Create common Input component"
Task: "Create common TextArea component"
Task: "Create common LoadingSpinner component"
Task: "Create common ErrorMessage component"
Task: "Create common SuccessMessage component"

# After these complete, parallel work can begin:
Task: "Create centralized API client with JWT attachment"
Task: "Create AuthContext for global authentication state"
Task: "Create common Modal component"
```

---

## Parallel Example: User Stories (After Phase 2)

```bash
# These user stories can all start in parallel after Phase 2:
Task: "Create SignupForm component" (US1)
Task: "Create LoginForm component" (US2)
Task: "Create TaskList component" (US3)
Task: "Create logout functionality" (US6)

# After US3 complete, these can start:
Task: "Create CreateTaskModal component" (US4)
Task: "Create EditTaskModal component" (US5)
```

---

## Implementation Strategy

### MVP First (User Stories 1-3)

1. Complete Phase 1: Setup ✅
2. Complete Phase 2: Foundational ✅ (BLOCKS all stories)
3. Complete Phase 3: User Story 1 (Signup)
4. Complete Phase 4: User Story 2 (Login)
5. Complete Phase 5: User Story 3 (Tasks Dashboard)
6. **STOP and VALIDATE**: Test signup → login → view tasks independently
7. Deploy/demo if ready

**MVP Scope**: Users can create accounts, log in, view their tasks (read-only)

### Incremental Delivery

1. Phase 1 + Phase 2 → Foundation ready
2. Add Phase 3 (US1) → Test independently → Demo (signup works)
3. Add Phase 4 (US2) → Test independently → Demo (login works)
4. Add Phase 5 (US3) → Test independently → Deploy/Demo (can view tasks - MVP!)
5. Add Phase 6 (US4) → Test independently → Deploy/Demo (can create tasks)
6. Add Phase 7 (US5) → Test independently → Deploy/Demo (can edit tasks)
7. Add Phase 8 (US6) → Test independently → Deploy/Demo (can logout - all P1 done)
8. Add Phase 9 (Responsive/A11y) → Test on devices → Deploy
9. Add Phase 10 (Polish) → Performance tuning → Deploy
10. Phase 11 → Final validation and release

### Parallel Team Strategy (with 4+ developers)

```
Week 1:
  Dev A & B: Phase 1 (Setup) + Phase 2 (Foundational) together

Week 2:
  Dev A: User Story 1 (Signup)
  Dev B: User Story 2 (Login)
  Dev C: User Story 3 (Dashboard)
  Dev D: User Story 6 (Logout)

Week 3:
  (Stories 1-3 complete)
  Dev A: User Story 4 (Create Task)
  Dev B: User Story 5 (Edit Task)
  Dev C: Phase 9 (Responsive - mobile)
  Dev D: Phase 9 (Accessibility)

Week 4:
  Dev A: Phase 9 (Responsive - tablet/desktop)
  Dev B: Phase 10 (Animations)
  Dev C: Phase 10 (Performance)
  Dev D: Phase 11 (Testing & Validation)
```

---

## Notes

- [P] tasks = different files, no dependencies within current phase
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Verify tests fail before implementing (TDD approach for critical paths)
- Commit after each task or logical group
- Stop at each checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
- Reference spec/contracts for exact requirements and API contracts
- All code must include `// @specs/1-frontend-phase-ii/spec.md` comments per Constitution
