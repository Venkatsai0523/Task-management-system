'use client';

import { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useTasks } from '../../hooks/useTasks';
import { TaskList } from '../../components/TaskList';
import { AddTaskForm } from '../../components/AddTaskForm';
import { EditTaskForm } from '../../components/EditTaskForm';
import { Task } from '../../types';
import { Plus, Search, Filter } from 'lucide-react';

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const {
    tasks,
    loading,
    pagination,
    createTask,
    updateTask,
    deleteTask,
    toggleTask,
    setPage,
    setSearch,
    setCompletedFilter,
  } = useTasks();

  const [showAddForm, setShowAddForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'completed' | 'pending'>('all');

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    setSearch(value);
  };

  const handleStatusFilter = (value: 'all' | 'completed' | 'pending') => {
    setStatusFilter(value);
    setCompletedFilter(value === 'all' ? undefined : value === 'completed');
  };

  const handleAddTask = async (data: { title: string; description?: string }) => {
    await createTask(data);
    setShowAddForm(false);
  };

  const handleEditTask = async (id: string, data: Partial<{ title: string; description?: string; completed: boolean }>) => {
    await updateTask(id, data);
    setEditingTask(null);
  };

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <h1 className="text-3xl font-bold text-gray-900">Task Dashboard</h1>
            <button
              onClick={logout}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {/* Filters and Search */}
          <div className="mb-6 flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search tasks..."
                  value={searchTerm}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select
                value={statusFilter}
                onChange={(e) => handleStatusFilter(e.target.value as 'all' | 'completed' | 'pending')}
                className="border border-gray-300 rounded-md px-3 py-2 focus:ring-indigo-500 focus:border-indigo-500"
              >
                <option value="all">All Tasks</option>
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
              </select>
              <button
                onClick={() => setShowAddForm(true)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md flex items-center gap-2"
              >
                <Plus className="h-4 w-4" />
                Add Task
              </button>
            </div>
          </div>

          {/* Add Task Form */}
          {showAddForm && (
            <div className="mb-6 bg-white p-6 rounded-lg shadow">
              <h2 className="text-lg font-medium mb-4">Add New Task</h2>
              <AddTaskForm
                onSubmit={handleAddTask}
                onCancel={() => setShowAddForm(false)}
              />
            </div>
          )}

          {/* Edit Task Form */}
          {editingTask && (
            <div className="mb-6 bg-white p-6 rounded-lg shadow">
              <h2 className="text-lg font-medium mb-4">Edit Task</h2>
              <EditTaskForm
                task={editingTask}
                onSubmit={handleEditTask}
                onCancel={() => setEditingTask(null)}
              />
            </div>
          )}

          {/* Tasks List */}
          {loading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto"></div>
            </div>
          ) : (
            <TaskList
              tasks={tasks}
              onToggle={toggleTask}
              onEdit={setEditingTask}
              onDelete={deleteTask}
            />
          )}

          {/* Pagination */}
          {pagination && pagination.pages > 1 && (
            <div className="mt-6 flex justify-center">
              <nav className="flex items-center space-x-2">
                <button
                  onClick={() => setPage(Math.max(1, pagination.page - 1))}
                  disabled={pagination.page === 1}
                  className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50"
                >
                  Previous
                </button>
                {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setPage(page)}
                    className={`px-3 py-2 text-sm font-medium rounded-md ${
                      page === pagination.page
                        ? 'text-indigo-600 bg-indigo-50 border border-indigo-500'
                        : 'text-gray-500 bg-white border border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {page}
                  </button>
                ))}
                <button
                  onClick={() => setPage(Math.min(pagination.pages, pagination.page + 1))}
                  disabled={pagination.page === pagination.pages}
                  className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50"
                >
                  Next
                </button>
              </nav>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}