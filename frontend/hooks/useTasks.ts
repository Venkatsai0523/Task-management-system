import { useState, useEffect } from 'react';
import { tasksAPI } from '../services/api';
import { Task, TasksResponse } from '../types';
import toast from 'react-hot-toast';

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState<TasksResponse['pagination'] | null>(null);
  const [filters, setFilters] = useState({
    page: 1,
    limit: 10,
    search: '',
    completed: undefined as boolean | undefined,
  });

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const response = await tasksAPI.getTasks(filters);
      setTasks(response.tasks);
      setPagination(response.pagination);
    } catch (error: any) {
      toast.error('Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [filters]);

  const createTask = async (data: { title: string; description?: string }) => {
    try {
      const newTask = await tasksAPI.createTask(data);
      setTasks(prev => [newTask, ...prev]);
      toast.success('Task created successfully');
      return newTask;
    } catch (error: any) {
      toast.error('Failed to create task');
      throw error;
    }
  };

  const updateTask = async (id: string, data: Partial<{ title: string; description?: string; completed: boolean }>) => {
    try {
      const updatedTask = await tasksAPI.updateTask(id, data);
      setTasks(prev => prev.map(task => task.id === id ? updatedTask : task));
      toast.success('Task updated successfully');
      return updatedTask;
    } catch (error: any) {
      toast.error('Failed to update task');
      throw error;
    }
  };

  const deleteTask = async (id: string) => {
    try {
      await tasksAPI.deleteTask(id);
      setTasks(prev => prev.filter(task => task.id !== id));
      toast.success('Task deleted successfully');
    } catch (error: any) {
      toast.error('Failed to delete task');
      throw error;
    }
  };

  const toggleTask = async (id: string) => {
    try {
      const updatedTask = await tasksAPI.toggleTask(id);
      setTasks(prev => prev.map(task => task.id === id ? updatedTask : task));
      toast.success('Task status updated');
      return updatedTask;
    } catch (error: any) {
      toast.error('Failed to toggle task');
      throw error;
    }
  };

  const setPage = (page: number) => {
    setFilters(prev => ({ ...prev, page }));
  };

  const setSearch = (search: string) => {
    setFilters(prev => ({ ...prev, search, page: 1 }));
  };

  const setCompletedFilter = (completed: boolean | undefined) => {
    setFilters(prev => ({ ...prev, completed, page: 1 }));
  };

  return {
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
    refetch: fetchTasks,
  };
};