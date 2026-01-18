# API Contract: Tasks Management

## Base URL
`http://localhost:8000/api` (development) or `https://your-domain.com/api` (production)

## Authentication
All endpoints require JWT token in Authorization header:
```
Authorization: Bearer {jwt_token}
```

## Endpoints

### GET /tasks
**Description**: Retrieve all tasks for the authenticated user
**Authentication**: Required

#### Response
**Success (200 OK)**
```json
{
  "tasks": [
    {
      "id": "uuid-string",
      "title": "Task title",
      "description": "Task description",
      "completed": false,
      "created_at": "2023-01-01T00:00:00Z",
      "updated_at": "2023-01-01T00:00:00Z"
    }
  ]
}
```

### POST /tasks
**Description**: Create a new task
**Authentication**: Required

#### Request Body
```json
{
  "title": "Task title",
  "description": "Task description"
}
```

#### Response
**Success (201 Created)**
```json
{
  "id": "uuid-string",
  "title": "Task title",
  "description": "Task description",
  "completed": false,
  "created_at": "2023-01-01T00:00:00Z",
  "updated_at": "2023-01-01T00:00:00Z"
}
```

**Error (400 Bad Request)**
```json
{
  "error": "Validation error message"
}
```

### GET /tasks/{id}
**Description**: Retrieve a specific task
**Authentication**: Required

#### Response
**Success (200 OK)**
```json
{
  "id": "uuid-string",
  "title": "Task title",
  "description": "Task description",
  "completed": false,
  "created_at": "2023-01-01T00:00:00Z",
  "updated_at": "2023-01-01T00:00:00Z"
}
```

### PUT /tasks/{id}
**Description**: Update a specific task
**Authentication**: Required

#### Request Body
```json
{
  "title": "Updated task title",
  "description": "Updated task description",
  "completed": true
}
```

#### Response
**Success (200 OK)**
```json
{
  "id": "uuid-string",
  "title": "Updated task title",
  "description": "Updated task description",
  "completed": true,
  "created_at": "2023-01-01T00:00:00Z",
  "updated_at": "2023-01-01T00:00:00Z"
}
```

### DELETE /tasks/{id}
**Description**: Delete a specific task
**Authentication**: Required

#### Response
**Success (204 No Content)**
- No response body

**Error (404 Not Found)**
```json
{
  "error": "Task not found"
}
```

## Authentication Endpoints

### POST /auth/login
**Description**: Authenticate user and return JWT token

#### Request Body
```json
{
  "email": "user@example.com",
  "password": "user_password"
}
```

#### Response
**Success (200 OK)**
```json
{
  "token": "jwt_token_string",
  "user": {
    "id": "user_uuid",
    "email": "user@example.com"
  }
}
```

### POST /auth/signup
**Description**: Register new user and return JWT token

#### Request Body
```json
{
  "email": "user@example.com",
  "password": "user_password",
  "name": "User Name"
}
```

#### Response
**Success (201 Created)**
```json
{
  "token": "jwt_token_string",
  "user": {
    "id": "user_uuid",
    "email": "user@example.com"
  }
}
```

### POST /auth/logout
**Description**: Invalidate user session
**Authentication**: Required

#### Response
**Success (200 OK)**
```json
{
  "message": "Successfully logged out"
}
```