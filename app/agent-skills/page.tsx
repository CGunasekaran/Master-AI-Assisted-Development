import { CodeBlock } from '@/components/CodeBlock';
import { Bot, MessageSquare, Sparkles, Terminal } from 'lucide-react';

export default function AgentSkillsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-12">
        <h1 className="mb-4 text-4xl font-bold text-foreground">Agent Skills in VS Code</h1>
        <p className="text-xl text-muted-foreground">
          Learn how to leverage specialized AI agents and their skills within Visual Studio Code for
          enhanced development productivity.
        </p>
      </div>

      <section className="mb-12">
        <h2 className="mb-6 text-3xl font-bold text-foreground">What are Agent Skills?</h2>
        <div className="bg-card rounded-lg border border-border p-6 shadow-sm">
          <p className="mb-4 text-muted-foreground">
            Agent skills are specialized capabilities that AI assistants can perform in your
            development environment. They go beyond simple code completion to provide context-aware
            assistance for specific tasks.
          </p>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="rounded-lg border border-border p-4">
              <div className="mb-3 flex items-center space-x-2">
                <Bot className="h-6 w-6 text-blue-600" />
                <h3 className="font-semibold text-foreground">Code Analysis</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Analyze code for bugs, performance issues, and improvements
              </p>
            </div>

            <div className="rounded-lg border border-border p-4">
              <div className="mb-3 flex items-center space-x-2">
                <MessageSquare className="h-6 w-6 text-green-600" />
                <h3 className="font-semibold text-foreground">Documentation</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Generate comprehensive documentation and comments
              </p>
            </div>

            <div className="rounded-lg border border-border p-4">
              <div className="mb-3 flex items-center space-x-2">
                <Sparkles className="h-6 w-6 text-purple-600" />
                <h3 className="font-semibold text-foreground">Refactoring</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Suggest and implement code refactoring improvements
              </p>
            </div>

            <div className="rounded-lg border border-border p-4">
              <div className="mb-3 flex items-center space-x-2">
                <Terminal className="h-6 w-6 text-orange-600" />
                <h3 className="font-semibold text-foreground">Test Generation</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Create unit tests and test cases automatically
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="mb-6 text-3xl font-bold text-foreground">Setting Up AI Agents in VS Code</h2>

        <div className="space-y-6">
          <div className="bg-card rounded-lg border border-border p-6 shadow-sm">
            <h3 className="mb-4 text-xl font-semibold text-foreground">1. GitHub Copilot Chat</h3>
            <p className="mb-4 text-muted-foreground">
              GitHub Copilot Chat provides conversational AI directly in VS Code with slash commands
              for specific tasks.
            </p>

            <CodeBlock
              title="Common Copilot Chat Commands"
              code={`// In Copilot Chat (Ctrl/Cmd + I):

/explain - Explain selected code
/fix - Suggest fixes for problems in selected code
/tests - Generate unit tests for selected code
/doc - Add documentation comments
/refactor - Suggest refactoring improvements

// Example usage:
// Select a function, then type: /tests
// Copilot will generate comprehensive tests`}
            />
          </div>

          <div className="bg-card rounded-lg border border-border p-6 shadow-sm">
            <h3 className="mb-4 text-xl font-semibold text-foreground">
              2. Custom Agent Configuration
            </h3>
            <p className="mb-4 text-muted-foreground">
              Create custom agents with specific instructions for your project needs.
            </p>

            <CodeBlock
              title=".vscode/copilot-instructions.md"
              language="markdown"
              code={`# Project-Specific Instructions for Copilot

## Tech Stack
- Next.js 14 with App Router
- TypeScript (strict mode)
- Tailwind CSS
- React Server Components

## Coding Standards
- Use functional components with TypeScript
- Implement proper error boundaries
- Add loading states for async operations
- Follow accessibility best practices (ARIA labels)
- Use server components by default, client components when needed

## Naming Conventions
- Components: PascalCase
- Functions: camelCase
- Constants: UPPER_SNAKE_CASE
- Files: kebab-case.tsx`}
            />
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="mb-6 text-3xl font-bold text-foreground">Practical Agent Workflows</h2>

        <div className="space-y-6">
          <div className="bg-card rounded-lg border border-border p-6 shadow-sm">
            <h3 className="mb-4 text-xl font-semibold text-foreground">
              Workflow: Feature Development with Agents
            </h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3 border-b border-border pb-4">
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 font-bold text-primary">
                  1
                </span>
                <div className="flex-1">
                  <h4 className="font-semibold text-foreground">Write Specification</h4>
                  <p className="mb-2 text-sm text-muted-foreground">
                    Create detailed requirements as comments
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3 border-b border-border pb-4">
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 font-bold text-primary">
                  2
                </span>
                <div className="flex-1">
                  <h4 className="font-semibold text-foreground">Generate Code</h4>
                  <p className="mb-2 text-sm text-muted-foreground">
                    Use Copilot to generate implementation
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3 border-b border-border pb-4">
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 font-bold text-primary">
                  3
                </span>
                <div className="flex-1">
                  <h4 className="font-semibold text-foreground">Review with Agent</h4>
                  <p className="mb-2 text-sm text-muted-foreground">
                    Use /explain to understand generated code
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 font-bold text-primary">
                  4
                </span>
                <div className="flex-1">
                  <h4 className="font-semibold text-foreground">Generate Tests</h4>
                  <p className="mb-2 text-sm text-muted-foreground">
                    Use /tests command to create unit tests
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 p-8 text-white shadow-xl">
        <h2 className="mb-4 text-3xl font-bold">Agent Skills Quick Reference</h2>
        <div className="grid gap-6 md:grid-cols-3">
          <div>
            <h3 className="mb-2 text-xl font-semibold">Code Generation</h3>
            <ul className="space-y-1 text-sm">
              <li>• Write detailed comments</li>
              <li>• Define types first</li>
              <li>• Provide examples</li>
            </ul>
          </div>
          <div>
            <h3 className="mb-2 text-xl font-semibold">Code Review</h3>
            <ul className="space-y-1 text-sm">
              <li>• Use /explain command</li>
              <li>• Ask for improvements</li>
              <li>• Check for best practices</li>
            </ul>
          </div>
          <div>
            <h3 className="mb-2 text-xl font-semibold">Testing</h3>
            <ul className="space-y-1 text-sm">
              <li>• Use /tests command</li>
              <li>• Specify test framework</li>
              <li>• Include edge cases</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
