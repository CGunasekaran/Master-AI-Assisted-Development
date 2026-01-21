'use client';

import { FC, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
}

export const CodeBlock: FC<CodeBlockProps> = ({ code, language = 'typescript', title }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative rounded-lg overflow-hidden border border-slate-700 bg-slate-900">
      {title && (
        <div className="px-4 py-2 bg-slate-800 border-b border-slate-700 text-sm font-medium text-slate-200">
          {title}
        </div>
      )}
      <div className="relative">
        <button
          onClick={handleCopy}
          className={cn(
            'absolute top-2 right-2 p-2 rounded-md transition-colors',
            copied ? 'bg-green-600' : 'bg-slate-700 hover:bg-slate-600'
          )}
        >
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
        </button>
        <pre className="p-4 overflow-x-auto">
          <code className={`language-${language} text-sm text-slate-100`}>
            {code}
          </code>
        </pre>
      </div>
    </div>
  );
};
