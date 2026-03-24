"use client";

import { Activity, ArrowRight, Layers } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border/40 bg-gradient-to-b from-background to-muted/30">
      {/* Subtle grid pattern */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--muted)/0.3)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--muted)/0.3)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,black_40%,transparent_100%)]" />

      <div className="relative mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="flex flex-col items-center text-center">
          {/* Logo mark */}
          <div className="mb-6 flex items-center gap-2 rounded-full border border-border/60 bg-card px-4 py-1.5 shadow-sm">
            <Activity className="h-4 w-4 text-emerald-500" />
            <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Product Analyst Case Study
            </span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
            <span className="inline-flex items-center gap-3">
              <Layers className="h-9 w-9 text-emerald-500 md:h-11 md:w-11" />
              SyncSense
            </span>
          </h1>

          <p className="mt-3 text-lg font-medium text-muted-foreground md:text-xl">
            Cross-System Workflow Reliability Analysis
          </p>

          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
            A mock Product Analyst investigation tool for identifying sync failures,
            edge cases, and improvement opportunities between two business systems.
            Explore how data moves from <span className="font-semibold text-foreground">System&nbsp;A</span> to{" "}
            <span className="font-semibold text-foreground">System&nbsp;B</span>,
            where breakdowns occur, and what actions drive reliability improvements.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#dashboard"
              className="inline-flex items-center gap-2 rounded-lg bg-foreground px-5 py-2.5 text-sm font-medium text-background shadow-md transition-all hover:opacity-90"
            >
              View Dashboard
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#case-study"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-5 py-2.5 text-sm font-medium shadow-sm transition-all hover:bg-accent"
            >
              Read Case Study
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
