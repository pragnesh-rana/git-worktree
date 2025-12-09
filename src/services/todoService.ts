import axios from 'axios';

const API_URL = 'http://localhost:3001';

export interface Todo {
  id: number;
  title: string;
  completed: boolean;
  createdAt: string;
}

export const todoService = {
  // Get all todos
  getTodos: async (): Promise<Todo[]> => {
    const { data } = await axios.get(`${API_URL}/todos`);
    return data;
  },

  // Create a new todo
  createTodo: async (title: string): Promise<Todo> => {
    const { data } = await axios.post(`${API_URL}/todos`, {
      title,
      completed: false,
      createdAt: new Date().toISOString(),
    });
    return data;
  },

  // Toggle todo completion status
  toggleTodo: async (id: number, completed: boolean): Promise<Todo> => {
    const { data } = await axios.patch(`${API_URL}/todos/${id}`, {
      completed,
    });
    return data;
  },

  // Update todo title
  updateTodo: async (id: number, title: string): Promise<Todo> => {
    const { data } = await axios.patch(`${API_URL}/todos/${id}`, {
      title,
    });
    return data;
  },

  // Delete a todo
  deleteTodo: async (id: number): Promise<void> => {
    await axios.delete(`${API_URL}/todos/${id}`);
  },

  // Clear completed todos
  clearCompleted: async (): Promise<void> => {
    const { data: todos } = await axios.get<Todo[]>(`${API_URL}/todos`);
    const completedIds = todos.filter(todo => todo.completed).map(todo => todo.id);
    await Promise.all(completedIds.map(id => axios.delete(`${API_URL}/todos/${id}`)));
  },
};
