import { NextResponse } from 'next/server';

// Mock data
const posts = [
  { id: 1, title: 'Introduction to Next.js', body: 'Learn the basics of Next.js' },
  { id: 2, title: 'Mastering TanStack Query', body: 'Advanced data fetching with React Query' },
  { id: 3, title: 'TypeScript for React', body: 'Type-safe React development' },
];

export async function GET() {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  return NextResponse.json(posts);
}
