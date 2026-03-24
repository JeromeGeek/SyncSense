# SyncSense — Copilot Instructions

## Project Overview
SyncSense is a Next.js 16 + TypeScript + Tailwind CSS v4 + shadcn/ui frontend portfolio project. It's a mock Product Analyst case-study app for cross-system sync reliability analysis.

## Tech Stack
- Next.js 16 (App Router, Turbopack)
- TypeScript 5
- Tailwind CSS v4
- shadcn/ui components
- Recharts for data visualization
- Lucide React for icons
- No backend — all data is local mock JSON

## Project Structure
- `src/app/` — Next.js App Router pages and layout
- `src/components/` — Feature components (hero, dashboard, records table, etc.)
- `src/components/ui/` — shadcn/ui base components
- `src/lib/data.ts` — Mock data, types, and computed helpers
- `src/lib/utils.ts` — Utility functions (cn helper)

## Key Conventions
- All components use `"use client"` directive
- Color scheme uses emerald for success, red for failures, amber for warnings, blue for retrying
- Import alias `@/` maps to `src/`
- Mock data contains 36 records with realistic sync statuses and failure reasons
