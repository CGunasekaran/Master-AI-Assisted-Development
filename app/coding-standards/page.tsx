import { codingStandards } from '@/lib/data/codingStandards';
import { CodeBlock } from '@/components/CodeBlock';
import { CheckCircle, XCircle, Lightbulb } from 'lucide-react';

export default function CodingStandardsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-12">
        <h1 className="mb-4 text-4xl font-bold text-foreground">
          Coding Standards & AI Integration
        </h1>
        <p className="text-xl text-muted-foreground">
          Learn how to maintain coding standards while using AI assistants effectively. Configure AI
          tools to follow your project conventions.
        </p>
      </div>

      <section className="mb-12">
        <h2 className="mb-6 text-3xl font-bold text-foreground">
          Why Coding Standards Matter with AI
        </h2>
        <div className="bg-card text-card-foreground rounded-lg border border-border p-6 shadow-sm">
          <p className="mb-4 text-muted-foreground">
            AI tools are powerful, but they need guidance to follow your project&apos;s specific
            conventions. Without proper configuration, AI-generated code might use inconsistent
            patterns, outdated practices, or styles that don&apos;t match your codebase.
          </p>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <div className="border-l-4 border-blue-600 pl-4">
              <h3 className="mb-2 font-semibold text-foreground">Consistency</h3>
              <p className="text-sm text-muted-foreground">
                Ensure all code, whether human or AI-written, follows the same patterns
              </p>
            </div>
            <div className="border-l-4 border-green-600 pl-4">
              <h3 className="mb-2 font-semibold text-foreground">Maintainability</h3>
              <p className="text-sm text-muted-foreground">
                Make codebase easier to understand and modify over time
              </p>
            </div>
            <div className="border-l-4 border-purple-600 pl-4">
              <h3 className="mb-2 font-semibold text-foreground">Quality</h3>
              <p className="text-sm text-muted-foreground">
                Prevent bugs and security issues through standardized practices
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="mb-6 text-3xl font-bold text-foreground">Project Standards</h2>
        <div className="space-y-8">
          {codingStandards.map((standard) => (
            <div
              key={standard.id}
              className="bg-card text-card-foreground rounded-lg border border-border p-6 shadow-sm"
            >
              <h3 className="mb-2 text-2xl font-bold text-foreground">{standard.title}</h3>
              <p className="mb-4 text-muted-foreground">{standard.description}</p>

              <div className="mb-4 border-l-4 border-border bg-muted p-4">
                <p className="mb-1 font-semibold text-foreground">Rule:</p>
                <p className="text-muted-foreground">{standard.rule}</p>
              </div>

              <div className="mb-4 grid gap-4 md:grid-cols-2">
                <div>
                  <div className="mb-2 flex items-center space-x-2 text-green-600">
                    <CheckCircle className="h-5 w-5" />
                    <span className="font-semibold">Good Example</span>
                  </div>
                  <CodeBlock code={standard.goodExample} />
                </div>
                <div>
                  <div className="mb-2 flex items-center space-x-2 text-red-600">
                    <XCircle className="h-5 w-5" />
                    <span className="font-semibold">Bad Example</span>
                  </div>
                  <CodeBlock code={standard.badExample} />
                </div>
              </div>

              <div className="rounded-lg border border-primary/20 bg-primary/10 p-4">
                <div className="flex items-start space-x-2">
                  <Lightbulb className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                  <div>
                    <p className="mb-1 font-semibold text-foreground">AI Prompt Tip:</p>
                    <p className="text-sm text-muted-foreground">{standard.aiPromptTip}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="mb-6 text-3xl font-bold text-foreground">
          Configuring AI for Your Standards
        </h2>

        <div className="space-y-6">
          <div className="bg-card text-card-foreground rounded-lg border border-border p-6 shadow-sm">
            <h3 className="mb-4 text-xl font-semibold text-foreground">
              1. Create Project Instructions File
            </h3>
            <p className="mb-4 text-muted-foreground">
              Create a{' '}
              <code className="rounded border border-border bg-muted px-2 py-1 text-sm text-foreground">
                .github/copilot-instructions.md
              </code>{' '}
              file to guide Copilot&apos;s suggestions.
            </p>
            <CodeBlock
              language="markdown"
              title=".github/copilot-instructions.md"
              code={`# Coding Standards for AI Assistants

## Technology Stack
- Next.js 14 (App Router)
- TypeScript 5+ (strict mode enabled)
- Tailwind CSS for styling
- React Server Components by default

## Code Style
- Use functional components with TypeScript
- Prefer const over let, never use var
- Use arrow functions for component definitions
- Implement proper error handling with try-catch
- Add loading and error states for async operations

## Naming Conventions
- Components: PascalCase (e.g., UserProfile.tsx)
- Functions/Variables: camelCase (e.g., getUserData)
- Constants: UPPER_SNAKE_CASE (e.g., MAX_RETRIES)
- CSS Classes: Use Tailwind, custom classes in kebab-case
- Types/Interfaces: PascalCase with descriptive names

## File Organization
- One component per file
- Co-locate types with components
- Use index.ts for barrel exports
- Keep components in /components directory
- Keep utilities in /lib directory

## TypeScript Rules
- Always define explicit types for function parameters
- Use interfaces for object shapes
- Avoid 'any' type - use 'unknown' if type is truly unknown
- Enable strict mode in tsconfig.json
- Use type guards for runtime type checking

## React Best Practices
- Use React Server Components by default
- Add 'use client' directive only when necessary
- Implement proper error boundaries
- Use Suspense for async components
- Memoize expensive computations with useMemo
- Use useCallback for function props

## Accessibility
- Include ARIA labels for interactive elements
- Ensure keyboard navigation works
- Use semantic HTML elements
- Maintain proper heading hierarchy
- Test with screen readers

## Testing
- Write tests for all business logic
- Use Jest and React Testing Library
- Test user interactions, not implementation
- Mock external dependencies
- Aim for meaningful test coverage

## Security
- Validate all user inputs
- Sanitize data before rendering
- Use environment variables for secrets
- Implement proper authentication checks
- Follow OWASP security guidelines`}
            />
          </div>

          <div className="bg-card text-card-foreground rounded-lg border border-border p-6 shadow-sm">
            <h3 className="mb-4 text-xl font-semibold text-foreground">2. ESLint Configuration</h3>
            <p className="mb-4 text-muted-foreground">
              Configure ESLint to enforce standards automatically.
            </p>
            <CodeBlock
              language="json"
              title=".eslintrc.json"
              code={`{
  "extends": [
    "next/core-web-vitals",
    "plugin:@typescript-eslint/recommended"
  ],
  "rules": {
    "@typescript-eslint/no-explicit-any": "error",
    "@typescript-eslint/explicit-function-return-type": "warn",
    "react/jsx-pascal-case": "error",
    "no-console": "warn",
    "prefer-const": "error",
    "no-var": "error"
  }
}`}
            />
          </div>

          <div className="bg-card text-card-foreground rounded-lg border border-border p-6 shadow-sm">
            <h3 className="mb-4 text-xl font-semibold text-foreground">
              3. Prettier Configuration
            </h3>
            <p className="mb-4 text-muted-foreground">
              Use Prettier for consistent code formatting.
            </p>
            <CodeBlock
              language="json"
              title=".prettierrc"
              code={`{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": true,
  "printWidth": 100,
  "tabWidth": 2,
  "useTabs": false,
  "arrowParens": "always",
  "endOfLine": "lf"
}`}
            />
          </div>

          <div className="bg-card text-card-foreground rounded-lg border border-border p-6 shadow-sm">
            <h3 className="mb-4 text-xl font-semibold text-foreground">
              4. TypeScript Configuration
            </h3>
            <p className="mb-4 text-muted-foreground">
              Strict TypeScript settings ensure type safety.
            </p>
            <CodeBlock
              language="json"
              title="tsconfig.json"
              code={`{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": {
      "@/*": ["./*"]
    },
    "noUncheckedIndexedAccess": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}`}
            />
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="mb-6 text-3xl font-bold text-foreground">
          AI Prompt Templates for Standards
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="bg-card text-card-foreground rounded-lg border border-border p-6 shadow-sm">
            <h3 className="mb-3 text-lg font-semibold text-foreground">Component Creation</h3>
            <CodeBlock
              code={`Create a [ComponentName] component in Next.js 14 with:
- TypeScript with explicit prop types
- Tailwind CSS for styling
- Server Component (unless interactivity needed)
- Proper accessibility (ARIA labels)
- Error boundary handling
- Loading states for async data
- JSDoc comments

Follow our naming conventions and file structure.`}
            />
          </div>

          <div className="bg-card text-card-foreground rounded-lg border border-border p-6 shadow-sm">
            <h3 className="mb-3 text-lg font-semibold text-foreground">API Route Creation</h3>
            <CodeBlock
              code={`Create a Next.js API route for [endpoint] that:
- Uses TypeScript with proper types
- Implements input validation
- Has error handling with try-catch
- Returns proper HTTP status codes
- Includes request/response types
- Follows RESTful conventions
- Adds rate limiting if needed

Use our standard error response format.`}
            />
          </div>

          <div className="bg-card text-card-foreground rounded-lg border border-border p-6 shadow-sm">
            <h3 className="mb-3 text-lg font-semibold text-foreground">Utility Function</h3>
            <CodeBlock
              code={`Create a utility function [functionName] that:
- Uses TypeScript with explicit types
- Has comprehensive JSDoc documentation
- Includes input validation
- Handles edge cases
- Returns typed results
- Has unit tests (Jest)
- Follows pure function principles

Place in /lib/utils directory.`}
            />
          </div>

          <div className="bg-card text-card-foreground rounded-lg border border-border p-6 shadow-sm">
            <h3 className="mb-3 text-lg font-semibold text-foreground">Form Component</h3>
            <CodeBlock
              code={`Create a form component for [purpose] with:
- React Hook Form for state management
- Zod for validation schema
- TypeScript interfaces for form data
- Accessible form labels and errors
- Loading and disabled states
- Error message display
- Success feedback
- Tailwind CSS styling

Include form submission handler.`}
            />
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="mb-6 text-3xl font-bold text-foreground">Code Review Checklist with AI</h2>

        <div className="bg-card text-card-foreground rounded-lg border border-border p-6 shadow-sm">
          <p className="mb-4 text-muted-foreground">
            Use this checklist to review AI-generated code before committing:
          </p>

          <div className="space-y-3">
            <label className="flex cursor-pointer items-start space-x-3">
              <input type="checkbox" className="mt-1 h-4 w-4 rounded text-blue-600" />
              <span className="text-muted-foreground">
                Code follows TypeScript strict mode requirements
              </span>
            </label>

            <label className="flex cursor-pointer items-start space-x-3">
              <input type="checkbox" className="mt-1 h-4 w-4 rounded text-blue-600" />
              <span className="text-muted-foreground">
                Naming conventions are consistent with project standards
              </span>
            </label>

            <label className="flex cursor-pointer items-start space-x-3">
              <input type="checkbox" className="mt-1 h-4 w-4 rounded text-blue-600" />
              <span className="text-muted-foreground">Proper error handling is implemented</span>
            </label>

            <label className="flex cursor-pointer items-start space-x-3">
              <input type="checkbox" className="mt-1 h-4 w-4 rounded text-blue-600" />
              <span className="text-muted-foreground">
                Accessibility requirements are met (ARIA, semantic HTML)
              </span>
            </label>

            <label className="flex cursor-pointer items-start space-x-3">
              <input type="checkbox" className="mt-1 h-4 w-4 rounded text-blue-600" />
              <span className="text-muted-foreground">Security best practices are followed</span>
            </label>

            <label className="flex cursor-pointer items-start space-x-3">
              <input type="checkbox" className="mt-1 h-4 w-4 rounded text-blue-600" />
              <span className="text-muted-foreground">
                Code is properly documented with comments
              </span>
            </label>

            <label className="flex cursor-pointer items-start space-x-3">
              <input type="checkbox" className="mt-1 h-4 w-4 rounded text-blue-600" />
              <span className="text-muted-foreground">No hardcoded values or secrets in code</span>
            </label>

            <label className="flex cursor-pointer items-start space-x-3">
              <input type="checkbox" className="mt-1 h-4 w-4 rounded text-blue-600" />
              <span className="text-muted-foreground">Loading and error states are handled</span>
            </label>

            <label className="flex cursor-pointer items-start space-x-3">
              <input type="checkbox" className="mt-1 h-4 w-4 rounded text-blue-600" />
              <span className="text-muted-foreground">Tests are included and passing</span>
            </label>

            <label className="flex cursor-pointer items-start space-x-3">
              <input type="checkbox" className="mt-1 h-4 w-4 rounded text-blue-600" />
              <span className="text-muted-foreground">ESLint and Prettier checks pass</span>
            </label>
          </div>
        </div>
      </section>

      <section className="rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-white shadow-xl">
        <h2 className="mb-4 text-3xl font-bold">Standards Enforcement Strategy</h2>
        <div className="grid gap-6 md:grid-cols-3">
          <div>
            <h3 className="mb-2 text-xl font-semibold">Prevention</h3>
            <ul className="space-y-1 text-sm">
              <li>• Configure AI with project instructions</li>
              <li>• Use detailed, specific prompts</li>
              <li>• Keep standards documentation updated</li>
            </ul>
          </div>
          <div>
            <h3 className="mb-2 text-xl font-semibold">Detection</h3>
            <ul className="space-y-1 text-sm">
              <li>• Run ESLint on every save</li>
              <li>• Use pre-commit hooks</li>
              <li>• Automated CI/CD checks</li>
            </ul>
          </div>
          <div>
            <h3 className="mb-2 text-xl font-semibold">Correction</h3>
            <ul className="space-y-1 text-sm">
              <li>• Review all AI-generated code</li>
              <li>• Ask AI to fix standards violations</li>
              <li>• Continuous team training</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
