'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/components/auth/auth-context';
import ProtectedRoute from '@/components/auth/protected-route';
import TaskList from '@/components/tasks/task-list';
import TaskForm from '@/components/tasks/task-form';
import Modal from '@/components/ui/modal';
import apiClient from '@/lib/api-client';
import Button from '@/components/ui/button';
import Alert from '@/components/ui/alert';

const DashboardPage = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filter, setFilter] = useState('all'); // all, completed, pending
  const [sort, setSort] = useState('newest'); // newest, oldest, title
  const { authenticated } = useAuth();

  useEffect(() => {
    if (authenticated) {
      fetchTasks();
    }
  }, [authenticated]);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await apiClient.get('/tasks');
      setTasks(response.data.tasks || []);
      setError('');
    } catch (err) {
      setError('Failed to load tasks. Please try again.');
      console.error('Error fetching tasks:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (taskData) => {
    try {
      const response = await apiClient.post('/tasks', taskData);
      setTasks([response.data, ...tasks]);
      setShowTaskForm(false);
    } catch (err) {
      setError('Failed to create task. Please try again.');
      console.error('Error creating task:', err);
    }
  };

  const handleUpdateTask = async (taskData) => {
    try {
      const response = await apiClient.put(`/tasks/${taskData.id}`, {
        title: taskData.title,
        description: taskData.description,
        completed: taskData.completed
      });

      setTasks(tasks.map(task =>
        task.id === taskData.id ? response.data : task
      ));
      setEditingTask(null);
      setShowTaskForm(false);
    } catch (err) {
      setError('Failed to update task. Please try again.');
      console.error('Error updating task:', err);
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await apiClient.delete(`/tasks/${taskId}`);
        setTasks(tasks.filter(task => task.id !== taskId));
      } catch (err) {
        setError('Failed to delete task. Please try again.');
        console.error('Error deleting task:', err);
      }
    }
  };

  const handleCompleteTask = async (taskId, completed) => {
    try {
      const task = tasks.find(t => t.id === taskId);
      const response = await apiClient.put(`/tasks/${taskId}`, {
        ...task,
        completed
      });

      setTasks(tasks.map(t =>
        t.id === taskId ? response.data : t
      ));
    } catch (err) {
      setError('Failed to update task. Please try again.');
      console.error('Error updating task:', err);
    }
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowTaskForm(true);
  };

  const filteredAndSortedTasks = () => {
    let filtered = tasks;

    // Apply filter
    if (filter === 'completed') {
      filtered = tasks.filter(task => task.completed);
    } else if (filter === 'pending') {
      filtered = tasks.filter(task => !task.completed);
    }

    // Apply sort
    if (sort === 'newest') {
      filtered.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    } else if (sort === 'oldest') {
      filtered.sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
    } else if (sort === 'title') {
      filtered.sort((a, b) => a.title.localeCompare(b.title));
    }

    return filtered;
  };

  const filteredTasks = filteredAndSortedTasks();

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8 flex justify-between items-center">
            <h1 className="text-3xl font-bold text-gray-900">Task Dashboard</h1>
            <div className="flex items-center space-x-4">
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Tasks</option>
                <option value="completed">Completed</option>
                <option value="pending">Pending</option>
              </select>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="title">Title (A-Z)</option>
              </select>
              <Button onClick={() => setShowTaskForm(true)}>
                Add Task
              </Button>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
          {error && <Alert variant="error">{error}</Alert>}

          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="text-lg">Loading tasks...</div>
            </div>
          ) : (
            <>
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-800">
                  {filter === 'all'
                    ? `All Tasks (${filteredTasks.length})`
                    : filter === 'completed'
                      ? `Completed Tasks (${filteredTasks.length})`
                      : `Pending Tasks (${filteredTasks.length})`}
                </h2>
              </div>

              <TaskList
                tasks={filteredTasks}
                onEdit={handleEditTask}
                onDelete={handleDeleteTask}
                onComplete={handleCompleteTask}
              />
            </>
          )}
        </main>

        <Modal
          isOpen={showTaskForm}
          onClose={() => {
            setShowTaskForm(false);
            setEditingTask(null);
          }}
          title={editingTask ? 'Edit Task' : 'Create New Task'}
        >
          <TaskForm
            initialData={editingTask}
            onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
            onCancel={() => {
              setShowTaskForm(false);
              setEditingTask(null);
            }}
          />
        </Modal>
      </div>
    </ProtectedRoute>
  );
};

export default DashboardPage;