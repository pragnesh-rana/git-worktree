'use client';

import { TodoList } from '@/components/TodoList';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 font-sans">
      <main className="container mx-auto px-4 py-8">
        <TodoList />
      </main>
    </div>
  );
}
