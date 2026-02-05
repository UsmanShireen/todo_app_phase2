# Quickstart Guide: Backend Todo API

## Prerequisites

- Python 3.11+
- Pip package manager
- Access to Neon Serverless PostgreSQL database
- Better Auth JWT secret for validation

## Setup

### 1. Clone the repository
```bash
git clone <repository-url>
cd <project-root>
```

### 2. Create virtual environment
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

### 3. Install dependencies
```bash
pip install fastapi uvicorn sqlmodel python-jose[cryptography] python-multipart python-dotenv
```

### 4. Create environment file
Create `.env` file in the project root:
```env
NEON_DB_URL=postgresql://username:password@host:port/database
BETTER_AUTH_SECRET=your_jwt_secret_key
BETTER_AUTH_URL=https://your-better-auth-instance.com
ENVIRONMENT=development
```

## Project Structure
```
backend/
├── main.py                 # FastAPI application entry point
├── db.py                   # Database configuration
├── models.py               # SQLModel models
├── auth/
│   └── jwt.py              # JWT validation logic
└── routes/
    └── tasks.py            # Task API endpoints
```

## Running the Application

### 1. Start the development server
```bash
uvicorn main:app --reload --port 8000
```

### 2. Access the API
- API endpoints: `http://localhost:8000/api/{user_id}/tasks`
- Interactive documentation: `http://localhost:8000/docs`
- Alternative documentation: `http://localhost:8000/redoc`

## API Usage

### Authentication
All endpoints require JWT token in Authorization header:
```
Authorization: Bearer <JWT_TOKEN>
```

### Example API Calls
```bash
# Get user's tasks
curl -H "Authorization: Bearer <TOKEN>" \
     http://localhost:8000/api/user123/tasks

# Create a new task
curl -X POST \
     -H "Authorization: Bearer <TOKEN>" \
     -H "Content-Type: application/json" \
     -d '{"title": "New task", "description": "Task description"}' \
     http://localhost:8000/api/user123/tasks
```

## Development Commands

### Run tests
```bash
pytest
```

### Format code
```bash
black .
```

### Check types
```bash
mypy .
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEON_DB_URL` | PostgreSQL connection string | Yes |
| `BETTER_AUTH_SECRET` | JWT secret for token validation | Yes |
| `BETTER_AUTH_URL` | Better Auth service URL | Yes |
| `ENVIRONMENT` | Environment (development/production) | No (default: development) |

## Troubleshooting

### Common Issues
1. **Database Connection Error**: Verify `NEON_DB_URL` is correct and database is accessible
2. **JWT Validation Error**: Ensure `BETTER_AUTH_SECRET` matches the one used by Better Auth
3. **CORS Issues**: Verify frontend origin is allowed in CORS middleware