"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { recommendations, type Priority } from "@/lib/data";
import { ArrowUpRight, Lightbulb } from "lucide-react";

const priorityColors: Record<Priority, string> = {
  Critical: "bg-red-500/10 text-red-700 border-red-200",
  High: "bg-orange-500/10 text-orange-700 border-orange-200",
  Medium: "bg-amber-500/10 text-amber-700 border-amber-200",
  Low: "bg-emerald-500/10 text-emerald-700 border-emerald-200",
};

const priorityOrder: Record<Priority, number> = {
  Critical: 0,
  High: 1,
  Medium: 2,
  Low: 3,
};

export function Recommendations() {
  const sorted = [...recommendations].sort(
    (a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]
  );

  return (
    <section id="recommendations" className="mx-auto max-w-6xl px-6 py-12 scroll-mt-20">
      <div className="mb-8">
        <div className="flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-amber-500" />
          <h2 className="text-2xl font-bold tracking-tight">Recommendations</h2>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">
          Actionable improvements derived from failure pattern analysis. Prioritized by expected impact on sync reliability.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {sorted.map((rec, index) => (
          <Card
            key={rec.id}
            className="group relative overflow-hidden transition-all hover:shadow-lg"
          >
            <CardContent className="p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-bold text-muted-foreground">
                    {index + 1}
                  </span>
                  <h3 className="text-sm font-semibold leading-snug">{rec.title}</h3>
                </div>
                <Badge
                  variant="outline"
                  className={`shrink-0 text-[10px] ${priorityColors[rec.priority]}`}
                >
                  {rec.priority}
                </Badge>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {rec.explanation}
              </p>

              <div className="mt-4 flex items-start gap-2 rounded-lg border border-emerald-200/60 bg-emerald-500/5 p-3">
                <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                <div>
                  <p className="text-xs font-medium text-emerald-700">Expected Impact</p>
                  <p className="text-xs text-emerald-700/80">{rec.expected_impact}</p>
                </div>
              </div>

              <div className="mt-3">
                <Badge variant="secondary" className="text-[10px]">
                  {rec.category}
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
