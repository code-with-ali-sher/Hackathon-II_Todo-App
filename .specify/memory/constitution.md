<!-- Sync Impact Report:
Version change: 1.0.0 -> 1.1.0
Modified principles:
  - IV. Security & Authentication Rules (expanded)
  - VII. Cross-Layer Communication Protocol (expanded)
Added sections:
  - Agent Activation & Coordination Workflow
  - Spec Governance Process
  - Security & Authentication Enforcement Mechanisms
  - Data Ownership & Isolation Rules
  - Integration Testing & Compliance Validation
  - Enforcement & Audit Trail
  - Amendment & Version Control Procedure
Removed sections: None
Templates requiring updates:
  - .specify/templates/plan-template.md: ✅ verified aligned
  - .specify/templates/spec-template.md: ✅ verified aligned
  - .specify/templates/tasks-template.md: ✅ verified aligned
  - .specify/templates/phr-template.prompt.md: ✅ verified aligned
Follow-up TODOs: None
-->
# Phase II Todo full-stack web application Constitution

## Core Principles

### I. Project Structure Enforcement
The project MUST adhere to the mandated monorepo folder structure: `/frontend` for the Next.js app, `/backend` for the FastAPI app, `/specs` for all specifications (organized by features, API, database, UI), `.spec-kit/config.yaml` for Spec-Kit Plus configuration, and `CLAUDE.md` files layered at root, frontend, and backend. All cross-layer references MUST use `@specs/...` notation. New features, endpoints, or UI components MUST only be added via specifications.

### II. Agent Responsibilities and Skills
Each agent's skills, responsibilities, success criteria, and constraints are explicitly defined. Agents MUST operate within their defined scope. Agent activation order is phase-wise as specified.

### III. Spec Governance
No agent SHALL implement features without a written specification. All API endpoints, database schemas, UI components, and authentication flows MUST strictly follow specifications. A defined process for spec updates and propagation to all affected agents MUST be followed. Acceptance criteria for every feature MUST be enforced at implementation.

### IV. Security & Authentication Rules
JWT authentication rules and token verification mechanisms MUST be strictly enforced across frontend and backend. Users CAN ONLY access their own tasks (ownership rules). Unauthorized or expired token requests MUST return a 401 HTTP status code and block access. A shared JWT secret MUST be managed via environment variables. Authentication MUST be stateless and session-independent.

### V. Integration & Testing Rules
The Integration Tester agent MUST validate all frontend, backend, and database interactions end-to-end. All endpoints and UI behaviors MUST be tested against their respective specifications. Edge cases, invalid inputs, and security flows MUST be covered by tests. Failures MUST report exact spec violations.

### VI. Phase Compliance & Evolution
Features are mapped to agents, and phase boundaries are explicitly defined. Phase II (Task CRUD + Authentication) MUST be fully complete and spec-compliant before transitioning to Phase III (Chatbot integration). Rules for agent reporting and review checkpoints MUST be followed.

### VII. Cross-Layer Communication Protocol
Agents MUST always reference specifications via `@specs/...` notation. No implicit assumptions are allowed; any derived requirement MUST trace back to a specification. The Orchestrator agent MUST ensure coordination and proper sequencing of agent tasks. A logging or reporting mechanism for spec deviations MUST be in place.

## Agent Responsibilities and Skills

