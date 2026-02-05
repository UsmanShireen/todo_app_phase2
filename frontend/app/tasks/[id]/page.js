'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/components/auth/auth-context';
import { useRouter, useParams } from 'next/navigation';
import TaskForm from '@/components/tasks/task-form';
import Button from '@/components/ui/button';
import Alert from '@/components/ui/alert';

const TaskDetailPage = () => {
  const { authenticated } = useAuth();
  const router = useRouter();
  const params = useParams(); // { id: string }
  const taskId = params.id;

  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState(false);

  useEffect(() => {
    if (!authenticated) {
      router.push('/login');
      return;
    }

    fetchTask();
  }, [authenticated, router, taskId]);

  const fetchTask = async () => {
    try {
      setLoading(true);
      // Extract user ID from JWT token
      const token = localStorage.getItem('jwt_token');
      let userId = '1'; // fallback

      if (token) {
        try {
          const payload = JSON.parse(atob(token.split('.')[1]));
          userId = payload.user_id || payload.userId || payload.sub || '1';
        } catch (e) {
          console.error('Error decoding token:', e);
        }
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/${userId}/tasks/${taskId}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const data = await response.json();
        setTask(data);
      } else {
        setError('Failed to load task');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!authenticated) {
    return null; // Will redirect in useEffect
  }

  const handleUpdate = async (taskData) => {
    try {
      // Extract user ID from JWT token
      const token = localStorage.getItem('jwt_token');
      let userId = '1'; // fallback

      if (token) {
        try {
          const payload = JSON.parse(atob(token.split('.')[1]));
          userId = payload.user_id || payload.userId || payload.sub || '1';
        } catch (e) {
          console.error('Error decoding token:', e);
        }
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/${userId}/tasks/${taskId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(taskData)
      });

      if (response.ok) {
        const updatedTask = await response.json();
        setTask(updatedTask);
        setEditing(false);
      } else {
        setError('Failed to update task');
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const handleToggleComplete = async () => {
    try {
      // Extract user ID from JWT token
      const token = localStorage.getItem('jwt_token');
      let userId = '1'; // fallback

      if (token) {
        try {
          const payload = JSON.parse(atob(token.split('.')[1]));
          userId = payload.user_id || payload.userId || payload.sub || '1';
        } catch (e) {
          console.error('Error decoding token:', e);
        }
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/${userId}/tasks/${taskId}/complete`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const updatedTask = await response.json();
        setTask(updatedTask);
      } else {
        setError('Failed to update task status');
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async () => {
    try {
      // Extract user ID from JWT token
      const token = localStorage.getItem('jwt_token');
      let userId = '1'; // fallback

      if (token) {
        try {
          const payload = JSON.parse(atob(token.split('.')[1]));
          userId = payload.user_id || payload.userId || payload.sub || '1';
        } catch (e) {
          console.error('Error decoding token:', e);
        }
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/${userId}/tasks/${taskId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        router.push('/dashboard');
      } else {
        setError('Failed to delete task');
      }
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-lg text-gray-600">Loading task...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="max-w-md w-full bg-white p-6 rounded-lg shadow-md">
          <Alert variant="error">{error}</Alert>
          <Button onClick={() => router.back()} className="mt-4 w-full">Go Back</Button>
        </div>
      </div>
    );
  }

  if (!task) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="max-w-md w-full bg-white p-6 rounded-lg shadow-md">
          <Alert variant="error">Task not found</Alert>
          <Button onClick={() => router.push('/dashboard')} className="mt-4 w-full">Back to Dashboard</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white shadow rounded-lg overflow-hidden">
          <div className="px-4 py-5 sm:p-6">
            {!editing ? (
              <>
                <div className="flex justify-between items-start mb-6">
                  <h1 className="text-2xl font-bold text-gray-900">Task Details</h1>
                  <Button onClick={() => setEditing(true)} variant="secondary">
                    Edit
                  </Button>
                </div>

                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-medium text-gray-900">{task.title}</h2>
                    {task.description && (
                      <p className="mt-2 text-gray-600">{task.description}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium text-gray-500">Status</p>
                      <p className={`mt-1 ${
                        task.completed ? 'text-green-600' : 'text-yellow-600'
                      } font-medium`}>
                        {task.completed ? 'Completed' : 'Pending'}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">Created</p>
                      <p className="mt-1 text-gray-900">
                        {new Date(task.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  <div className="flex space-x-3 pt-4">
                    <Button
                      onClick={handleToggleComplete}
                      variant={task.completed ? 'secondary' : 'primary'}
                    >
                      {task.completed ? 'Mark Incomplete' : 'Mark Complete'}
                    </Button>

                    <Button
                      onClick={() => setDeleteConfirm(true)}
                      variant="destructive"
                    >
                      Delete Task
                    </Button>

                    <Button
                      onClick={() => router.push('/dashboard')}
                      variant="outline"
                    >
                      Back to Dashboard
                    </Button>
                  </div>
                </div>
              </>
            ) : (
              <>
                <h2 className="text-xl font-bold text-gray-900 mb-6">Edit Task</h2>

                <TaskForm
                  task={task}
                  onSubmit={handleUpdate}
                  submitText="Update Task"
                  onCancel={() => setEditing(false)}
                />
              </>
            )}

            {deleteConfirm && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                <div className="bg-white rounded-lg p-6 max-w-md w-full">
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Confirm Delete</h3>
                  <p className="text-gray-600 mb-4">Are you sure you want to delete this task? This action cannot be undone.</p>

                  <div className="flex space-x-3">
                    <Button
                      onClick={handleDelete}
                      variant="destructive"
                      className="flex-1"
                    >
                      Delete
                    </Button>
                    <Button
                      onClick={() => setDeleteConfirm(false)}
                      variant="outline"
                      className="flex-1"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskDetailPage;