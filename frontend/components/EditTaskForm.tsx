import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Task, TaskForm } from '../types';

interface EditTaskFormProps {
  task: Task;
  onSubmit: (id: string, data: Partial<TaskForm & { completed: boolean }>) => Promise<void>;
  onCancel: () => void;
}

export const EditTaskForm = ({ task, onSubmit, onCancel }: EditTaskFormProps) => {
  const { register, handleSubmit, formState: { errors }, setValue } = useForm<TaskForm & { completed: boolean }>();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setValue('title', task.title);
    setValue('description', task.description || '');
    setValue('completed', task.completed);
  }, [task, setValue]);

  const onFormSubmit = async (data: TaskForm & { completed: boolean }) => {
    setLoading(true);
    try {
      await onSubmit(task.id, data);
    } catch (error) {
      // Error handled in hook
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700">
          Title
        </label>
        <input
          type="text"
          id="title"
          {...register('title', { required: 'Title is required' })}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
        />
        {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>}
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700">
          Description (Optional)
        </label>
        <textarea
          id="description"
          {...register('description')}
          rows={3}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
        />
      </div>

      <div className="flex items-center">
        <input
          type="checkbox"
          id="completed"
          {...register('completed')}
          className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
        />
        <label htmlFor="completed" className="ml-2 block text-sm text-gray-900">
          Completed
        </label>
      </div>

      <div className="flex justify-end space-x-3">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
        >
          {loading ? 'Updating...' : 'Update Task'}
        </button>
      </div>
    </form>
  );
};