'use client';

import { useState } from 'react';
import { useAuth } from '@/components/auth/auth-context';
import { useRouter } from 'next/navigation';
import TaskForm from '@/components/tasks/task-form';

const NewTaskPage = () => {
  const { authenticated, user } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!authenticated) {
    // Redirect to login if not authenticated
    if (typeof window !== 'undefined') {
      router.push('/login');
    }
    return null;
  }

  const handleSubmit = async (taskData) => {
    setLoading(true);
    setError('');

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

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/${userId}/tasks`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          ...taskData,
          user_id: userId
        })
      });

      if (response.ok) {
        router.push('/dashboard');
      } else {
        const errorData = await response.json();
        setError(errorData.detail || 'Failed to create task');
      }
    } catch (err) {
      setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white shadow rounded-lg overflow-hidden">
          <div className="px-4 py-5 sm:p-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Create New Task</h1>

            {error && (
              <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-md">
                <p className="text-red-700">{error}</p>
              </div>
            )}

            <TaskForm
              onSubmit={handleSubmit}
              submitText="Create Task"
              loading={loading}
              onCancel={() => router.push('/dashboard')}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewTaskPage;