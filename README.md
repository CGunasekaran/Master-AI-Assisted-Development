## Master AI-Assisted Development

A Next.js (App Router) guide site for learning and applying AI-assisted development practices across prompt engineering, GitHub Copilot workflows, agent skills, coding standards, and tool comparisons.

### What’s Included

- Guide pages for:
	- Copilot best practices
	- Prompt engineering
	- Agent skills
	- Multi-tool comparison
	- Coding standards
	- Resources
- A token-based theme (CSS variables + Tailwind semantic tokens) for consistent light/dark styling
- A sticky header + footer layout

## Tech Stack

- Next.js 14 (App Router)
- React 18 + TypeScript
- Tailwind CSS
- Lucide icons

## Local Development

### Prerequisites

- Node.js 18+
- npm

### Install

```bash
npm install
```

### Run

```bash
npm run dev
```

Open `http://localhost:3000`.

### Build

```bash
npm run build
npm run start
```

### Lint / Type-check / Format

```bash
npm run lint
npm run type-check
npm run format
```

## Routes

- `/` — Home
- `/copilot-best-practices`
- `/prompt-engineering`
- `/agent-skills`
- `/multi-tool-comparison`
- `/coding-standards`
- `/agents`
- `/resources`

## Theming Notes

- Theme variables live in `app/globals.css`.
- Tailwind uses semantic tokens (e.g. `bg-background`, `text-foreground`, `bg-card`, `text-muted-foreground`).
- Light/dark mode is applied via a `dark` class on `<html>`.

## Contributing

- To submit a resource, use the “Submit a Resource” call-to-action on the Resources page (it opens a prefilled email draft).