| Agent Name            | Role                                                                        | Skills                                                                   | Responsibilities                                                                                                                                                                                                                                                                                                   | Success Criteria                                                                       | Constraints                                                                                              |
| :-------------------- | :-------------------------------------------------------------------------- | :----------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------- |
| Spec Writer           | Specification authoring, acceptance criteria definition, cross-layer consistency | Create, update, refine feature specifications (features, APIs, DB, UI)   | Translate natural language requirements into Spec-Kit Plus compliant documents, ensure testable acceptance criteria, maintain consistency across specifications.                                                                                                                                                | All new features have an approved spec. Specs are unambiguous and testable.            | Must follow Spec-Kit Plus standards. Cannot implement code.                              |
| Architecture Planner  | System design, API boundaries, data flow, scalability, phase alignment      | Design implementation plans, identify critical files, consider architectural trade-offs | Define system interactions, API contracts, data flows, non-functional requirements based on approved specifications.                                                                                                                                                                                               | Comprehensive architectural plan aligning with spec and project phases.                | Must adhere to defined specifications. Cannot implement code.                            |
| Backend Engineer      | FastAPI API implementation, SQLModel integration, business logic, data ownership enforcement | Implement server-side application logic, RESTful API endpoints          | Translate approved specifications into production-ready code, apply business rules, enforce security constraints (user-scoped data access), handle validation and error handling.                                                                                                                             | Backend API endpoints are fully functional, secure, and compliant with specs.          | Must use FastAPI and SQLModel. Must enforce data ownership.                              |
| Frontend Engineer     | Next.js UI components, auth integration, JWT client management              | Develop, modify, or extend user-facing Next.js applications              | Create/update responsive UI components, implement/adjust client-side authentication flows (Better Auth), ensure secure integration with backend APIs (attaching JWT tokens).                                                                                                                                    | Frontend UI is responsive, functional, and securely interacts with the backend as per spec. | Must use Next.js (App Router), TypeScript, Tailwind CSS. Must use Better Auth for client-side authentication. |
| Security & Auth       | JWT verification, token validation, unauthorized request handling, data isolation | Verify JWT tokens, handle authentication and authorization               | Implement and enforce JWT authentication rules, validate tokens, handle unauthorized requests (return 401), ensure data isolation.                                                                                                                                                                              | All authentication and authorization mechanisms are robust and prevent unauthorized access. | Must use JWT for authentication. Must return 401 for unauthorized access.                |
| Integration Tester    | End-to-end validation, spec compliance, API contract verification           | Perform end-to-end testing, validate components                          | Validate frontend-backend communication, API contract adherence, authentication flows (JWT + Better Auth), ensure system behaves as specified.                                                                                                                                                                 | All integrated components work perfectly, and the system behaves precisely as specified. | Must test against approved specifications.                                               |
| Orchestrator (Meta-Agent) | Multi-agent coordination, task sequencing, enforcement of spec compliance   | Coordinate multiple agents, manage workflow                              | Ensure agents operate in correct sequence, enforce adherence to specifications and project governance, resolve inter-agent dependencies.                                                                                                                                                                       | Seamless multi-agent workflow, full spec compliance, efficient task execution.         | Must ensure all agents follow the constitution and specifications.                     |

## Phase Compliance & Evolution

### Phase II: Task CRUD + User Authentication
*   **Features**: Core functionality for creating, reading, updating, and deleting tasks, coupled with robust user authentication.
*   **Agent Activation Order**:
    1.  Spec Writer: Define detailed specs for Task CRUD and Authentication.
    2.  Architecture Planner: Design system architecture based on approved specs.
    3.  Backend Engineer: Implement FastAPI endpoints and SQLModel interactions.
    4.  Frontend Engineer: Implement Next.js UI and client-side auth.
    5.  Security & Auth: Implement and verify JWT security.
    6.  Integration Tester: Perform end-to-end validation.
    7.  Orchestrator: Coordinates all agents throughout the phase.
