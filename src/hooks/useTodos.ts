import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { todoService, type Todo } from '@/services/todoService';

export const TODO_QUERY_KEY = 'todos';

export function useTodos() {
  const queryClient = useQueryClient();

  // Query to fetch all todos
  const { data: todos = [], isLoading, error } = useQuery<Todo[]>({
    queryKey: [TODO_QUERY_KEY],
    queryFn: todoService.getTodos,
  });

  // Mutation to create a new todo
  const createMutation = useMutation({
    mutationFn: todoService.createTodo,
    onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: [TODO_QUERY_KEY] });
    },
  });

  // Mutation to toggle todo status
  const toggleMutation = useMutation({
    mutationFn: ({ id, completed }: { id: number; completed: boolean }) =>
      todoService.toggleTodo(id, !completed),
    onMutate: async ({ id, completed }) => {
      // Cancel any outgoing refetches
      await queryClient.cancelQueries({ queryKey: [TODO_QUERY_KEY] });

      // Snapshot the previous value
      const previousTodos = queryClient.getQueryData<Todo[]>([TODO_QUERY_KEY]);

      // Optimistically update to the new value
      if (previousTodos) {
        queryClient.setQueryData<Todo[]>([TODO_QUERY_KEY], (old = []) =>
          old.map(todo =>
            todo.id === id ? { ...todo, completed: !completed } : todo
          )
        );
      }

      return { previousTodos };
    },
    onError: (err, variables, context) => {
      // Rollback on error
      if (context?.previousTodos) {
        queryClient.setQueryData([TODO_QUERY_KEY], context.previousTodos);
      }
    },
    onSettled: () => {
      // Always refetch after error or success
      queryClient.invalidateQueries({ queryKey: [TODO_QUERY_KEY] });
    },
  });

  // Mutation to update todo title
  const updateMutation = useMutation({
    mutationFn: ({ id, title }: { id: number; title: string }) =>
      todoService.updateTodo(id, title),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [TODO_QUERY_KEY] });
    },
  });

  // Mutation to delete a todo
  const deleteMutation = useMutation({
    mutationFn: (id: number) => todoService.deleteTodo(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [TODO_QUERY_KEY] });
    },
  });

  // Mutation to clear completed todos
  const clearCompletedMutation = useMutation({
    mutationFn: todoService.clearCompleted,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [TODO_QUERY_KEY] });
    },
  });

  return {
    todos,
    isLoading,
    error,
    createTodo: createMutation.mutateAsync,
    toggleTodo: toggleMutation.mutate,
    updateTodo: updateMutation.mutateAsync,
    deleteTodo: deleteMutation.mutate,
    clearCompleted: clearCompletedMutation.mutate,
  };
}
