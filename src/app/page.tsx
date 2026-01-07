'use client';

import Timeline from '@/components/timeline';
import ComposeArea from '@/components/compose-area';
import { useAppStore } from '@/lib/store';
import { useEffect } from 'react';

import { ThemeToggle } from '@/components/theme-toggle';

export default function Home() {
  const { theme } = useAppStore();

  // Basic theme effect (in real app, use next-themes or similar in provider)
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  return (
    <main className="min-h-screen bg-background text-foreground relative flex flex-col font-sans">
      <header className="sticky top-0 z-10 w-full border-b border-border bg-background/80 backdrop-blur-md">
        <div className="container flex h-14 max-w-2xl mx-auto items-center justify-between px-4">
          <div className="font-semibold tracking-tight text-lg">Wallogs</div>
          <ThemeToggle />
        </div>
      </header>

      <div className="flex-1 w-full max-w-2xl mx-auto px-4 py-6">
        <Timeline />
      </div>

      <ComposeArea />
    </main>
  );
}
