# API Contracts: Backend Todo API

## Overview

This document defines the API contracts for the Backend Todo API, specifying the endpoints, request/response formats, and authentication requirements.

## Base URL

All APIs must be prefixed with `/api` as specified in the requirements.

## Authentication

All endpoints require `Authorization: Bearer <JWT>` header.
- Requests without valid JWT must return `401 Unauthorized`
- User ID from JWT must match or override any user_id in request path

## API Endpoints

### 1. GET /api/{user_id}/tasks
**Description**: Return all tasks belonging to authenticated user
**Authentication**: Required
**Parameters**:
- Path: `{user_id}` - User ID from JWT (validated against token)
- Query (optional): `status` - Filter by status (all, pending, completed)

**Response**:
- Success: `200 OK` with array of task objects
- Error: `401 Unauthorized` for invalid JWT
- Error: `403 Forbidden` for accessing other user's tasks

**Example Response**:
```json
[
  {
    "id": 1,
    "user_id": "user123",
    "title": "Sample task",
    "description": "Sample description",
    "completed": false,
    "created_at": "2026-01-09T10:00:00Z",
    "updated_at": "2026-01-09T10:00:00Z"
  }
]
```

### 2. POST /api/{user_id}/tasks
**Description**: Create a new task for authenticated user
**Authentication**: Required
**Parameters**:
- Path: `{user_id}` - User ID from JWT (validated against token)

**Request Body**:
```json
{
  "title": "string (required)",
  "description": "string (optional)"
}
```

**Response**:
- Success: `201 Created` with created task object
- Error: `400 Bad Request` for invalid input
- Error: `401 Unauthorized` for invalid JWT
- Error: `403 Forbidden` for accessing other user's tasks

**Example Response**:
```json
{
  "id": 1,
  "user_id": "user123",
  "title": "New task",
  "description": "New description",
  "completed": false,
  "created_at": "2026-01-09T10:00:00Z",
  "updated_at": "2026-01-09T10:00:00Z"
}
```

### 3. GET /api/{user_id}/tasks/{id}
**Description**: Return task details
**Authentication**: Required
**Parameters**:
- Path: `{user_id}` - User ID from JWT (validated against token)
- Path: `{id}` - Task ID

**Response**:
- Success: `200 OK` with task object
- Error: `401 Unauthorized` for invalid JWT
- Error: `403 Forbidden` for accessing other user's tasks
- Error: `404 Not Found` for non-existent task

**Example Response**:
```json
{
  "id": 1,
  "user_id": "user123",
  "title": "Sample task",
  "description": "Sample description",
  "completed": false,
  "created_at": "2026-01-09T10:00:00Z",
  "updated_at": "2026-01-09T10:00:00Z"
}
```

### 4. PUT /api/{user_id}/tasks/{id}
**Description**: Update task title or description
**Authentication**: Required
**Parameters**:
- Path: `{user_id}` - User ID from JWT (validated against token)
- Path: `{id}` - Task ID

**Request Body**:
```json
{
  "title": "string (required)",
  "description": "string (optional)"
}
```

**Response**:
- Success: `200 OK` with updated task object
- Error: `400 Bad Request` for invalid input
- Error: `401 Unauthorized` for invalid JWT
- Error: `403 Forbidden` for accessing other user's tasks
- Error: `404 Not Found` for non-existent task

**Example Response**:
```json
{
  "id": 1,
  "user_id": "user123",
  "title": "Updated task",
  "description": "Updated description",
  "completed": false,
  "created_at": "2026-01-09T10:00:00Z",
  "updated_at": "2026-01-09T11:00:00Z"
}
```

### 5. DELETE /api/{user_id}/tasks/{id}
**Description**: Delete a task owned by authenticated user
**Authentication**: Required
**Parameters**:
- Path: `{user_id}` - User ID from JWT (validated against token)
- Path: `{id}` - Task ID

**Response**:
- Success: `204 No Content`
- Error: `401 Unauthorized` for invalid JWT
- Error: `403 Forbidden` for accessing other user's tasks
- Error: `404 Not Found` for non-existent task

### 6. PATCH /api/{user_id}/tasks/{id}/complete
**Description**: Toggle task completion status
**Authentication**: Required
**Parameters**:
- Path: `{user_id}` - User ID from JWT (validated against token)
- Path: `{id}` - Task ID

**Response**:
- Success: `200 OK` with updated task object
- Error: `401 Unauthorized` for invalid JWT
- Error: `403 Forbidden` for accessing other user's tasks
- Error: `404 Not Found` for non-existent task

**Example Response**:
```json
{
  "id": 1,
  "user_id": "user123",
  "title": "Sample task",
  "description": "Sample description",
  "completed": true,
  "created_at": "2026-01-09T10:00:00Z",
  "updated_at": "2026-01-09T11:00:00Z"
}
```

## Error Handling

### HTTP Status Codes
- `200 OK`: Successful GET, PUT, PATCH requests
- `201 Created`: Successful POST request
- `204 No Content`: Successful DELETE request
- `400 Bad Request`: Invalid input/data
- `401 Unauthorized`: Missing or invalid JWT token
- `403 Forbidden`: Attempt to access other user's data
- `404 Not Found`: Resource doesn't exist

### Error Response Format
```json
{
  "detail": "Human-readable error message"
}
```