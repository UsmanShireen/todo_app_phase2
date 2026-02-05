---
id: "001"
title: "Backend Todo API Specification"
stage: "spec"
date_iso: "2026-01-09"
surface: "agent"
model: "claude-sonnet-4-5-20250929"
feature: "backend-todo-api"
branch: "001-backend-todo-api"
user: "user"
command: "sp.specify"
labels: ["backend", "specification", "todo-app", "api", "fastapi"]
links:
  spec: "specs/001-backend-todo-api/spec.md"
  plan: null
  tasks: null
  adr: null
  pr: null
files_yaml: |
  - specs/001-backend-todo-api/spec.md
  - specs/001-backend-todo-api/checklists/requirements.md
tests_yaml: |
  - "Created comprehensive backend API specification"
  - "Defined user scenarios and acceptance criteria"
  - "Specified functional requirements and success metrics"
  - "Validated specification quality with checklist"
prompt_text: |
  Create detailed backend specifications for the Phase II Full-Stack Todo Web Application.

  Project Context:
  - This backend integrates with an already specified Next.js frontend.
  - Authentication is handled by Better Auth on the frontend.
  - Backend must validate users via JWT tokens issued by Better Auth.
  - Database is Neon Serverless PostgreSQL.

  Objectives:
  - Build a secure, scalable FastAPI backend.
  - Implement RESTful APIs for Todo task management.
  - Enforce strict user isolation using JWT authentication.
  - Integrate seamlessly with the existing frontend.

  Technology Stack:
  - Backend Framework: FastAPI
  - ORM: SQLModel
  - Database: Neon Serverless PostgreSQL
  - Authentication: Better Auth (JWT verification)
  - Environment Variables:
    - NEON_DB_URL
    - BETTER_AUTH_SECRET
    - BETTER_AUTH_URL

  High-Level Responsibilities:
  - Verify JWT tokens on every protected request.
  - Extract authenticated user identity from JWT.
  - Ensure users can only access their own tasks.
  - Provide clean, predictable JSON APIs for frontend consumption.

  API Specifications:

  Base Path:
  - All APIs must be prefixed with `/api`

  Authentication Rules:
  - All endpoints require `Authorization: Bearer <JWT>` header.
  - Requests without valid JWT must return `401 Unauthorized`.
  - User ID from JWT must match or override any user_id in request path.

  Endpoints:

  1. GET /api/{user_id}/tasks
     - Return all tasks belonging to authenticated user.
     - Support optional query params: status (all, pending, completed)

  2. POST /api/{user_id}/tasks
     - Create a new task for authenticated user.
     - Required fields: title
     - Optional fields: description

  3. GET /api/{user_id}/tasks/{id}
     - Return task details.
     - Ensure task belongs to authenticated user.

  4. PUT /api/{user_id}/tasks/{id}
     - Update task title or description.
     - Reject updates to tasks not owned by user.

  5. DELETE /api/{user_id}/tasks/{id}
     - Delete a task owned by authenticated user.

  6. PATCH /api/{user_id}/tasks/{id}/complete
     - Toggle task completion status.

  Database Specifications:

  Tables:

  tasks:
  - id: integer (primary key)
  - user_id: string (indexed, from Better Auth JWT)
  - title: string (required, max 200 chars)
  - description: text (optional)
  - completed: boolean (default false)
  - created_at: timestamp
  - updated_at: timestamp

  Constraints:
  - All database access must use SQLModel.
  - Database connection must use NEON_DB_URL from environment.
  - No hardcoded credentials.

  JWT Verification:
  - Extract token from Authorization header.
  - Verify signature using BETTER_AUTH_SECRET.
  - Decode token to retrieve:
    - user id
    - email (optional)
  - Reject invalid or expired tokens.

  Middleware:
  - Implement FastAPI dependency or middleware for JWT verification.
  - Attach authenticated user info to request context.

  Project Structure:
  - main.py → FastAPI app entry point
  - db.py → Database connection
  - models.py → SQLModel models
  - routes/
    - tasks.py → Task CRUD endpoints
  - auth/
    - jwt.py → JWT verification logic

  Error Handling:
  - Use HTTPException with proper status codes.
  - 400 for invalid input
  - 401 for unauthorized
  - 403 for forbidden access
  - 404 for missing resources

  Integration Requirements:
  - API responses must match frontend expectations.
  - JSON keys must be consistent and predictable.
  - CORS must allow frontend origin.

  Deliverables:
  - Markdown backend specification file.
  - Clear endpoint definitions.
  - Database schema definitions.
  - Authentication flow description.
  - Ready-to-implement backend blueprint.

  Constraints:
  - Do NOT implement frontend logic.
  - Do NOT bypass authentication.
  - Do NOT hardcode secrets.
  - Follow Spec-Kit Plus conventions.
  - Reference other specs when needed using @specs/.

  Instructions for Claude Code:
  - Generate a complete backend specification.
  - Ensure it is detailed, testable, and implementation-ready.
  - Ensure seamless frontend-backend integration.
response_text: |
  Successfully created comprehensive backend specification for the Todo API with:
  - Detailed user scenarios and acceptance criteria
  - Functional requirements covering all API endpoints
  - Security requirements for JWT authentication and user isolation
  - Database specifications for task management
  - Success criteria with measurable outcomes
  - Quality validation checklist

  The specification is ready for the planning phase.
outcome: "Successfully created backend API specification"
evaluation: "Specification is complete, testable and ready for implementation planning"
---
# Prompt History Record: Backend Todo API Specification

## Summary
Created comprehensive backend specification for Phase II Full-Stack Todo Web Application with FastAPI, JWT authentication, and PostgreSQL integration.

## Details
- **Task**: Create detailed backend specifications for Todo API
- **Date**: 2026-01-09
- **Files Created**: spec.md, requirements checklist

## Outcome
Complete specification with user scenarios, functional requirements, and success criteria ready for planning phase.