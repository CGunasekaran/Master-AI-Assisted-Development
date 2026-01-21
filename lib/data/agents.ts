import { Agent } from '@/types';

export const agents: Agent[] = [
  {
    id: 'code-reviewer',
    name: 'Code Review Agent',
    description: 'Specialized in reviewing code for best practices, security issues, and performance optimizations',
    toolType: 'gpt4',
    useCase: 'Pull Request Reviews, Code Quality Checks',
    systemPrompt: `You are an expert code reviewer. Analyze code for:
- Code quality and readability
- Security vulnerabilities
- Performance issues
- Best practices adherence
- Potential bugs

Provide specific, actionable feedback with code examples.`,
    examples: [
      {
        id: 'cr-1',
        title: 'React Component Review',
        badPrompt: 'Review this code',
        goodPrompt: 'Review this React component for performance issues, accessibility, and TypeScript best practices. Focus on hooks usage and re-render optimization.',
        explanation: 'Specific instructions help the AI focus on relevant aspects',
        category: 'code-generation'
      }
    ]
  },
  {
    id: 'documentation-writer',
    name: 'Documentation Agent',
    description: 'Creates comprehensive documentation, comments, and README files',
    toolType: 'claude',
    useCase: 'API Documentation, Code Comments, Technical Writing',
    systemPrompt: `You are a technical documentation specialist. Create clear, comprehensive documentation that includes:
- Clear explanations of functionality
- Usage examples
- Parameter descriptions
- Return value documentation
- Edge cases and limitations

Use markdown formatting and maintain consistency.`,
    examples: [
      {
        id: 'doc-1',
        title: 'Function Documentation',
        badPrompt: 'Document this function',
        goodPrompt: 'Create JSDoc comments for this TypeScript function including parameter types, return type, usage examples, and any potential errors it might throw.',
        explanation: 'Specifies the documentation format and required sections',
        category: 'documentation'
      }
    ]
  },
  {
    id: 'refactoring-assistant',
    name: 'Refactoring Agent',
    description: 'Helps refactor legacy code to modern patterns and standards',
    toolType: 'copilot',
    useCase: 'Code Modernization, Pattern Implementation',
    systemPrompt: `You are a refactoring specialist. When refactoring code:
- Maintain existing functionality
- Improve code readability
- Apply modern patterns and best practices
- Add type safety where missing
- Explain changes made

Provide before/after comparisons.`,
    examples: [
      {
        id: 'ref-1',
        title: 'Class to Functional Component',
        badPrompt: 'Make this better',
        goodPrompt: 'Refactor this React class component to a functional component using hooks. Maintain all existing functionality and add TypeScript types.',
        explanation: 'Clear transformation goal with specific requirements',
        category: 'refactoring'
      }
    ]
  },
  {
    id: 'test-generator',
    name: 'Test Generation Agent',
    description: 'Generates comprehensive unit and integration tests',
    toolType: 'gpt4',
    useCase: 'Test Writing, Test Coverage Improvement',
    systemPrompt: `You are a testing expert. Generate tests that:
- Cover happy paths and edge cases
- Include proper setup and teardown
- Use appropriate assertions
- Follow testing best practices
- Include descriptive test names

Focus on maintainable, readable tests.`,
    examples: [
      {
        id: 'test-1',
        title: 'Component Testing',
        badPrompt: 'Write tests',
        goodPrompt: 'Generate Jest tests for this React component. Include tests for: user interactions, conditional rendering, prop variations, and error states. Use React Testing Library.',
        explanation: 'Specifies testing library and coverage areas',
        category: 'code-generation'
      }
    ]
  }
];
