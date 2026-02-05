# Todo API Backend

This is the backend for the Full-Stack Todo Web Application, built with FastAPI and SQLModel, connecting to Neon PostgreSQL database with Better Auth integration.

## Features

- FastAPI-based REST API
- JWT authentication with Better Auth integration
- Neon PostgreSQL database with SQLModel ORM
- User isolation - users can only access their own tasks
- Complete CRUD operations for tasks
- Docker and docker-compose support

## Prerequisites

- Python 3.11+
- PostgreSQL database (Neon recommended)
- Better Auth service for JWT authentication

## Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd <repository-directory>
   cd backend
   ```

2. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Configure environment variables**
   Copy the example environment file and update with your values:
   ```bash
   cp .env.example .env
   ```

   Update the `.env` file with your:
   - Neon PostgreSQL database URL
   - Better Auth secret key
   - Better Auth URL

4. **Run the application**
   ```bash
   uvicorn main:app --reload --port 8000
   ```

## Running with Docker

1. **Build and run with docker-compose**
   ```bash
   docker-compose up --build
   ```

2. **Or run the application directly with Docker**
   ```bash
   docker build -t todo-backend .
   docker run -p 8000:8000 --env-file .env todo-backend
   ```

## API Endpoints

The API follows the pattern: `http://localhost:8000/api/{user_id}/...`

### Authentication
All endpoints require a valid JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

### Available Endpoints

- `GET /api/{user_id}/tasks` - Get all tasks for user (with optional status filter)
- `POST /api/{user_id}/tasks` - Create a new task
- `GET /api/{user_id}/tasks/{task_id}` - Get a specific task
- `PUT /api/{user_id}/tasks/{task_id}` - Update a task
- `DELETE /api/{user_id}/tasks/{task_id}` - Delete a task
- `PATCH /api/{user_id}/tasks/{task_id}/complete` - Toggle task completion status

### Example Usage

```bash
# Get all tasks for user
curl -H "Authorization: Bearer <jwt_token>" http://localhost:8000/api/user123/tasks

# Create a new task
curl -X POST -H "Authorization: Bearer <jwt_token>" \
  -H "Content-Type: application/json" \
  -d '{"title": "New task", "description": "Task description"}' \
  http://localhost:8000/api/user123/tasks

# Update a task
curl -X PUT -H "Authorization: Bearer <jwt_token>" \
  -H "Content-Type: application/json" \
  -d '{"title": "Updated task", "description": "Updated description", "completed": false}' \
  http://localhost:8000/api/user123/tasks/1

# Toggle task completion
curl -X PATCH -H "Authorization: Bearer <jwt_token>" \
  http://localhost:8000/api/user123/tasks/1/complete
```

## Database Models

### Task Model
- `id` (int, primary key)
- `title` (str, required, max 200 chars)
- `description` (str, optional)
- `user_id` (str, indexed, from JWT)
- `completed` (bool, default false)
- `created_at` (datetime)
- `updated_at` (datetime)

## Security

- JWT token validation using Better Auth secret
- User isolation - users can only access their own data
- Input validation with Pydantic models
- SQL injection prevention with SQLModel/SQLAlchemy

## Development

- The application uses FastAPI's automatic API documentation at `/docs` and `/redoc`
- Database tables are created automatically on startup
- All API endpoints are protected with JWT authentication

## Troubleshooting

- Make sure your `.env` file has the correct database URL and Better Auth configuration
- Ensure the Better Auth service is running and the JWT token is valid
- Check that the database is accessible and credentials are correct
- Verify that the user_id in the URL matches the user_id in the JWT token