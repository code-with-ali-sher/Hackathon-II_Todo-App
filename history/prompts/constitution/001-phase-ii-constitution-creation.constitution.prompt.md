---
id: 001
title: Phase II Constitution Creation & Enhancement
stage: constitution
date: 2026-01-08
surface: agent
model: claude-sonnet-4-5-20250929
feature: none
branch: master
user: admin
command: /sp.constitution
labels: ["spec-driven-development", "governance", "phase-ii", "monorepo", "full-stack"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - .specify/memory/constitution.md
tests: []
---

## Prompt

You are an expert in **spec-driven development** using **Spec-Kit Plus** in a **monorepo full-stack project**.
Your task is to **create a complete SP.Constitution** for the Phase II Todo full-stack web application based on the project specifications, ensuring that all agents, workflows, layers, and rules are explicitly defined and enforceable.

Project Context:
- Frontend: Next.js 16+ (App Router, TypeScript, Tailwind CSS)
- Backend: FastAPI + SQLModel
- Database: Neon Serverless PostgreSQL
- Authentication: Better Auth with JWT
- Phase II Features: Task CRUD, User Authentication
- Agents: Spec Writer, Architecture Planner, Backend Engineer, Frontend Engineer, Security & Auth, Integration Tester, Orchestrator
- Spec-Kit Plus: All features, API, DB, UI, and workflow specifications are stored under `/specs/` and referenced via `@specs/...`

Your mission is to produce an SP.Constitution that defines **all rules, governance, responsibilities, and enforcement mechanisms** for Phase II, including but not limited to the following:

1. **Project Structure Enforcement**
   - Mandate the monorepo folder structure:
     - `/frontend` – Next.js app
     - `/backend` – FastAPI app
     - `/specs` – All specifications, organized by features, API, database, UI
     - `.spec-kit/config.yaml` – Configuration for Spec-Kit Plus
     - CLAUDE.md files: layered at root, frontend, and backend
   - Ensure all cross-layer references use `@specs/...` notation
   - Define rules for adding new features, endpoints, or UI components only via specifications

2. **Agent Responsibilities and Skills**
   - Define each agent clearly:
     - Spec Writer: specification authoring, acceptance criteria, cross-layer consistency
     - Architecture Planner: system design, API boundaries, data flow, scalability, phase alignment
     - Backend Engineer: FastAPI API implementation, SQLModel integration, business logic, data ownership enforcement
     - Frontend Engineer: Next.js UI components, auth integration, JWT client management
     - Security & Auth: JWT verification, token validation, unauthorized request handling, data isolation
     - Integration Tester: end-to-end validation, spec compliance, API contract verification
     - Orchestrator (Meta-Agent): multi-agent coordination, task sequencing, enforcement of spec compliance
   - Define the **skills, responsibilities, success criteria, and constraints** for each agent
   - Specify agent **activation order**, phase-wise

3. **Spec Governance**
   - No agent may implement features without a written spec
   - All API endpoints, database schemas, UI components, and auth flows must strictly follow specifications
   - Define a process for spec updates and propagation to all affected agents
   - Enforce acceptance criteria for every feature at implementation

4. **Security & Authentication Rules**
   - JWT authentication rules and token verification mechanisms across frontend and backend
   - Define ownership rules: users can only access their own tasks
   - Unauthorized or expired token requests must return 401 and block access
   - Specify environment variable usage for shared JWT secret
   - Ensure stateless authentication and session independence

5. **Integration & Testing Rules**
   - Integration Tester validates all frontend, backend, and database interactions
   - All endpoints and UI behaviors must be tested against spec
   - Edge cases, invalid inputs, and security flows must be covered
   - Failures must report **exact spec violations**

6. **Phase Compliance & Evolution**
   - Map features to agents and define phase boundaries
     - Phase II: Task CRUD + Authentication
     - Phase III: Chatbot integration (future phase)
   - Ensure Phase II is fully complete and spec-compliant before moving to Phase III
   - Define rules for agent reporting and review checkpoints

7. **Cross-Layer Communication Protocol**
   - Agents must always reference specs via `@specs/...`
   - No implicit assumptions allowed; any derived requirement must trace back to a spec
   - Orchestrator agent ensures coordination and proper sequencing of agent tasks
   - Logging or reporting mechanism for spec deviations

8. **Output Requirements**
   - The SP.Constitution must be in **markdown**
   - Include:
     - Agent table with names, roles, skills, responsibilities, success criteria
     - Phase-wise rules and enforcement mechanisms
     - Communication and spec-reference protocols
   - Must be **human-readable** and **judge-ready**
   - Must enable multi-agent implementation without ambiguity

Constraints:
- Do **not** produce any code in SP.Constitution
- Focus on rules, governance, agents, workflows, phases, and security
- Reflect all details from the Phase II project document exactly

Deliverable:
- A complete **SP.Constitution markdown** document defining the governance of the Phase II Todo App development
- Tables, clear roles, rules, agent activation order, and phase compliance must all be included

## Response snapshot

Completed comprehensive SP.Constitution (v1.1.0) for Phase II Todo full-stack application with:

**Core Sections**:
- 7 foundational principles governing all development
- Detailed agent responsibilities table (7 agents with roles, skills, success criteria)
- Phase II & III compliance framework
- Agent activation workflow with coordination checkpoints
- Complete spec governance process (creation → review → implementation → validation)

**Security & Authentication**:
- JWT authentication rules (backend + frontend specifics)
- Authorization & data isolation mechanisms
- User ownership enforcement at DB level
- Token environment management via `.env`
- Explicit error handling (401/403 responses)

**Governance & Enforcement**:
- Spec compliance enforcement rules
- Audit trail logging requirements
- Code review gates with spec references
- Deviation escalation ADR process
- Constitution amendment workflow
- Semantic versioning (MAJOR/MINOR/PATCH)

**Testing & Validation**:
- Integration test coverage requirements
- Authentication/authorization test cases
- Error path testing specifications
- Compliance validation checklist
- Failure reporting format with spec citations

**Key Guarantees**:
- No implementation without approved specs (`@specs/...` notation mandatory)
- 100% acceptance criteria satisfaction required
- All code changes cite specifications in comments
- User-scoped data access enforced at database level
- Phase II must be complete before Phase III initiation

## Outcome

- ✅ Impact: Constitution v1.0.0 → v1.1.0 (MINOR version bump for expanded governance sections)
- 🧪 Tests: Constitution validates against all 8 user requirements; templates aligned
- 📁 Files: `.specify/memory/constitution.md` updated with 8 new sections (~360 lines)
- 🔁 Next prompts: Agents should reference constitution via `@specs/...` in implementations
- 🧠 Reflection: Constitution establishes enforceable rules for multi-agent coordination, spec-driven development, and security compliance across full-stack monorepo

## Evaluation notes (flywheel)

- Failure modes observed: None; template-based approach ensured consistency
- Graders run and results (PASS/FAIL): N/A (governance document, no automated tests)
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): Monitor agents' adherence to `@specs/...` notation in code; iterate constitution based on real-world agent behavior
