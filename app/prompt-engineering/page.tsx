import { promptExamples } from '@/lib/data/prompts';
import { PromptExample } from '@/components/PromptExample';

export default function PromptEngineeringPage() {
  const categories = Array.from(new Set(promptExamples.map((p) => p.category)));

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-12">
        <h1 className="mb-4 text-4xl font-bold text-foreground">Prompt Engineering Guide</h1>
        <p className="mb-6 text-xl text-muted-foreground">
          Learn how to write effective prompts that get better results from AI coding assistants.
        </p>

        {/* Key Principles */}
        <div className="bg-card mb-8 rounded-lg border border-border p-6 shadow-sm">
          <h2 className="mb-4 text-2xl font-bold text-foreground">Key Principles</h2>
          <ul className="space-y-3">
            <li className="flex items-start">
              <span className="mr-2 font-bold text-primary">1.</span>
              <span className="text-foreground">
                <strong>Be Specific:</strong> Include exact technologies, frameworks, and
                requirements
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-2 font-bold text-primary">2.</span>
              <span className="text-foreground">
                <strong>Provide Context:</strong> Explain what the code needs to do and why
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-2 font-bold text-primary">3.</span>
              <span className="text-foreground">
                <strong>Define Constraints:</strong> Mention limitations, dependencies, and
                requirements
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-2 font-bold text-primary">4.</span>
              <span className="text-foreground">
                <strong>Specify Format:</strong> Request specific code style, documentation format,
                or patterns
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-2 font-bold text-primary">5.</span>
              <span className="text-foreground">
                <strong>Include Examples:</strong> Show what you want when possible
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Categorized Examples */}
      {categories.map((category) => {
        const categoryExamples = promptExamples.filter((p) => p.category === category);
        return (
          <div key={category} className="mb-12">
            <h2 className="mb-6 text-2xl font-bold capitalize text-foreground">
              {category.replace('-', ' ')}
            </h2>
            <div className="space-y-6">
              {categoryExamples.map((example) => (
                <PromptExample key={example.id} example={example} />
              ))}
            </div>
          </div>
        );
      })}

      {/* Template Section */}
      <div className="mt-12 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 p-8 text-white shadow-xl">
        <h2 className="mb-4 text-3xl font-bold">Prompt Template</h2>
        <div className="rounded-lg bg-white/10 p-6 font-mono text-sm">
          <p className="mb-2">[ACTION] + [SPECIFIC TASK]</p>
          <p className="mb-2">Technology Stack: [LIST TECHNOLOGIES]</p>
          <p className="mb-2">Requirements:</p>
          <p className="mb-2 ml-4">- [REQUIREMENT 1]</p>
          <p className="mb-2 ml-4">- [REQUIREMENT 2]</p>
          <p className="mb-2">Constraints: [LIST CONSTRAINTS]</p>
          <p>Additional Context: [BACKGROUND INFORMATION]</p>
        </div>
      </div>
    </div>
  );
}
