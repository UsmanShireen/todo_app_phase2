'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/components/auth/auth-context';
import ProtectedRoute from '@/components/auth/protected-route';
import TaskForm from '@/components/tasks/task-form';
import Modal from '@/components/ui/modal';
import apiClient from '@/lib/api-client';
import Button from '@/components/ui/button';
import Alert from '@/components/ui/alert';
import { format } from 'date-fns';

const TaskDetailPage = () => {
  const { id } = useParams();
  const router = useRouter();
  const { authenticated } = useAuth();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showEditModal, setShowEditModal] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (authenticated && id) {
      fetchTask();
    }
  }, [authenticated, id]);

  const fetchTask = async () => {
    try {
      setLoading(true);
      const response = await apiClient.get(`/tasks/${id}`);
      setTask(response.data);
      setError('');
    } catch (err) {
      setError('Failed to load task. It may not exist or you may not have access to it.');
      console.error('Error fetching task:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateTask = async (taskData) => {
    try {
      const response = await apiClient.put(`/tasks/${id}`, {
        title: taskData.title,
        description: taskData.description,
        completed: taskData.completed
      });

      setTask(response.data);
      setShowEditModal(false);
    } catch (err) {
      setError('Failed to update task. Please try again.');
      console.error('Error updating task:', err);
    }
  };

  const handleDeleteTask = async () => {
    if (window.confirm('Are you sure you want to delete this task? This action cannot be undone.')) {
      try {
        setDeleting(true);
        await apiClient.delete(`/tasks/${id}`);
        router.push('/dashboard');
      } catch (err) {
        setError('Failed to delete task. Please try again.');
        setDeleting(false);
        console.error('Error deleting task:', err);
      }
    }
  };

  const handleCompleteToggle = async () => {
    try {
      const response = await apiClient.put(`/tasks/${id}`, {
        ...task,
        completed: !task.completed
      });

      setTask(response.data);
    } catch (err) {
      setError('Failed to update task status. Please try again.');
      console.error('Error updating task status:', err);
    }
  };

  if (loading) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-lg">Loading task...</div>
        </div>
      </ProtectedRoute>
    );
  }

  if (error && !task) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-md">
            <Alert variant="error">{error}</Alert>
            <div className="mt-4 text-center">
              <Button onClick={() => router.push('/dashboard')}>
                Back to Dashboard
              </Button>
            </div>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8 flex justify-between items-center">
            <h1 className="text-3xl font-bold text-gray-900">Task Details</h1>
            <div className="flex space-x-3">
              <Button
                variant="outline"
                onClick={() => router.back()}
              >
                Back
              </Button>
            </div>
          </div>
        </header>

        <main className="max-w-3xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
          {error && <Alert variant="error">{error}</Alert>}

          {task ? (
            <div className="bg-white rounded-lg shadow-md p-8 border border-gray-200">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <div className="flex items-center mb-4">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={handleCompleteToggle}
                      className="h-6 w-6 text-blue-600 rounded focus:ring-blue-500"
                      aria-label={task.completed ? 'Mark task as incomplete' : 'Mark task as complete'}
                    />
                    <h2 className={`ml-3 text-2xl font-bold ${task.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                      {task.title}
                    </h2>
                  </div>

                  <div className="mt-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                      task.completed
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {task.completed ? 'Completed' : 'Pending'}
                    </span>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <Button
                    variant="outline"
                    onClick={() => setShowEditModal(true)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="destructive"
                    onClick={handleDeleteTask}
                    disabled={deleting}
                  >
                    {deleting ? 'Deleting...' : 'Delete'}
                  </Button>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="text-lg font-medium text-gray-900 mb-2">Description</h3>
                <p className="text-gray-700 whitespace-pre-wrap">{task.description || 'No description provided.'}</p>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4 text-sm text-gray-600">
                <div>
                  <span className="font-medium">Created:</span> {format(new Date(task.created_at), 'PPpp')}
                </div>
                <div>
                  <span className="font-medium">Updated:</span> {format(new Date(task.updated_at), 'PPpp')}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">Task not found</p>
              <p className="text-gray-400 mt-2">The task you're looking for may have been deleted.</p>
              <div className="mt-4">
                <Button onClick={() => router.push('/dashboard')}>
                  Back to Dashboard
                </Button>
              </div>
            </div>
          )}
        </main>

        <Modal
          isOpen={showEditModal}
          onClose={() => setShowEditModal(false)}
          title="Edit Task"
        >
          <TaskForm
            initialData={task}
            onSubmit={handleUpdateTask}
            onCancel={() => setShowEditModal(false)}
          />
        </Modal>
      </div>
    </ProtectedRoute>
  );
};

export default TaskDetailPage;