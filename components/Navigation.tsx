'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Code2, BookOpen, Bot, GitCompare, Settings, Users, Library } from 'lucide-react';

const navigation = [
  { name: 'Home', href: '/', icon: Code2 },
  { name: 'Copilot Best Practices', href: '/copilot-best-practices', icon: BookOpen },
  { name: 'Prompt Engineering', href: '/prompt-engineering', icon: Bot },
  { name: 'Agent Skills', href: '/agent-skills', icon: Users },
  { name: 'Tool Comparison', href: '/multi-tool-comparison', icon: GitCompare },
  { name: 'Coding Standards', href: '/coding-standards', icon: Settings },
  { name: 'Agents Gallery', href: '/agents', icon: Bot },
  { name: 'Resources', href: '/resources', icon: Library },
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/80 text-foreground backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <Link
              href="/"
              aria-label="AI Dev Guide"
              className="flex items-center transition-opacity hover:opacity-80"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-primary/20 bg-primary/10">
                <Code2 className="h-5 w-5 text-primary" />
              </span>
              <span className="sr-only">AI Dev Guide</span>
            </Link>
          </div>
          <div className="hidden lg:block">
            <div className="ml-10 flex items-center gap-6">
              {navigation.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(
                      'group relative inline-flex items-center gap-2 py-2 text-sm font-medium transition-colors',
                      isActive ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                    )}
                  >
                    <Icon
                      className={cn(
                        'h-4 w-4 transition-colors',
                        isActive
                          ? 'text-primary'
                          : 'text-muted-foreground group-hover:text-foreground'
                      )}
                    />
                    <span className="whitespace-nowrap">{item.name}</span>
                    <span
                      className={cn(
                        'pointer-events-none absolute -bottom-[1px] left-0 h-[2px] w-full rounded-full transition-opacity',
                        isActive
                          ? 'bg-primary opacity-100'
                          : 'bg-primary opacity-0 group-hover:opacity-60'
                      )}
                    />
                  </Link>
                );
              })}
            </div>
          </div>
          <div className="lg:hidden">
            <button className="p-2 text-muted-foreground hover:text-foreground">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
