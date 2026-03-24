"use client";

import {
  AlertTriangle,
  Copy,
  FileWarning,
  GitMerge,
  ShieldAlert,
  Timer,
  Unlink,
  Zap,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getFailureReasonCounts } from "@/lib/data";

interface FailureCategory {
  reason: string;
  icon: React.ReactNode;
  description: string;
  severity: "Critical" | "High" | "Medium";
  sevColor: string;
}

const categoryMeta: Record<string, Omit<FailureCategory, "reason">> = {
  "Duplicate record": {
    icon: <Copy className="h-5 w-5" />,
    description: "Records with matching identifiers already exist in the destination system, causing write conflicts and data integrity issues.",
    severity: "High",
    sevColor: "bg-orange-500/10 text-orange-700 border-orange-200",
  },
  "Missing external ID": {
    icon: <Unlink className="h-5 w-5" />,
    description: "Source records are missing the external identifier required for destination system lookup and matching.",
    severity: "Critical",
    sevColor: "bg-red-500/10 text-red-700 border-red-200",
  },
  "Required field missing": {
    icon: <FileWarning className="h-5 w-5" />,
    description: "One or more required fields in the destination schema are empty or null in the source record.",
    severity: "High",
    sevColor: "bg-orange-500/10 text-orange-700 border-orange-200",
  },
  "Invalid status mapping": {
    icon: <GitMerge className="h-5 w-5" />,
    description: "Source status values have no corresponding mapping in the destination system picklist or enum.",
    severity: "High",
    sevColor: "bg-orange-500/10 text-orange-700 border-orange-200",
  },
  "Stale data conflict": {
    icon: <AlertTriangle className="h-5 w-5" />,
    description: "The destination record was modified after the source record, creating a version conflict that needs manual resolution.",
    severity: "Critical",
    sevColor: "bg-red-500/10 text-red-700 border-red-200",
  },
  "Destination timeout": {
    icon: <Timer className="h-5 w-5" />,
    description: "The destination API did not respond within the configured timeout window, often during peak load.",
    severity: "Medium",
    sevColor: "bg-amber-500/10 text-amber-700 border-amber-200",
  },
  "Schema mismatch": {
    icon: <Zap className="h-5 w-5" />,
    description: "The destination system schema has changed (new required fields, type changes) since the integration was last configured.",
    severity: "Critical",
    sevColor: "bg-red-500/10 text-red-700 border-red-200",
  },
  "Unauthorized API response": {
    icon: <ShieldAlert className="h-5 w-5" />,
    description: "The integration's authentication credentials were invalid or expired at the time of the sync attempt.",
    severity: "High",
    sevColor: "bg-orange-500/10 text-orange-700 border-orange-200",
  },
};

export function FailureAnalysis() {
  const failureReasons = getFailureReasonCounts();

  return (
    <section id="failures" className="mx-auto max-w-6xl px-6 py-12 scroll-mt-20">
      <div className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight">Failure Analysis</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Categorized breakdown of sync failure patterns, ordered by frequency. Each category includes severity assessment and root-cause description.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {failureReasons.map(({ reason, count }) => {
          const meta = categoryMeta[reason];
          if (!meta) return null;
          return (
            <Card
              key={reason}
              className="group relative overflow-hidden transition-all hover:shadow-lg"
            >
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground transition-colors group-hover:bg-foreground/5">
                      {meta.icon}
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold leading-tight">{reason}</h3>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {count} occurrence{count !== 1 ? "s" : ""}
                      </p>
                    </div>
                  </div>
                  <Badge variant="outline" className={`shrink-0 text-[10px] ${meta.sevColor}`}>
                    {meta.severity}
                  </Badge>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                  {meta.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
