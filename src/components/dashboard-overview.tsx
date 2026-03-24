"use client";

import {
  CheckCircle2,
  XCircle,
  Clock,
  RefreshCw,
  AlertTriangle,
  Hash,
  TrendingUp,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { records, getStatusCounts, getSyncSuccessRate, getFailureReasonCounts } from "@/lib/data";

const statusIcons = {
  Success: CheckCircle2,
  Failed: XCircle,
  Pending: Clock,
  Retrying: RefreshCw,
  "Needs Review": AlertTriangle,
};

const statusColors: Record<string, string> = {
  Success: "text-emerald-500",
  Failed: "text-red-500",
  Pending: "text-amber-500",
  Retrying: "text-blue-500",
  "Needs Review": "text-orange-500",
};

const statusBgColors: Record<string, string> = {
  Success: "bg-emerald-500/10",
  Failed: "bg-red-500/10",
  Pending: "bg-amber-500/10",
  Retrying: "bg-blue-500/10",
  "Needs Review": "bg-orange-500/10",
};

export function DashboardOverview() {
  const counts = getStatusCounts();
  const successRate = getSyncSuccessRate();
  const failureReasons = getFailureReasonCounts();
  const maxFailureCount = failureReasons[0]?.count ?? 1;

  const statCards = [
    { label: "Total Records", value: records.length, icon: Hash, color: "text-foreground", bg: "bg-muted" },
    { label: "Successful Syncs", value: counts.Success, icon: statusIcons.Success, color: statusColors.Success, bg: statusBgColors.Success },
    { label: "Failed Syncs", value: counts.Failed, icon: statusIcons.Failed, color: statusColors.Failed, bg: statusBgColors.Failed },
    { label: "Pending Syncs", value: counts.Pending, icon: statusIcons.Pending, color: statusColors.Pending, bg: statusBgColors.Pending },
    { label: "Retrying", value: counts.Retrying, icon: statusIcons.Retrying, color: statusColors.Retrying, bg: statusBgColors.Retrying },
    { label: "Needs Review", value: counts["Needs Review"], icon: statusIcons["Needs Review"], color: statusColors["Needs Review"], bg: statusBgColors["Needs Review"] },
  ];

  return (
    <section id="dashboard" className="mx-auto max-w-6xl px-6 py-12 scroll-mt-20">
      <div className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight">Dashboard Overview</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Real-time summary of cross-system sync health between System&nbsp;A and System&nbsp;B.
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Card key={card.label} className="group relative overflow-hidden transition-shadow hover:shadow-lg">
              <CardContent className="flex flex-col gap-3 p-5">
                <div className={`inline-flex h-9 w-9 items-center justify-center rounded-lg ${card.bg}`}>
                  <Icon className={`h-4.5 w-4.5 ${card.color}`} />
                </div>
                <div>
                  <p className="text-2xl font-bold tabular-nums">{card.value}</p>
                  <p className="text-xs text-muted-foreground">{card.label}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Success rate + Top failure reasons */}
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {/* Success rate */}
        <Card className="transition-shadow hover:shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-emerald-500" />
              <h3 className="font-semibold">Sync Success Rate</h3>
            </div>
            <div className="mt-4 flex items-end gap-3">
              <span className="text-4xl font-bold tabular-nums">{successRate}%</span>
              <span className="mb-1 text-sm text-muted-foreground">
                of {records.length} total records
              </span>
            </div>
            <Progress value={successRate} className="mt-4 h-2" />
            <p className="mt-3 text-xs text-muted-foreground">
              Target: 95% · Current gap: {Math.max(0, 95 - successRate)}pp
            </p>
          </CardContent>
        </Card>

        {/* Top failure reasons */}
        <Card className="transition-shadow hover:shadow-lg">
          <CardContent className="p-6">
            <h3 className="font-semibold">Top Failure Reasons</h3>
            <p className="mb-4 text-xs text-muted-foreground">
              Distribution of sync failure categories
            </p>
            <div className="space-y-3">
              {failureReasons.slice(0, 5).map((item) => (
                <div key={item.reason}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="truncate font-medium">{item.reason}</span>
                    <span className="ml-2 shrink-0 tabular-nums text-muted-foreground">
                      {item.count}
                    </span>
                  </div>
                  <div className="mt-1 h-1.5 w-full rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-red-400 transition-all"
                      style={{ width: `${(item.count / maxFailureCount) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
