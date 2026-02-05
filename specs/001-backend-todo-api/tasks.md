# Implementation Tasks: Backend Todo API

**Feature**: Backend Todo API
**Branch**: 001-backend-todo-api
**Spec**: specs/001-backend-todo-api/spec.md
**Plan**: specs/001-backend-todo-api/plan.md

## Phase 1: Setup
**Goal**: Initialize project structure and dependencies per implementation plan

- [X] T001 Create backend directory structure: backend/, backend/auth/, backend/routes/
- [X] T002 Create requirements.txt with dependencies: fastapi, uvicorn, sqlmodel, python-jose[cryptography], python-multipart, python-dotenv, psycopg2-binary
- [X] T003 Create .env file with environment variables: NEON_DB_URL, BETTER_AUTH_SECRET, BETTER_AUTH_URL
- [X] T004 Create main.py with basic FastAPI app initialization
- [X] T005 Configure CORS middleware in main.py to allow frontend origin

## Phase 2: Foundational
**Goal**: Implement foundational components required by all user stories

- [X] T006 Create db.py with database connection and session management using SQLModel
- [X] T007 Create models.py with Task SQLModel definition per data model specifications
- [X] T008 Create auth/jwt.py with JWT validation logic per specifications
- [X] T009 Create authentication dependency in auth/jwt.py to extract user_id from JWT
- [X] T010 Create custom exception handlers for consistent error responses

## Phase 3: US1 Create and Manage Personal Tasks (Priority: P1)
**Goal**: Implement core functionality for users to create, view, update, and delete their personal tasks

**Independent Test**: Can be fully tested by creating a new task with a title and description, viewing the list of tasks, updating a task's status to completed, and deleting tasks, delivering the essential task management capability.

- [X] T011 [P] [US1] Create GET /api/{user_id}/tasks endpoint to return all tasks for authenticated user
- [X] T012 [P] [US1] Implement status filtering functionality in GET /api/{user_id}/tasks endpoint
- [X] T013 [P] [US1] Create POST /api/{user_id}/tasks endpoint to create new tasks
- [X] T014 [P] [US1] Add validation for title length (1-200 characters) in task creation
- [X] T015 [P] [US1] Create GET /api/{user_id}/tasks/{id} endpoint to return task details
- [X] T016 [P] [US1] Create PUT /api/{user_id}/tasks/{id} endpoint to update task details
- [X] T017 [P] [US1] Create DELETE /api/{user_id}/tasks/{id} endpoint to delete tasks
- [X] T018 [US1] Connect all task endpoints with authentication validation to ensure user_id matches JWT

## Phase 4: US2 Secure Task Isolation (Priority: P1)
**Goal**: Ensure users can only access their own tasks, preventing unauthorized access to other users' data

**Independent Test**: Can be tested by attempting to access another user's task with proper authentication, which should be denied, delivering the security guarantee of user data isolation.

- [X] T019 [P] [US2] Enhance authentication dependency to verify user_id in path matches JWT user_id
- [X] T020 [P] [US2] Add user ownership validation to GET /api/{user_id}/tasks/{id} endpoint
- [X] T021 [P] [US2] Add user ownership validation to PUT /api/{user_id}/tasks/{id} endpoint
- [X] T022 [P] [US2] Add user ownership validation to DELETE /api/{user_id}/tasks/{id} endpoint
- [X] T023 [US2] Add user ownership validation to PATCH /api/{user_id}/tasks/{id}/complete endpoint

## Phase 5: US3 Efficient Task Operations (Priority: P2)
**Goal**: Implement efficient operations like filtering by status and toggling completion status

**Independent Test**: Can be tested by filtering tasks by status, updating task details, and toggling completion status, delivering improved usability for common operations.

- [X] T024 [P] [US3] Create PATCH /api/{user_id}/tasks/{id}/complete endpoint to toggle completion status
- [X] T025 [P] [US3] Implement proper status filtering (all, pending, completed) in GET /api/{user_id}/tasks
- [X] T026 [P] [US3] Add database indexing on user_id field for efficient queries
- [X] T027 [US3] Add database indexing on completed field for status-based queries

## Phase 6: Polish & Cross-Cutting Concerns
**Goal**: Finalize implementation with proper error handling, documentation, and security

- [X] T028 Add comprehensive error handling with proper HTTP status codes (400, 401, 403, 404)
- [X] T029 Add request/response logging for debugging and monitoring
- [X] T030 Add input validation for all endpoints (malformed JSON, invalid data)
- [X] T031 Add automated API documentation with Swagger/OpenAPI
- [ ] T032 Test all endpoints with valid and invalid JWT tokens
- [ ] T033 Test user isolation by attempting cross-user access
- [ ] T034 Verify all endpoints return proper response formats per API contract
- [X] T035 Update README with backend setup and API usage instructions

## Dependencies

**User Story Completion Order**:
1. Phase 2 (Foundational) must complete before any user story phases
2. Phase 3 (US1) and Phase 4 (US2) can run in parallel after Phase 2
3. Phase 5 (US3) depends on Phase 3 and Phase 4 completion
4. Phase 6 runs after all user story phases

## Parallel Execution Examples

**Per User Story**:
- **US1 Tasks**: T011-T018 can be developed in parallel by different developers working on different endpoints
- **US2 Tasks**: T019-T023 can be developed in parallel focusing on different endpoints
- **US3 Tasks**: T024-T027 can be developed in parallel with completion endpoint and indexing

## Implementation Strategy

**MVP First**: Implement minimal viable product with US1 (core task management) functionality first, ensuring users can create, read, update, and delete their own tasks.

**Incremental Delivery**:
- MVP: Basic CRUD operations for tasks (US1)
- Security Enhancement: User isolation (US2)
- Feature Enhancement: Filtering and completion toggle (US3)
- Polish: Error handling, documentation, and testing (Phase 6)