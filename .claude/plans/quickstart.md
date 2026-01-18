# Quickstart Guide: Phase II Full-Stack Todo Web Application Frontend

## Prerequisites
- Node.js 18+ installed
- npm or yarn package manager
- Access to backend API (running on localhost:8000 or deployed endpoint)

## Setup Instructions

### 1. Clone and Navigate
```bash
# Navigate to frontend directory
cd frontend
```

### 2. Install Dependencies
```bash
npm install
# or
yarn install
```

### 3. Environment Configuration
Create `.env.local` file with:
```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000/api
NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:3000
```

### 4. Run Development Server
```bash
npm run dev
# or
yarn dev
```

## Key Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run linter

## Project Structure
```
frontend/
├── app/
│   ├── login/
│   ├── dashboard/
│   ├── task/
│   └── globals.css
├── components/
│   ├── ui/
│   ├── tasks/
│   └── layout/
├── lib/
│   └── api-client.js
├── public/
└── package.json
```

## API Integration

### Using the API Client
```javascript
import { apiClient } from '@/lib/api-client';

// Get all tasks
const tasks = await apiClient.get('/tasks');

// Create a task
const newTask = await apiClient.post('/tasks', { title: 'New task', description: 'Task description' });

// Update a task
const updatedTask = await apiClient.put('/tasks/123', { title: 'Updated task', completed: true });

// Delete a task
await apiClient.delete('/tasks/123');
```

## Authentication

### Protected Routes
Use the `withAuth` higher-order component or middleware to protect routes:
```javascript
import { withAuth } from '@/lib/auth';

export default withAuth(function DashboardPage() {
  // Component content
});
```

## Component Usage

### Task Components
```jsx
import { TaskList } from '@/components/tasks/task-list';
import { TaskCard } from '@/components/tasks/task-card';
import { TaskForm } from '@/components/tasks/task-form';

// Render task list
<TaskList tasks={tasks} />

// Render individual task card
<TaskCard task={task} onEdit={handleEdit} onDelete={handleDelete} />

// Render task form
<TaskForm onSubmit={handleSubmit} initialValues={task} />
```

## Environment Variables

- `NEXT_PUBLIC_API_BASE_URL` - Backend API base URL
- `NEXT_PUBLIC_BETTER_AUTH_URL` - Better Auth server URL
- `NEXT_PUBLIC_JWT_SECRET` - JWT verification secret (if needed client-side)

## Troubleshooting

### Common Issues
1. **API requests failing**: Verify backend is running and API_BASE_URL is correct
2. **Authentication not working**: Check Better Auth configuration and cookie settings
3. **Styling issues**: Ensure Tailwind CSS is properly configured

### Debugging Tips
- Check browser developer tools for API errors
- Verify environment variables are set correctly
- Ensure backend and frontend are on compatible versions