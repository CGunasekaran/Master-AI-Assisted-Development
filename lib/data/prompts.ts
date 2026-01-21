import { PromptExample } from '@/types';

export const promptExamples: PromptExample[] = [
  {
    id: 'pe-1',
    title: 'Code Generation with Context',
    badPrompt: 'Create a login form',
    goodPrompt: 'Create a Next.js login form component using TypeScript and Tailwind CSS. Include email and password fields with validation, loading states, error handling, and accessibility features (ARIA labels). Use React Hook Form for form management and Zod for validation.',
    explanation: 'Provides specific tech stack, requirements, and implementation details. Mentions validation library and accessibility needs.',
    category: 'code-generation'
  },
  {
    id: 'pe-2',
    title: 'Debugging with Error Context',
    badPrompt: 'Fix this bug',
    goodPrompt: 'I\'m getting "Cannot read property \'map\' of undefined" in this React component when rendering a list. The data comes from an async API call using fetch. Help me add proper loading states, null checks, and error handling. Here\'s the component code.',
    explanation: 'Includes specific error message, context about data source, current implementation approach, and desired solution.',
    category: 'debugging'
  },
  {
    id: 'pe-3',
    title: 'Refactoring with Constraints',
    badPrompt: 'Improve this code',
    goodPrompt: 'Refactor this JavaScript function to TypeScript. Add proper type definitions, split it into smaller functions following Single Responsibility Principle, add JSDoc comments, and implement error handling. Keep the existing functionality unchanged - this is used in production.',
    explanation: 'Specifies target language, design principles to follow, documentation requirements, and critical constraints.',
    category: 'refactoring'
  },
  {
    id: 'pe-4',
    title: 'Documentation with Audience',
    badPrompt: 'Add comments',
    goodPrompt: 'Add comprehensive JSDoc documentation to this API utility function. Target audience is junior developers who are new to the codebase. Include parameter descriptions with types, return value documentation, usage examples, error cases, and common pitfalls to avoid.',
    explanation: 'Defines documentation format (JSDoc), target audience, and all required sections for comprehensive docs.',
    category: 'documentation'
  },
  {
    id: 'pe-5',
    title: 'Component Creation with State Management',
    badPrompt: 'Create a todo list',
    goodPrompt: 'Create a TodoList component in Next.js 14 using TypeScript and Tailwind CSS. Use React hooks for state management (useState for todos, useEffect for localStorage persistence). Include add, delete, and toggle complete functionality. Add filtering (all/active/completed). Make it fully accessible with keyboard navigation and screen reader support.',
    explanation: 'Specifies framework version, styling approach, state management strategy, all required features, and accessibility requirements.',
    category: 'code-generation'
  },
  {
    id: 'pe-6',
    title: 'API Integration with Error Handling',
    badPrompt: 'Fetch user data',
    goodPrompt: 'Create a custom React hook "useUserData" that fetches user data from /api/users/:id endpoint. Include loading state, error state, success state, retry logic (max 3 attempts), automatic refetch on window focus, and TypeScript types for the response. Handle network errors, 404s, and 500s differently.',
    explanation: 'Specifies hook name, endpoint, all required states, retry logic, edge cases, and type safety requirements.',
    category: 'code-generation'
  },
  {
    id: 'pe-7',
    title: 'Performance Optimization',
    badPrompt: 'Make it faster',
    goodPrompt: 'Optimize this React component that renders a list of 1000 items. Currently re-rendering on every state change. Implement virtualization using react-window, memoize the list items with React.memo, use useCallback for event handlers, and add useMemo for expensive calculations. Maintain existing functionality.',
    explanation: 'Describes the performance issue, specifies optimization techniques to use, mentions scale (1000 items), and sets constraint to maintain functionality.',
    category: 'refactoring'
  },
  {
    id: 'pe-8',
    title: 'Test Generation with Coverage',
    badPrompt: 'Write tests',
    goodPrompt: 'Generate Jest unit tests for this authentication utility function. Use React Testing Library for any React components. Cover: successful login, failed login (wrong password), network errors, empty inputs, SQL injection attempts, and session token generation. Mock the database calls and API requests. Aim for 100% code coverage.',
    explanation: 'Specifies testing framework, what to test (including security), what to mock, and coverage goal.',
    category: 'code-generation'
  },
  {
    id: 'pe-9',
    title: 'Security Review Request',
    badPrompt: 'Check for security issues',
    goodPrompt: 'Review this user authentication endpoint for security vulnerabilities. Check for: SQL injection, XSS, CSRF, authentication bypass, session fixation, timing attacks, and data exposure. This handles sensitive user data including passwords and payment info. Suggest fixes following OWASP guidelines.',
    explanation: 'Lists specific security concerns, provides context about data sensitivity, and requests industry-standard solutions.',
    category: 'debugging'
  },
  {
    id: 'pe-10',
    title: 'Accessibility Audit',
    badPrompt: 'Make it accessible',
    goodPrompt: 'Audit this form component for WCAG 2.1 Level AA compliance. Check: keyboard navigation, screen reader compatibility, color contrast ratios, focus indicators, error message announcements, and form label associations. Provide specific fixes with code examples. This will be used in a government application.',
    explanation: 'Specifies accessibility standard, lists all areas to check, requests code examples, and provides important context about usage.',
    category: 'refactoring'
  },
  {
    id: 'pe-11',
    title: 'Database Query Optimization',
    badPrompt: 'Optimize this query',
    goodPrompt: 'Optimize this Prisma query that fetches users with their posts and comments. Currently takes 5+ seconds with 10,000 users. Add proper indexes, implement pagination (20 items per page), use select to limit fields, add WHERE clause filtering, and implement cursor-based pagination for better performance. Return TypeScript types for the result.',
    explanation: 'Describes current performance issue, specifies ORM (Prisma), lists optimization techniques, mentions scale, and requests type safety.',
    category: 'refactoring'
  },
  {
    id: 'pe-12',
    title: 'Migration Script Creation',
    badPrompt: 'Create a migration',
    goodPrompt: 'Create a database migration script to add a "subscription" table with fields: id (UUID), userId (foreign key), plan (enum: free/pro/enterprise), status (enum: active/cancelled/expired), startDate, endDate, and createdAt. Include indexes on userId and status. Add a transaction to migrate existing users to "free" plan. Use Prisma schema format.',
    explanation: 'Specifies all table fields with types, relationships, indexes, data migration requirements, and schema format.',
    category: 'code-generation'
  }
];
