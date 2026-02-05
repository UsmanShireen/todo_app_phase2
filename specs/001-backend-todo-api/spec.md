# Feature Specification: Backend Todo API

**Feature Branch**: `001-backend-todo-api`
**Created**: 2026-01-09
**Status**: Draft
**Input**: User description: "Create detailed backend specifications for the Phase II Full-Stack Todo Web Application.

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
- Ensure seamless frontend-backend integration."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Create and Manage Personal Tasks (Priority: P1)

A logged-in user accesses the Todo application to create, view, update, and delete their personal tasks. The user enters a task title and optional description, marks tasks as completed when done, and removes tasks they no longer need.

**Why this priority**: This represents the core functionality of the application and provides immediate value to users - the ability to manage their tasks effectively.

**Independent Test**: Can be fully tested by creating a new task with a title and description, viewing the list of tasks, updating a task's status to completed, and deleting tasks, delivering the essential task management capability.

**Acceptance Scenarios**:

1. **Given** user is authenticated with a valid JWT token, **When** user submits a new task with title and description, **Then** the task is created and associated with their account.
2. **Given** user has multiple tasks in their account, **When** user requests their task list, **Then** only their own tasks are returned and properly authenticated via JWT.

---

### User Story 2 - Secure Task Isolation (Priority: P1)

A user attempts to access, modify, or delete tasks belonging to other users. The system must ensure that users can only access their own tasks, preventing unauthorized access to other users' data.

**Why this priority**: This is critical for data privacy and security - users must trust that their personal task information remains private and isolated.

**Independent Test**: Can be tested by attempting to access another user's task with proper authentication, which should be denied, delivering the security guarantee of user data isolation.

**Acceptance Scenarios**:

1. **Given** user has a valid JWT token for their account, **When** user attempts to access another user's task, **Then** the request is rejected with a 403 Forbidden error.
2. **Given** malformed or expired JWT token, **When** user attempts to access any task, **Then** the request is rejected with a 401 Unauthorized error.

---

### User Story 3 - Efficient Task Operations (Priority: P2)

A user performs common operations on their tasks, including filtering tasks by status (completed, pending), updating task details, and toggling completion status with minimal effort.

**Why this priority**: This enhances user productivity and experience by providing efficient ways to interact with their task lists.

**Independent Test**: Can be tested by filtering tasks by status, updating task details, and toggling completion status, delivering improved usability for common operations.

**Acceptance Scenarios**:

1. **Given** user has multiple tasks with different completion statuses, **When** user requests tasks with a specific status filter, **Then** only tasks matching the filter criteria are returned.

---

### Edge Cases

- What happens when a JWT token is expired or invalid during an API request?
- How does the system handle attempts to create tasks with extremely long titles or descriptions?
- What occurs when a user attempts to update a task that doesn't exist?
- How does the system handle database connection failures during API requests?
- What happens when concurrent users try to modify the same task (though this should not be possible based on user isolation)?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST validate JWT tokens from Authorization header using BETTER_AUTH_SECRET to authenticate users
- **FR-002**: System MUST ensure users can only access tasks associated with their user_id from the JWT token
- **FR-003**: Users MUST be able to create new tasks with a title (required) and description (optional) via POST /api/{user_id}/tasks
- **FR-004**: System MUST persist task data in Neon Serverless PostgreSQL database using SQLModel
- **FR-005**: System MUST return 401 Unauthorized for requests without valid JWT tokens
- **FR-006**: System MUST return 403 Forbidden for requests attempting to access another user's data
- **FR-007**: Users MUST be able to retrieve their list of tasks via GET /api/{user_id}/tasks with optional status filtering
- **FR-008**: Users MUST be able to retrieve individual task details via GET /api/{user_id}/tasks/{id}
- **FR-009**: Users MUST be able to update task details via PUT /api/{user_id}/tasks/{id}
- **FR-010**: Users MUST be able to delete tasks via DELETE /api/{user_id}/tasks/{id}
- **FR-011**: Users MUST be able to toggle task completion status via PATCH /api/{user_id}/tasks/{id}/complete
- **FR-012**: System MUST return appropriate HTTP error codes (400, 401, 403, 404) for different error conditions
- **FR-013**: System MUST include CORS headers allowing the frontend origin to access the API
- **FR-014**: All API endpoints MUST be prefixed with /api as specified

### Key Entities *(include if feature involves data)*

- **Task**: Represents a user's todo item with properties: id (unique identifier), user_id (owner identifier from JWT), title (required string), description (optional text), completed (boolean status), created_at (timestamp), updated_at (timestamp)
- **User**: Represents an authenticated entity identified by user_id extracted from JWT token, owns multiple Task entities

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can create, read, update, and delete their own tasks successfully through the API
- **SC-002**: Unauthorized users cannot access other users' tasks, with 100% data isolation maintained
- **SC-003**: API responds to authenticated requests with 95% success rate under normal load conditions
- **SC-004**: JWT token validation occurs consistently across all protected endpoints with 99% accuracy
