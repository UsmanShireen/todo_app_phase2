# Research: Backend Todo API Implementation

## Technology Choices & Decisions

### 1. Language and Framework Selection
- **Decision**: Python 3.11 with FastAPI
- **Rationale**: FastAPI offers excellent performance, automatic API documentation, strong typing support, and asynchronous capabilities. It's ideal for REST API development and integrates well with the required JWT authentication.
- **Alternatives considered**:
  - Node.js/Express: Popular but slower than FastAPI
  - Django: More complex than needed for this API-only backend
  - Flask: Less performant and lacks built-in async support

### 2. Database and ORM Selection
- **Decision**: Neon Serverless PostgreSQL with SQLModel
- **Rationale**: SQLModel combines SQLAlchemy and Pydantic, offering type safety and easy validation. Neon provides serverless PostgreSQL with excellent scalability and developer experience.
- **Alternatives considered**:
  - Peewee: Simpler ORM but lacks advanced features
  - Tortoise ORM: Good async support but less mature than SQLModel
  - Raw SQLAlchemy: More control but more boilerplate code

### 3. Authentication Approach
- **Decision**: JWT token validation using PyJWT library
- **Rationale**: Matches the specification requirement for JWT validation from Better Auth. PyJWT is the standard library for JWT handling in Python.
- **Alternatives considered**:
  - OAuth2: More complex than needed
  - Session-based auth: Doesn't match frontend architecture
  - Custom token system: Reinventing the wheel

### 4. Project Structure
- **Decision**: Organize code following the specified structure (main.py, db.py, models.py, routes/tasks.py, auth/jwt.py)
- **Rationale**: This follows FastAPI best practices and matches the specification requirements.
- **Alternatives considered**:
  - Monolithic app: Harder to maintain
  - Different folder structure: Would not match specification

### 5. Dependency Management
- **Decision**: Use Poetry or pip with requirements.txt
- **Rationale**: Both are standard for Python projects. Poetry offers better dependency resolution but pip is simpler.
- **Chosen approach**: Using pip with requirements.txt for simplicity
- **Dependencies needed**:
  - fastapi
  - uvicorn
  - sqlmodel
  - psycopg2-binary (PostgreSQL driver)
  - python-jose[cryptography] (JWT handling)
  - python-multipart
  - python-dotenv
  - corsmiddleware

### 6. Environment Configuration
- **Decision**: Use python-dotenv for environment variable management
- **Rationale**: Standard practice for managing environment variables in Python applications
- **Configuration needed**:
  - NEON_DB_URL: Database connection string
  - BETTER_AUTH_SECRET: JWT secret for validation
  - BETTER_AUTH_URL: Better Auth service URL
  - ENVIRONMENT: To distinguish between development and production

### 7. Error Handling Strategy
- **Decision**: Use FastAPI's HTTPException for standard HTTP errors
- **Rationale**: Built-in FastAPI functionality that properly handles HTTP status codes and error responses
- **Implementation**: Create custom exception handlers for consistent error responses

### 8. CORS Configuration
- **Decision**: Configure CORS middleware to allow frontend origin
- **Rationale**: Required for frontend-backend integration as specified
- **Implementation**: Allow specific origins, methods, and headers

## Implementation Considerations

### JWT Validation Process
1. Extract JWT from Authorization header (Bearer token format)
2. Verify JWT signature using BETTER_AUTH_SECRET
3. Decode token to extract user_id
4. Validate token expiration
5. Attach user_id to request context for use in endpoints

### User Isolation Strategy
- All endpoints that access tasks must verify that the user_id from the JWT matches the user_id in the request path
- Use dependency injection to validate user permissions before processing requests
- Return 403 Forbidden for unauthorized access attempts

### Database Indexing
- Primary key on task id
- Index on user_id for efficient user-based queries
- Potentially index completed field if filtering by status is common

### API Response Format
- Consistent JSON structure for all responses
- Proper HTTP status codes for success and error cases
- Standardized error response format