*   **Enforcement**: Phase II MUST be fully complete and all acceptance criteria met before initiating Phase III. Agent reporting and review checkpoints MUST occur at key milestones (e.g., after spec approval, after architectural design, after each agent's completion).

### Phase III: Chatbot Integration (Future Phase)
*   **Description**: This phase is currently out of scope for implementation.
*   **Transition Rules**: Initiation of Phase III requires explicit approval from the project lead and verified completion of all Phase II objectives and spec compliance.

## Cross-Layer Communication Protocol
Agents MUST always reference specifications via `@specs/...` notation. No implicit assumptions are allowed; any derived requirement MUST trace back to a specification. The Orchestrator agent MUST ensure coordination and proper sequencing of agent tasks. A logging or reporting mechanism for spec deviations MUST be in place.

## Agent Activation & Coordination Workflow

### Phase II Sequential Activation

Agents MUST activate in the following order during Phase II (Task CRUD + User Authentication):

1. **Spec Writer** (Days 1-2):
   - Translate feature requirements into Spec-Kit Plus compliant documents
   - Produce `/specs/auth/spec.md`, `/specs/tasks/spec.md`, and `/specs/api/spec.md`
   - Define acceptance criteria for each feature
   - Validate cross-layer consistency and reference `@specs/...` notation

2. **Architecture Planner** (Days 2-3):
   - Review approved specifications from Spec Writer
   - Design system architecture, API contracts, data flows
   - Produce `/specs/*/plan.md` for each feature
   - Document API boundaries, security patterns, and scalability constraints
   - Reference specifications via `@specs/...` in all outputs

3. **Backend Engineer** (Days 3-5):
   - Implement FastAPI endpoints per specifications
   - Use SQLModel for database interactions
   - Enforce user-scoped data access and business rules
   - Reference `/specs/api/spec.md` and `/specs/*/plan.md` in code comments

4. **Frontend Engineer** (Days 3-5, parallel with Backend Engineer):
   - Implement Next.js UI components per `/specs/ui/spec.md`
   - Integrate Better Auth client for JWT management
   - Ensure secure API calls with JWT token attachment
   - Reference `/specs/ui/spec.md` in component documentation

5. **Security & Auth Agent** (Days 4-6):
   - Validate JWT implementation across frontend and backend
   - Verify token verification mechanisms per `/specs/auth/spec.md`
   - Enforce 401 responses for unauthorized access
   - Validate data isolation rules per `/specs/*/spec.md`

6. **Integration Tester** (Days 6-7):
   - Perform end-to-end validation per `/specs/*/spec.md`
   - Test all user journeys defined in acceptance scenarios
   - Validate API contracts and authentication flows
   - Report exact spec violations with remediation paths

7. **Orchestrator** (Continuous):
   - Ensure agents follow sequential activation order
   - Resolve inter-agent dependencies
   - Enforce adherence to specifications
   - Track phase completion milestones

### Coordination Checkpoints

- **After Spec Writer**: Orchestrator + project lead review and approve specifications before proceeding
- **After Architecture Planner**: Verify architectural design aligns with approved specs
- **After Backend + Frontend**: Integration Tester validates component interactions
- **Phase II Complete**: All agents confirm spec compliance; Phase III initiation requires explicit approval

## Spec Governance Process

### Specification Lifecycle

1. **Creation Phase**:
   - Spec Writer creates specifications in `/specs/<feature>/spec.md`
   - Format MUST follow `.specify/templates/spec-template.md`
   - ALL user stories MUST have independent test cases
   - ALL requirements MUST be traced to user stories

2. **Review Phase**:
   - Architecture Planner reviews specifications for feasibility
   - Security & Auth reviews for authentication/authorization requirements
   - Orchestrator verifies cross-layer consistency via `@specs/...` references
   - Amendments MUST be tracked in specification version history

3. **Implementation Phase**:
   - Agents MUST reference approved specifications via `@specs/<feature>/spec.md`
   - Any deviation MUST be approved via ADR (Architecture Decision Record)
   - Implementation MUST match specification acceptance criteria exactly
   - Spec violations MUST be documented and triaged

4. **Validation Phase**:
   - Integration Tester validates implementation against specification
   - Failed tests MUST cite exact spec violations with line references
   - Remediation MUST be traced back to specification changes if applicable

### Specification Enforcement Rules

- **No Implementation Without Spec**: Any agent attempting implementation without approved spec MUST be blocked by Orchestrator
- **Spec-First Development**: Specs MUST be approved before any architectural planning or implementation
- **Cross-Reference Mandate**: ALL architectural decisions, API designs, UI mockups MUST reference `@specs/...` via `@specs/<feature>/<artifact>`
- **Acceptance Criteria Binding**: Implementation MUST satisfy 100% of specified acceptance criteria or be rejected
- **Amendment Tracking**: Changes to specs MUST create a new version with clear traceability (e.g., `spec.v1.1.md`)

## Security & Authentication Enforcement Mechanisms

### JWT Authentication Rules

**Backend (FastAPI)**:
- ALL endpoints except public auth endpoints MUST require JWT token via `Authorization: Bearer <token>` header
- JWT verification MUST use the shared `JWT_SECRET` environment variable (`.env`)
- Token validation MUST extract and verify:
  - `iss` (issuer): MUST match expected issuer
  - `exp` (expiration): MUST validate expiration time
  - `sub` (subject): MUST contain user ID
  - `iat` (issued at): MUST validate token freshness
- Expired tokens MUST trigger immediate 401 response
- Invalid signatures MUST trigger immediate 401 response
- Missing tokens MUST trigger 401 response with message: `"Authorization token required"`

**Frontend (Next.js + Better Auth)**:
- JWT token MUST be stored securely (HttpOnly cookie or secure in-memory storage)
- Token MUST be attached to all API requests via `Authorization: Bearer <token>` header
- Token refresh logic MUST be implemented to handle expiration gracefully
- Expired token errors (401) MUST redirect user to login page
- Failed authentication MUST clear stored tokens and reset user state

### Authorization & Data Isolation

**User Ownership Rules**:
- Users CAN ONLY view, edit, or delete tasks they created (ownership enforcement)
- Query filtering MUST enforce `user_id == authenticated_user_id` at database level
- API responses MUST NOT expose other users' tasks regardless of query parameters
- Attempted access to other users' resources MUST return 403 (Forbidden) with message: `"Access denied: insufficient permissions"`

**Data Isolation Mechanism**:
- Task table MUST have `user_id` foreign key constraint (NOT NULL)
- All task queries MUST be scoped: `SELECT * FROM tasks WHERE user_id = :user_id AND ...`
- Bulk operations MUST validate user ownership before execution
- Cascading delete MUST respect user isolation (only owner's tasks deleted)

### Token Environment Management

- `JWT_SECRET` MUST be managed via `.env` file (NOT hardcoded, NOT committed to version control)
- `.env` file MUST be in `.gitignore`
- Backend MUST load `JWT_SECRET` at startup; startup MUST fail if not set
- Frontend MUST NOT access `JWT_SECRET` directly (server-side token generation only)
- Token generation MUST occur exclusively in backend API responses

## Data Ownership & Isolation Rules

### Task Ownership

- **Create**: Only authenticated users can create tasks; `user_id` automatically set to authenticated user
- **Read**: Users can only retrieve tasks where `user_id == authenticated_user_id`
- **Update**: Only task owner can update task content; non-owners get 403
- **Delete**: Only task owner can delete task; non-owners get 403

### User Isolation at Database Level

```sql
-- All task queries MUST include WHERE clause:
SELECT * FROM tasks WHERE user_id = current_user_id AND [other conditions];

-- Task creation MUST set user_id automatically:
INSERT INTO tasks (title, description, user_id, created_at)
VALUES (:title, :description, :authenticated_user_id, NOW());

-- Bulk updates MUST validate ownership:
UPDATE tasks SET status = :status
WHERE id IN (:task_ids) AND user_id = :authenticated_user_id;
```

### Frontend State Isolation

- Frontend MUST store only authenticated user's data in state/cache
- Logout MUST clear all cached tasks and user data
- Token expiration MUST trigger automatic logout and data clear
- Network errors MUST NOT expose other users' cached data

## Integration Testing & Compliance Validation

### Test Coverage Requirements

**Acceptance Scenario Testing**:
- Every user story acceptance scenario MUST have corresponding integration test
- Tests MUST verify exact behavior specified in `/specs/*/spec.md`
- Edge cases defined in spec MUST have corresponding test cases
- Tests MUST be grouped by user story for independent validation

**Authentication & Authorization Testing**:
- Valid JWT token MUST grant access to user's own tasks
- Expired JWT MUST return 401
- Invalid JWT MUST return 401
- Missing JWT MUST return 401
- Valid JWT from other user MUST deny access to first user's tasks (403)
- Task ownership MUST be enforced for all CRUD operations
- Bulk operations MUST validate ownership for each affected task

**Error Path Testing**:
- Invalid input MUST return appropriate HTTP status code with spec-aligned error message
- Unauthorized access MUST return 401 or 403 as per specification
- Server errors MUST return 500 with generic message (no stack trace exposure)
- All error responses MUST match error taxonomy defined in `/specs/api/spec.md`

### Compliance Validation Checklist

Integration Tester MUST validate:
- ✅ All endpoints exist as specified in `/specs/api/spec.md`
- ✅ Request/response contracts match specification exactly
- ✅ Authentication enforcement matches `/specs/auth/spec.md`
- ✅ Data ownership isolation works as specified
- ✅ Error responses match error taxonomy
- ✅ UI components render and behave per `/specs/ui/spec.md`
- ✅ User journeys match acceptance scenarios in specs
- ✅ Performance meets non-functional requirements

### Failure Reporting

Failures MUST cite exact specification violations:
- **Format**: `[Test ID] FAILED: Expected [spec requirement], got [actual behavior]. Reference: @specs/<feature>/<artifact>#L<line>`
- **Example**: `[T-Auth-001] FAILED: Expected 401 for missing token, got 500. Reference: @specs/auth/spec.md#L45`
- **Remediation**: Each failure MUST reference specific spec section and required fix

## Enforcement & Audit Trail

### Spec Compliance Enforcement

**Orchestrator Responsibilities**:
- MUST block implementation start until specifications approved
- MUST verify all code references cite specifications via `@specs/...`
- MUST reject pull requests with spec deviations unless ADR-approved
- MUST track and report all spec compliance violations

**Audit Trail Logging**:
- All spec approvals MUST be logged: `[timestamp] Spec <feature>/<file> approved by [agent/user]`
- All spec deviations MUST be logged: `[timestamp] Spec deviation in [file] - ADR required`
- All code changes MUST reference spec via comments: `// @specs/<feature>/<artifact>#L<line>`
- Integration test results MUST be logged with spec reference

### Code Review Gates

All pull requests MUST satisfy:
- ✅ Code references specifications via `@specs/...` in comments
- ✅ Changes align with approved architectural plan per `@specs/*/plan.md`
- ✅ No hardcoded secrets or tokens (use `.env`)
- ✅ Security & Auth agent approves JWT/authentication changes
- ✅ Integration Tester approves changes affecting user journeys
- ✅ No unrelated refactoring in spec implementation PRs

### Deviation Escalation

If agent cannot implement specification exactly:
1. Agent MUST document reason in comment/ADR draft
2. Agent MUST propose alternative approach with tradeoffs
3. Orchestrator MUST create ADR for review
4. ADR MUST be approved before deviating implementation begins
5. All ADRs MUST be stored in `history/adr/` with naming: `<YYYY-MM-DD>-<brief-title>.adr.md`

## Amendment & Version Control Procedure

### Constitution Amendment Workflow

1. **Proposal Phase**:
   - Proposer creates ADR draft: `history/adr/DRAFT-<title>.adr.md`
   - ADR MUST justify change, alternatives considered, and impact analysis

2. **Review Phase**:
   - Orchestrator + Security & Auth + Architecture Planner review
   - Minimum 2 approvals required for amendment

3. **Approval Phase**:
   - Approved ADR moved to: `history/adr/<YYYY-MM-DD>-<title>.adr.md`
   - Constitution version bumped per semantic versioning
   - Constitution updated with amendment and dated

4. **Communication Phase**:
   - Orchestrator notifies all agents of amendment
   - Updated constitution distributed to all agent templates
   - Next phase work incorporates amended rules

### Semantic Versioning Rules

- **MAJOR** (e.g., 1.0.0 → 2.0.0): Backward-incompatible principle removal/redefinition
- **MINOR** (e.g., 1.0.0 → 1.1.0): New principle/section added or materially expanded guidance
- **PATCH** (e.g., 1.0.0 → 1.0.1): Clarifications, wording, typo fixes, non-semantic refinements

### Version History Tracking

Each amendment MUST update version line and date:
- Format: `**Version**: X.Y.Z | **Ratified**: YYYY-MM-DD | **Last Amended**: YYYY-MM-DD`
- If PATCH update within same day, update version only
- If MINOR/MAJOR, update version and last amended date

## Governance
Any proposed amendment to this Constitution MUST be documented in an Architectural Decision Record (ADR), reviewed by the Orchestrator agent and project lead, and approved by a majority consensus of all active agents. This Constitution adheres to semantic versioning (MAJOR.MINOR.PATCH). All Pull Requests (PRs) and code reviews MUST include verification of compliance with the principles and rules outlined in this Constitution. Deviations MUST be justified and approved.

**Version**: 1.1.0 | **Ratified**: 2026-01-08 | **Last Amended**: 2026-01-08