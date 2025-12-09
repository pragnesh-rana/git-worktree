import { useState } from 'react';
import { TodoItem } from './TodoItem';
import { useTodos } from '@/hooks/useTodos';

export function TodoList() {
  const [newTodo, setNewTodo] = useState('');
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
  
  const {
    todos,
    isLoading,
    error,
    createTodo,
    toggleTodo,
    updateTodo,
    deleteTodo,
    clearCompleted,
  } = useTodos();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTodo.trim()) return;
    
    try {
      await createTodo(newTodo);
      setNewTodo('');
    } catch (error) {
      console.error('Failed to create todo:', error);
    }
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const activeTodosCount = todos.filter(todo => !todo.completed).length;
  const hasCompletedTodos = todos.some(todo => todo.completed);

  if (isLoading && todos.length === 0) {
    return (
      <div className="max-w-2xl mx-auto mt-8 p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-300">Loading todos....</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-2xl mx-auto mt-8 p-6 bg-red-50 dark:bg-red-900/20 rounded-lg shadow-md">
        <div className="text-red-600 dark:text-red-400">
          <p className="font-medium">Error loading todos</p>
          <p className="text-sm mt-1">{error instanceof Error ? error.message : 'An unknown error occurred'}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto mt-8 bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Todo App</h1>
        <p className="text-gray-600 dark:text-gray-300">
          A simple todo app built with Next.js and TanStack Query
        </p>
      </div>

      {/* Add Todo Form */}
      <form onSubmit={handleSubmit} className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex gap-2">
          <input
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            placeholder="What needs to be done?"
            className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={!newTodo.trim() || isLoading}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Add
          </button>
        </div>
      </form>

      {/* Todo List */}
      {todos.length > 0 ? (
        <>
          <ul className="divide-y divide-gray-200 dark:divide-gray-700">
            {filteredTodos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={(id, completed) => toggleTodo({ id, completed })}
                onUpdate={(id, title) => updateTodo({ id, title })}
                onDelete={deleteTodo}
              />
            ))}
          </ul>

          {/* Todo Footer */}
          <div className="px-6 py-3 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-gray-700">
            <span className="mb-2 sm:mb-0">
              {activeTodosCount} {activeTodosCount === 1 ? 'item' : 'items'} left
            </span>
            
            <div className="flex space-x-2 mb-2 sm:mb-0">
              {(['all', 'active', 'completed'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-3 py-1 rounded ${filter === f 
                    ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300' 
                    : 'hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
            
            {hasCompletedTodos && (
              <button
                onClick={() => clearCompleted()}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                Clear completed
              </button>
            )}
          </div>
        </>
      ) : (
        <div className="p-8 text-center text-gray-500 dark:text-gray-400">
          <p>No todos yet. Add one above to get started!</p>
        </div>
      )}
    </div>
  );
}
