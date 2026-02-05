# Data Model: Backend Todo API

## Entity Definitions

### Task Entity

**Description**: Represents a user's todo item with properties for title, description, and completion status.

**Fields**:
- `id`: Integer (Primary Key, Auto-generated)
  - Unique identifier for each task
  - Auto-incrementing integer
- `user_id`: String (Indexed)
  - Owner identifier extracted from JWT token
  - Foreign key conceptually linking to user account
  - Indexed for efficient querying by user
- `title`: String (Required, Max 200 characters)
  - Brief description of the task
  - Required field for all tasks
  - Character limit to prevent excessively long titles
- `description`: Text (Optional)
  - Detailed description of the task
  - Nullable field for additional information
- `completed`: Boolean (Default: False)
  - Status indicator for task completion
  - Tracks whether the task has been completed
- `created_at`: DateTime (Auto-generated)
  - Timestamp of when the task was created
  - Automatically set when record is created
- `updated_at`: DateTime (Auto-generated)
  - Timestamp of last modification
  - Automatically updated when record is modified

**Validation Rules**:
- `title` must be between 1-200 characters
- `user_id` must match the authenticated user's ID from JWT
- `completed` defaults to False when creating new tasks
- `created_at` and `updated_at` are automatically managed by the system

**Relationships**:
- Belongs to one User (conceptual relationship via user_id)
- One user can have many tasks

### User (Conceptual)

**Description**: Represents an authenticated user identified by user_id from JWT token.

**Fields** (Conceptual, stored in JWT):
- `user_id`: String (From JWT)
  - Unique identifier for the user
  - Extracted from the authenticated JWT token
- `email`: String (Optional, From JWT)
  - User's email address (if available in JWT)

## State Transitions

### Task State Transitions
- **Creation**: New task starts with `completed=False`
- **Completion**: `completed` changes from `False` to `True` via PATCH /complete endpoint
- **Reopening**: `completed` changes from `True` to `False` via PATCH /complete endpoint
- **Deletion**: Task is removed from the system via DELETE endpoint

## Data Access Patterns

### Query Patterns
1. **User's Tasks**: Query by `user_id` to retrieve all tasks for a specific user
2. **Filtered Tasks**: Query by `user_id` AND `completed` status for filtering
3. **Single Task**: Query by `id` AND `user_id` to ensure user owns the task

### Indexing Strategy
- Primary index on `id` (default primary key)
- Composite index on `(user_id, id)` for efficient user-based queries
- Additional index on `completed` if status-based queries are frequent

## Constraints

### Business Constraints
- Users can only access tasks associated with their `user_id`
- Task ownership cannot be changed after creation
- Task `user_id` must match the authenticated user from JWT during operations

### Technical Constraints
- `title` field limited to 200 characters
- `user_id` field indexed for performance
- `created_at` and `updated_at` timestamps automatically managed