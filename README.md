# SyncSense — Cross-System Workflow Reliability Analysis

A premium portfolio case-study project demonstrating **Product Analyst** skills in cross-system data reliability analysis, failure pattern identification, and actionable product recommendations.

![Next.js](https://img.shields.io/badge/Next.js-16-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06b6d4) ![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-latest-000)

## What is SyncSense?

SyncSense is a mock Product Analyst investigation tool that helps monitor and analyze cross-system record syncing between **System A** (source) and **System B** (destination). It answers:

- Which records synced successfully?
- Which records failed, and why?
- What patterns exist across failures?
- What actions improve reliability?

## Features

- **Dashboard Overview** — Summary cards, success rate, and top failure reasons
- **Records Table** — Searchable, filterable, sortable table of 36 sync records
- **Record Detail Drawer** — Field mapping, validation checks, sync history, analyst notes
- **Failure Analysis** — Categorized breakdown of all failure patterns with severity
- **Recommendations** — 8 prioritized product improvements with expected impact
- **Case Study** — Problem statement, workflow overview, edge cases, testing strategy, rollout plan, and success metrics

## Tech Stack

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **shadcn/ui**
- **Recharts** + **Lucide Icons**
- Mock JSON data only — no backend or authentication

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
