import { FC } from 'react';
import { Agent } from '@/types';
import { CodeBlock } from './CodeBlock';

interface AgentCardProps {
  agent: Agent;
}

export const AgentCard: FC<AgentCardProps> = ({ agent }) => {
  const toolColors = {
    copilot: 'bg-purple-100 text-purple-800 border-purple-200',
    gpt4: 'bg-green-100 text-green-800 border-green-200',
    claude: 'bg-orange-100 text-orange-800 border-orange-200',
    custom: 'bg-blue-100 text-blue-800 border-blue-200',
  };

  return (
    <div className="bg-card text-card-foreground space-y-4 rounded-lg border border-border p-6 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-2xl font-bold text-foreground">{agent.name}</h3>
          <p className="mt-1 text-muted-foreground">{agent.description}</p>
        </div>
        <span
          className={`rounded-full border px-3 py-1 text-sm font-medium ${toolColors[agent.toolType]}`}
        >
          {agent.toolType.toUpperCase()}
        </span>
      </div>

      <div className="border-t border-border pt-4">
        <h4 className="mb-2 font-semibold text-foreground">Use Cases:</h4>
        <p className="text-sm text-muted-foreground">{agent.useCase}</p>
      </div>

      <div>
        <h4 className="mb-2 font-semibold text-foreground">System Prompt:</h4>
        <CodeBlock code={agent.systemPrompt} title="Configuration" />
      </div>

      {agent.examples.length > 0 && (
        <div>
          <h4 className="mb-3 font-semibold text-foreground">Example Usage:</h4>
          <div className="space-y-3">
            {agent.examples.map((example) => (
              <div key={example.id} className="rounded-lg bg-muted p-4">
                <p className="mb-2 text-sm font-medium text-foreground">{example.title}</p>
                <div className="rounded border border-border bg-background p-3">
                  <p className="text-sm italic text-muted-foreground">
                    &quot;{example.goodPrompt}&quot;
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
