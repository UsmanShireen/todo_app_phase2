# Phase II Full-Stack Todo Web Application

## Backend Setup

### Prerequisites
- Python 3.11+
- pip
- PostgreSQL (or use Neon Serverless PostgreSQL)

### Installation

1. Clone the repository
2. Navigate to the project directory
3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Create a `.env` file in the root directory with the following variables:
```env
NEON_DB_URL=postgresql://username:password@ep-xxxxxxx.us-east-1.aws.neon.tech/dbname?sslmode=require
BETTER_AUTH_SECRET=your-better-auth-secret-key-here
BETTER_AUTH_URL=http://localhost:8080
```

### Running the Backend

To start the backend server:
```bash
cd backend
python main.py
```

Or using uvicorn directly:
```bash
uvicorn backend.main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at `http://localhost:8000`.

### API Documentation

Swagger UI is available at `http://localhost:8000/docs`
ReDoc is available at `http://localhost:8000/redoc`

## API Endpoints

### Authentication
All endpoints require a valid JWT token in the Authorization header:
```
Authorization: Bearer <jwt-token>
```

### Task Management Endpoints

#### Get all tasks for a user
```
GET /api/{user_id}/tasks
```

Query Parameters:
- `status`: Filter by status (`all`, `pending`, `completed`) - optional

#### Create a new task
```
POST /api/{user_id}/tasks
```

Request Body:
```json
{
  "title": "Task title",
  "description": "Task description (optional)",
  "completed": false
}
```

#### Get a specific task
```
GET /api/{user_id}/tasks/{task_id}
```

#### Update a task
```
PUT /api/{user_id}/tasks/{task_id}
```

Request Body:
```json
{
  "title": "Updated title (optional)",
  "description": "Updated description (optional)",
  "completed": true
}
```

#### Delete a task
```
DELETE /api/{user_id}/tasks/{task_id}
```

#### Toggle task completion status
```
PATCH /api/{user_id}/tasks/{task_id}/complete
```

## Security Features

- JWT token validation on all endpoints
- User isolation - users can only access their own tasks
- Input validation for all request parameters
- Proper error handling with appropriate HTTP status codes

## Environment Variables

- `NEON_DB_URL`: PostgreSQL connection string
- `BETTER_AUTH_SECRET`: Secret key for JWT validation
- `BETTER_AUTH_URL`: Better Auth service URL

## Database

The application uses SQLModel with PostgreSQL. Tables are automatically created on startup.