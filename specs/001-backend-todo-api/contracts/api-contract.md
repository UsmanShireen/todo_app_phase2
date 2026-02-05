# API Contract: Backend Todo API

## Base Path
All API endpoints are prefixed with `/api`

## Authentication
All endpoints require JWT token in Authorization header:
```
Authorization: Bearer <JWT_TOKEN>
```

## Error Response Format
```json
{
  "detail": "Error message"
}
```

## API Endpoints

### 1. GET /api/{user_id}/tasks
**Description**: Return all tasks belonging to authenticated user

**Parameters**:
- `user_id` (path): User ID from JWT token (validation required)
- `status` (query, optional): Filter by status - "all", "pending", "completed" (default: "all")

**Headers**:
- Authorization: Bearer <JWT_TOKEN>

**Response**:
- 200: Array of task objects
```json
[
  {
    "id": 1,
    "user_id": "user-uuid",
    "title": "Sample task",
    "description": "Sample description",
    "completed": false,
    "created_at": "2023-01-01T00:00:00Z",
    "updated_at": "2023-01-01T00:00:00Z"
  }
]
```
- 401: Unauthorized
- 403: Forbidden (user_id mismatch)

### 2. POST /api/{user_id}/tasks
**Description**: Create a new task for authenticated user

**Parameters**:
- `user_id` (path): User ID from JWT token (validation required)

**Headers**:
- Authorization: Bearer <JWT_TOKEN>

**Request Body**:
```json
{
  "title": "Task title",
  "description": "Task description (optional)"
}
```

**Response**:
- 201: Created task object
```json
{
  "id": 1,
  "user_id": "user-uuid",
  "title": "Task title",
  "description": "Task description",
  "completed": false,
  "created_at": "2023-01-01T00:00:00Z",
  "updated_at": "2023-01-01T00:00:00Z"
}
```
- 400: Invalid input
- 401: Unauthorized
- 403: Forbidden (user_id mismatch)

### 3. GET /api/{user_id}/tasks/{id}
**Description**: Return task details

**Parameters**:
- `user_id` (path): User ID from JWT token (validation required)
- `id` (path): Task ID

**Headers**:
- Authorization: Bearer <JWT_TOKEN>

**Response**:
- 200: Task object
```json
{
  "id": 1,
  "user_id": "user-uuid",
  "title": "Task title",
  "description": "Task description",
  "completed": false,
  "created_at": "2023-01-01T00:00:00Z",
  "updated_at": "2023-01-01T00:00:00Z"
}
```
- 401: Unauthorized
- 403: Forbidden (user_id mismatch)
- 404: Task not found

### 4. PUT /api/{user_id}/tasks/{id}
**Description**: Update task title or description

**Parameters**:
- `user_id` (path): User ID from JWT token (validation required)
- `id` (path): Task ID

**Headers**:
- Authorization: Bearer <JWT_TOKEN>

**Request Body**:
```json
{
  "title": "Updated task title",
  "description": "Updated task description"
}
```

**Response**:
- 200: Updated task object
```json
{
  "id": 1,
  "user_id": "user-uuid",
  "title": "Updated task title",
  "description": "Updated task description",
  "completed": false,
  "created_at": "2023-01-01T00:00:00Z",
  "updated_at": "2023-01-02T00:00:00Z"
}
```
- 400: Invalid input
- 401: Unauthorized
- 403: Forbidden (user_id mismatch)
- 404: Task not found

### 5. DELETE /api/{user_id}/tasks/{id}
**Description**: Delete a task owned by authenticated user

**Parameters**:
- `user_id` (path): User ID from JWT token (validation required)
- `id` (path): Task ID

**Headers**:
- Authorization: Bearer <JWT_TOKEN>

**Response**:
- 204: No content (success)
- 401: Unauthorized
- 403: Forbidden (user_id mismatch)
- 404: Task not found

### 6. PATCH /api/{user_id}/tasks/{id}/complete
**Description**: Toggle task completion status

**Parameters**:
- `user_id` (path): User ID from JWT token (validation required)
- `id` (path): Task ID

**Headers**:
- Authorization: Bearer <JWT_TOKEN>

**Response**:
- 200: Updated task object with toggled completion status
```json
{
  "id": 1,
  "user_id": "user-uuid",
  "title": "Task title",
  "description": "Task description",
  "completed": true,
  "created_at": "2023-01-01T00:00:00Z",
  "updated_at": "2023-01-02T00:00:00Z"
}
```
- 401: Unauthorized
- 403: Forbidden (user_id mismatch)
- 404: Task not found