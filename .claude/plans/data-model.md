# Data Model: Phase II Full-Stack Todo Web Application Frontend

## Task Entity

### Properties
- **id**: string (unique identifier, required)
- **title**: string (task title, required, max 255 characters)
- **description**: string (detailed task description, optional, max 1000 characters)
- **completed**: boolean (completion status, default: false)
- **created_at**: string (ISO date string, read-only)
- **updated_at**: string (ISO date string, read-only)

### Validation Rules
- Title must be 1-255 characters
- Description, if provided, must be 0-1000 characters
- Completed must be boolean
- ID must be UUID format

### State Transitions
- Pending → Completed (when user marks task complete)
- Completed → Pending (when user reopens task)

## User Session Entity

### Properties
- **user_id**: string (unique user identifier, required)
- **email**: string (user email address, required)
- **jwt_token**: string (authentication token, required)
- **expires_at**: string (token expiration date, required)

### Validation Rules
- Email must be valid email format
- JWT token must be properly formatted
- Expiration must be in the future

### State Transitions
- Unauthenticated → Authenticated (after successful login)
- Authenticated → Unauthenticated (after logout/expired token)