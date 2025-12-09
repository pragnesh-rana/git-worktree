import { useState, useRef, useEffect } from 'react';
import { Todo } from '@/services/todoService';

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: number, completed: boolean) => void;
  onUpdate: (id: number, title: string) => Promise<unknown>;
  onDelete: (id: number) => void;
};

export function TodoItem({ todo, onToggle, onUpdate, onDelete }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const editInputRef = useRef<HTMLInputElement>(null);

  // Handle edit submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editTitle.trim()) {
      await onUpdate(todo.id, editTitle.trim());
      setIsEditing(false);
    }
  };

  // Set up auto-focus when editing
  useEffect(() => {
    if (isEditing && editInputRef.current) {
      editInputRef.current.focus();
    }
  }, [isEditing]);

  // Handle escape key to cancel editing
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setEditTitle(todo.title);
      setIsEditing(false);
    }
  };

  return (
    <li 
      className="group flex items-center justify-between py-3 px-4 border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
      data-testid={`todo-item-${todo.id}`}
    >
      <div className="flex items-center flex-1">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id, todo.completed)}
          className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 mr-3"
          data-testid={`todo-checkbox-${todo.id}`}
        />
        
        {isEditing ? (
          <form onSubmit={handleSubmit} className="flex-1">
            <input
              ref={editInputRef}
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              onBlur={handleSubmit}
              onKeyDown={handleKeyDown}
              className="w-full px-2 py-1 border rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              data-testid="edit-todo-input"
            />
          </form>
        ) : (
          <span 
            className={`flex-1 cursor-text ${todo.completed ? 'line-through text-gray-400 dark:text-gray-500' : 'text-gray-900 dark:text-gray-100'}`}
            onDoubleClick={() => setIsEditing(true)}
            data-testid="todo-title"
          >
            {todo.title}
          </span>
        )}
      </div>
      
      <button
        onClick={() => onDelete(todo.id)}
        className="ml-2 text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 opacity-0 group-hover:opacity-100 transition-opacity"
        aria-label="Delete todo"
        data-testid="delete-todo"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </li>
  );
}
