import Link from 'next/link';
import { ArrowRight, Code2, Lightbulb, Users, GitCompare } from 'lucide-react';

export default function Home() {
  const features = [
    {
      icon: Code2,
      title: 'Copilot Best Practices',
      description: 'Learn how to maximize GitHub Copilot efficiency with proven techniques',
      href: '/copilot-best-practices',
      color: 'text-purple-600 bg-purple-100',
    },
    {
      icon: Lightbulb,
      title: 'Prompt Engineering',
      description: 'Master the art of writing effective prompts for AI code assistants',
      href: '/prompt-engineering',
      color: 'text-blue-600 bg-blue-100',
    },
    {
      icon: Users,
      title: 'Agent Skills',
      description: 'Configure and use specialized AI agents for different development tasks',
      href: '/agent-skills',
      color: 'text-green-600 bg-green-100',
    },
    {
      icon: GitCompare,
      title: 'Tool Comparison',
      description: 'Compare capabilities of GPT-4+, Claude, and other AI development tools',
      href: '/multi-tool-comparison',
      color: 'text-orange-600 bg-orange-100',
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <div className="mb-16 text-center">
        <h1 className="mb-4 text-5xl font-bold text-foreground">Master AI-Assisted Development</h1>
        <p className="mx-auto max-w-3xl text-xl text-muted-foreground">
          A comprehensive guide to using GitHub Copilot, GPT-4+, Claude, and other AI tools to write
          better code faster while maintaining high standards.
        </p>
      </div>

      {/* Features Grid */}
      <div className="mb-16 grid gap-8 md:grid-cols-2">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <Link
              key={feature.title}
              href={feature.href}
              className="bg-card group rounded-lg border border-border p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex items-start space-x-4">
                <div className={`rounded-lg p-3 ${feature.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <h3 className="mb-2 text-xl font-bold text-foreground transition-colors group-hover:text-primary">
                    {feature.title}
                  </h3>
                  <p className="mb-3 text-muted-foreground">{feature.description}</p>
                  <span className="flex items-center font-medium text-primary transition-all group-hover:gap-2">
                    Learn more{' '}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Quick Start Section */}
      <div className="rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-white shadow-xl">
        <h2 className="mb-4 text-3xl font-bold">Quick Start Guide</h2>
        <div className="grid gap-6 md:grid-cols-3">
          <div>
            <div className="mb-2 text-4xl font-bold">1</div>
            <h3 className="mb-2 text-xl font-semibold">Learn the Basics</h3>
            <p className="text-blue-100">Start with prompt engineering fundamentals</p>
          </div>
          <div>
            <div className="mb-2 text-4xl font-bold">2</div>
            <h3 className="mb-2 text-xl font-semibold">Choose Your Tools</h3>
            <p className="text-blue-100">Compare and select the right AI assistants</p>
          </div>
          <div>
            <div className="mb-2 text-4xl font-bold">3</div>
            <h3 className="mb-2 text-xl font-semibold">Apply Best Practices</h3>
            <p className="text-blue-100">Integrate AI into your development workflow</p>
          </div>
        </div>
      </div>
    </div>
  );
}
