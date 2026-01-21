import { CheckCircle, XCircle } from 'lucide-react';

export default function MultiToolComparisonPage() {
  const comparisons = [
    {
      feature: 'Code Completion',
      copilot: 'Excellent - Context-aware, real-time',
      gpt4: 'Good - Requires explicit prompts',
      claude: 'Good - Requires explicit prompts',
      recommendation: 'Use Copilot for inline suggestions',
    },
    {
      feature: 'Code Explanation',
      copilot: 'Good - Limited to small snippets',
      gpt4: 'Excellent - Detailed explanations',
      claude: 'Excellent - Very thorough explanations',
      recommendation: 'Use Claude or GPT-4 for complex code',
    },
    {
      feature: 'Refactoring Suggestions',
      copilot: 'Good - Basic refactoring',
      gpt4: 'Excellent - Advanced patterns',
      claude: 'Excellent - Detailed reasoning',
      recommendation: 'Use GPT-4 or Claude for major refactoring',
    },
    {
      feature: 'Test Generation',
      copilot: 'Excellent - Fast, context-aware',
      gpt4: 'Good - Comprehensive but slower',
      claude: 'Good - Comprehensive but slower',
      recommendation: 'Use Copilot for quick tests',
    },
    {
      feature: 'Documentation Writing',
      copilot: 'Good - Basic JSDoc comments',
      gpt4: 'Excellent - Detailed documentation',
      claude: 'Excellent - Well-structured docs',
      recommendation: 'Use Claude for comprehensive docs',
    },
    {
      feature: 'Debugging Assistance',
      copilot: 'Limited - Basic suggestions',
      gpt4: 'Excellent - Step-by-step debugging',
      claude: 'Excellent - Detailed error analysis',
      recommendation: 'Use GPT-4 or Claude for complex bugs',
    },
    {
      feature: 'Architecture Advice',
      copilot: 'Limited - Not designed for this',
      gpt4: 'Excellent - System design expertise',
      claude: 'Excellent - Thoughtful analysis',
      recommendation: 'Use GPT-4 or Claude for architecture',
    },
    {
      feature: 'VS Code Integration',
      copilot: 'Native - Seamless integration',
      gpt4: 'Extension - Via third-party tools',
      claude: 'Extension - Via third-party tools',
      recommendation: 'Copilot for IDE integration',
    },
    {
      feature: 'Context Window',
      copilot: 'Small - Current file + open files',
      gpt4: 'Large - 128k tokens',
      claude: 'Very Large - 200k tokens',
      recommendation: 'Claude for large codebases',
    },
    {
      feature: 'Cost',
      copilot: '$10-19/month',
      gpt4: '$20/month (ChatGPT Plus)',
      claude: '$20/month (Claude Pro)',
      recommendation: 'Depends on usage patterns',
    },
  ];

  const useCases = [
    {
      scenario: 'Daily Coding Tasks',
      tools: ['GitHub Copilot'],
      reason: 'Real-time suggestions, seamless workflow',
    },
    {
      scenario: 'Complex Refactoring',
      tools: ['GPT-4', 'Claude'],
      reason: 'Better understanding of code patterns and architecture',
    },
    {
      scenario: 'Learning New Technology',
      tools: ['Claude', 'GPT-4'],
      reason: 'Detailed explanations and examples',
    },
    {
      scenario: 'Code Review',
      tools: ['GPT-4', 'Claude'],
      reason: 'Comprehensive analysis and suggestions',
    },
    {
      scenario: 'Writing Documentation',
      tools: ['Claude'],
      reason: 'Excellent at structured, detailed documentation',
    },
    {
      scenario: 'Quick Bug Fixes',
      tools: ['GitHub Copilot'],
      reason: 'Fast, context-aware suggestions',
    },
    {
      scenario: 'System Design',
      tools: ['GPT-4', 'Claude'],
      reason: 'Better at high-level architecture discussions',
    },
    {
      scenario: 'Test Generation',
      tools: ['GitHub Copilot'],
      reason: 'Fast, integrated into workflow',
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-12">
        <h1 className="mb-4 text-4xl font-bold text-foreground">AI Tools Comparison</h1>
        <p className="text-xl text-muted-foreground">
          Compare GitHub Copilot, GPT-4, and Claude to choose the right tool for each task.
        </p>
      </div>

      <section className="mb-12">
        <h2 className="mb-6 text-3xl font-bold text-foreground">Feature Comparison</h2>
        <div className="bg-card text-card-foreground overflow-hidden rounded-lg border border-border shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted/50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Feature
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    GitHub Copilot
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    GPT-4+
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Claude
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Recommendation
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {comparisons.map((item, index) => (
                  <tr key={index} className="hover:bg-muted/50">
                    <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-foreground">
                      {item.feature}
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{item.copilot}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{item.gpt4}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{item.claude}</td>
                    <td className="px-6 py-4 text-sm font-medium text-primary">
                      {item.recommendation}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="mb-6 text-3xl font-bold text-foreground">Best Tool for Each Use Case</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {useCases.map((useCase, index) => (
            <div
              key={index}
              className="bg-card text-card-foreground rounded-lg border border-border p-6 shadow-sm"
            >
              <h3 className="mb-3 text-xl font-semibold text-foreground">{useCase.scenario}</h3>
              <div className="mb-3">
                <span className="text-sm text-muted-foreground">Recommended Tools:</span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {useCase.tools.map((tool, toolIndex) => (
                    <span
                      key={toolIndex}
                      className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold">Why:</span> {useCase.reason}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="mb-6 text-3xl font-bold text-foreground">Strengths & Weaknesses</h2>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="bg-card text-card-foreground rounded-lg border border-border p-6 shadow-sm">
            <h3 className="mb-4 text-xl font-bold text-purple-600">GitHub Copilot</h3>
            <div className="mb-4">
              <h4 className="mb-2 flex items-center font-semibold text-foreground">
                <CheckCircle className="mr-2 h-5 w-5 text-green-600" />
                Strengths
              </h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Real-time inline suggestions</li>
                <li>• Seamless IDE integration</li>
                <li>• Fast and responsive</li>
                <li>• Great for repetitive code</li>
                <li>• Context from open files</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-2 flex items-center font-semibold text-foreground">
                <XCircle className="mr-2 h-5 w-5 text-red-600" />
                Weaknesses
              </h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Limited context window</li>
                <li>• Not great for architecture</li>
                <li>• Less detailed explanations</li>
                <li>• Can suggest outdated patterns</li>
              </ul>
            </div>
          </div>

          <div className="bg-card text-card-foreground rounded-lg border border-border p-6 shadow-sm">
            <h3 className="mb-4 text-xl font-bold text-green-600">GPT-4+</h3>
            <div className="mb-4">
              <h4 className="mb-2 flex items-center font-semibold text-foreground">
                <CheckCircle className="mr-2 h-5 w-5 text-green-600" />
                Strengths
              </h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Excellent explanations</li>
                <li>• Good at complex problems</li>
                <li>• Strong reasoning abilities</li>
                <li>• Large context window</li>
                <li>• Versatile use cases</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-2 flex items-center font-semibold text-foreground">
                <XCircle className="mr-2 h-5 w-5 text-red-600" />
                Weaknesses
              </h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• No native IDE integration</li>
                <li>• Slower than Copilot</li>
                <li>• Manual copy-paste workflow</li>
                <li>• Can be verbose</li>
              </ul>
            </div>
          </div>

          <div className="bg-card text-card-foreground rounded-lg border border-border p-6 shadow-sm">
            <h3 className="mb-4 text-xl font-bold text-orange-600">Claude</h3>
            <div className="mb-4">
              <h4 className="mb-2 flex items-center font-semibold text-foreground">
                <CheckCircle className="mr-2 h-5 w-5 text-green-600" />
                Strengths
              </h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Largest context window</li>
                <li>• Excellent documentation</li>
                <li>• Very thorough explanations</li>
                <li>• Great code analysis</li>
                <li>• Thoughtful responses</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-2 flex items-center font-semibold text-foreground">
                <XCircle className="mr-2 h-5 w-5 text-red-600" />
                Weaknesses
              </h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• No native IDE integration</li>
                <li>• Can be very verbose</li>
                <li>• Manual workflow required</li>
                <li>• Sometimes overly cautious</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-white shadow-xl">
        <h2 className="mb-4 text-3xl font-bold">Recommended Multi-Tool Setup</h2>
        <div className="space-y-4">
          <div className="rounded-lg bg-white/10 p-4">
            <h3 className="mb-2 text-xl font-semibold">Primary Development</h3>
            <p className="text-blue-100">
              Use <strong>GitHub Copilot</strong> for day-to-day coding, autocomplete, and quick
              suggestions
            </p>
          </div>
          <div className="rounded-lg bg-white/10 p-4">
            <h3 className="mb-2 text-xl font-semibold">Complex Problems</h3>
            <p className="text-blue-100">
              Use <strong>GPT-4</strong> for debugging, architecture decisions, and learning new
              concepts
            </p>
          </div>
          <div className="rounded-lg bg-white/10 p-4">
            <h3 className="mb-2 text-xl font-semibold">Documentation & Analysis</h3>
            <p className="text-blue-100">
              Use <strong>Claude</strong> for comprehensive documentation, code reviews, and large
              codebase analysis
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
