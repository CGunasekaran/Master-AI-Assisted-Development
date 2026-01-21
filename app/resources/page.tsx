import { BookOpen, Video, FileText, Link as LinkIcon } from 'lucide-react';
import Link from 'next/link';

export default function ResourcesPage() {
  const resources = [
    {
      category: 'Official Documentation',
      icon: BookOpen,
      items: [
        {
          title: 'GitHub Copilot Documentation',
          url: 'https://docs.github.com/en/copilot',
          description: 'Official GitHub Copilot documentation and guides',
        },
        {
          title: 'OpenAI GPT-4 Documentation',
          url: 'https://platform.openai.com/docs',
          description: 'API documentation and best practices for GPT-4',
        },
        {
          title: 'Anthropic Claude Documentation',
          url: 'https://docs.anthropic.com',
          description: 'Claude API documentation and usage guides',
        },
      ],
    },
    {
      category: 'Video Tutorials',
      icon: Video,
      items: [
        {
          title: 'GitHub Copilot Best Practices',
          url: 'https://www.youtube.com/githubcopilot',
          description: 'Official video tutorials from GitHub',
        },
        {
          title: 'AI-Assisted Development Course',
          url: 'https://www.youtube.com',
          description: 'Comprehensive course on using AI in development',
        },
      ],
    },
    {
      category: 'Articles & Blogs',
      icon: FileText,
      items: [
        {
          title: 'Prompt Engineering Guide',
          url: 'https://www.promptingguide.ai',
          description: 'Comprehensive guide to prompt engineering',
        },
        {
          title: 'AI Coding Best Practices',
          url: 'https://github.blog',
          description: 'Latest best practices from industry experts',
        },
      ],
    },
    {
      category: 'Community & Tools',
      icon: LinkIcon,
      items: [
        {
          title: 'Awesome AI Coding',
          url: 'https://github.com/awesome',
          description: 'Curated list of AI coding tools and resources',
        },
        {
          title: 'AI Dev Community',
          url: 'https://discord.com',
          description: 'Join the community of AI-assisted developers',
        },
      ],
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-12">
        <h1 className="mb-4 text-4xl font-bold text-foreground">Learning Resources</h1>
        <p className="text-xl text-muted-foreground">
          Curated collection of documentation, tutorials, and tools to enhance your AI-assisted
          development skills.
        </p>
      </div>

      <div className="space-y-12">
        {resources.map((section) => {
          const Icon = section.icon;
          return (
            <section key={section.category}>
              <div className="mb-6 flex items-center space-x-3">
                <Icon className="h-6 w-6 text-blue-600" />
                <h2 className="text-2xl font-bold text-foreground">{section.category}</h2>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                {section.items.map((item, index) => (
                  <Link
                    key={index}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-card text-card-foreground group rounded-lg border border-border p-6 shadow-sm transition-shadow hover:shadow-md"
                  >
                    <h3 className="mb-2 text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                    <div className="mt-4 flex items-center text-sm font-medium text-primary">
                      Visit Resource
                      <LinkIcon className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <div className="bg-card text-card-foreground mt-12 rounded-lg border border-border p-6 shadow-sm">
        <h3 className="mb-3 text-xl font-bold text-foreground">Contribute</h3>
        <p className="mb-4 text-muted-foreground">
          Know a great resource that should be included? We welcome contributions to help make this
          guide more comprehensive.
        </p>
        <a
          href="mailto:?subject=AI%20Dev%20Guide%20Resource%20Submission&body=Hi%2C%0A%0AI%27d%20like%20to%20submit%20a%20resource%20for%20the%20AI%20Dev%20Guide.%0A%0ATitle%3A%20%0AURL%3A%20%0ADescription%3A%20%0ACategory%20(Documentation%2FVideo%2FArticle%2FCommunity)%3A%20%0A%0AThanks!%0A"
          className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-primary-foreground transition-opacity hover:opacity-90"
        >
          Submit a Resource
        </a>
      </div>
    </div>
  );
}
