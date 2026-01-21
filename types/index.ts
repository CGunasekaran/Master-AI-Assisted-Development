export interface Agent {
  id: string;
  name: string;
  description: string;
  toolType: 'copilot' | 'gpt4' | 'claude' | 'custom';
  useCase: string;
  systemPrompt: string;
  examples: PromptExample[];
}

export interface PromptExample {
  id: string;
  title: string;
  badPrompt: string;
  goodPrompt: string;
  explanation: string;
  category: 'code-generation' | 'refactoring' | 'documentation' | 'debugging';
}

export interface CodingStandard {
  id: string;
  title: string;
  description: string;
  rule: string;
  goodExample: string;
  badExample: string;
  aiPromptTip: string;
}

export interface ToolComparison {
  feature: string;
  copilot: string;
  gpt4: string;
  claude: string;
  recommendation: string;
}
