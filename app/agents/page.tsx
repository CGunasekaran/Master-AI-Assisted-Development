import { agents } from '@/lib/data/agents';
import { AgentCard } from '@/components/AgentCard';

export default function AgentsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-12">
        <h1 className="mb-4 text-4xl font-bold text-foreground">AI Agents Gallery</h1>
        <p className="text-xl text-muted-foreground">
          Pre-configured AI agents for common development tasks. Copy and customize these
          configurations for your specific needs.
        </p>
      </div>

      <div className="space-y-8">
        {agents.map((agent) => (
          <AgentCard key={agent.id} agent={agent} />
        ))}
      </div>

      <div className="bg-card text-card-foreground mt-12 rounded-lg border border-border p-6 shadow-sm">
        <h2 className="mb-4 text-2xl font-bold text-foreground">How to Use These Agents</h2>
        <ol className="list-inside list-decimal space-y-2 text-muted-foreground">
          <li>Copy the system prompt configuration</li>
          <li>Paste it into your AI tool (ChatGPT, Claude, or custom implementation)</li>
          <li>Use the example prompts as templates</li>
          <li>Customize the agent behavior for your specific requirements</li>
          <li>Save your customized agents for reuse</li>
        </ol>
      </div>
    </div>
  );
}
