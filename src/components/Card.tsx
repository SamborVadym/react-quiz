import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
}

export const Card = ({ children }: CardProps) => (
  <main className="flex min-h-screen items-center justify-center p-4">
    <div className="flex w-full max-w-2xl flex-col gap-6 rounded-lg bg-white p-6 shadow-xl">{children}</div>
  </main>
);
