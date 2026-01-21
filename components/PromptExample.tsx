import { FC } from 'react';
import { XCircle, CheckCircle } from 'lucide-react';
import { PromptExample as PromptExampleType } from '@/types';

interface PromptExampleProps {
  example: PromptExampleType;
}

export const PromptExample: FC<PromptExampleProps> = ({ example }) => {
  return (
    <div className="bg-card text-card-foreground space-y-4 rounded-lg border border-border p-6 shadow-sm">
      <h3 className="text-xl font-bold text-foreground">{example.title}</h3>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <div className="flex items-center space-x-2 text-red-600 dark:text-red-400">
            <XCircle className="h-5 w-5" />
            <span className="font-semibold">Bad Prompt</span>
          </div>
          <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-4">
            <p className="text-sm italic leading-relaxed text-foreground">
              &quot;{example.badPrompt}&quot;
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center space-x-2 text-emerald-600 dark:text-emerald-400">
            <CheckCircle className="h-5 w-5" />
            <span className="font-semibold">Good Prompt</span>
          </div>
          <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 p-4">
            <p className="text-sm italic leading-relaxed text-foreground">
              &quot;{example.goodPrompt}&quot;
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-border bg-muted p-4">
        <h4 className="mb-2 font-semibold text-foreground">Why this works:</h4>
        <p className="text-sm text-muted-foreground">{example.explanation}</p>
      </div>
    </div>
  );
};
