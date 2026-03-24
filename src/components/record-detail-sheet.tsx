"use client";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  CheckCircle2,
  XCircle,
  ArrowRight,
  Clock,
  FileText,
  Lightbulb,
  Layers,
  ShieldCheck,
  RefreshCw,
} from "lucide-react";
import type { SyncRecord, SyncStatus, Priority } from "@/lib/data";

const statusColors: Record<SyncStatus, string> = {
  Success: "bg-emerald-500/10 text-emerald-700 border-emerald-200",
  Failed: "bg-red-500/10 text-red-700 border-red-200",
  Pending: "bg-amber-500/10 text-amber-700 border-amber-200",
  Retrying: "bg-blue-500/10 text-blue-700 border-blue-200",
  "Needs Review": "bg-orange-500/10 text-orange-700 border-orange-200",
};

const priorityColors: Record<Priority, string> = {
  Critical: "bg-red-500/10 text-red-700 border-red-200",
  High: "bg-orange-500/10 text-orange-700 border-orange-200",
  Medium: "bg-amber-500/10 text-amber-700 border-amber-200",
  Low: "bg-emerald-500/10 text-emerald-700 border-emerald-200",
};

interface RecordDetailSheetProps {
  record: SyncRecord | null;
  open: boolean;
  onClose: () => void;
}

export function RecordDetailSheet({ record, open, onClose }: RecordDetailSheetProps) {
  if (!record) return null;

  function formatDate(iso: string) {
    return new Date(iso).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  return (
    <Sheet open={open} onOpenChange={(o) => !o && onClose()}>
      <SheetContent className="w-full sm:max-w-lg p-0">
        <SheetHeader className="px-6 pt-6 pb-4 border-b border-border/40">
          <div className="flex items-center gap-2">
            <SheetTitle className="font-mono text-lg">{record.record_id}</SheetTitle>
            <Badge variant="outline" className={`text-xs ${statusColors[record.sync_status]}`}>
              {record.sync_status}
            </Badge>
          </div>
          <SheetDescription className="text-sm">
            {record.record_type} · {record.owner} · Priority:{" "}
            <Badge variant="outline" className={`ml-1 text-xs ${priorityColors[record.priority]}`}>
              {record.priority}
            </Badge>
          </SheetDescription>
        </SheetHeader>

        <ScrollArea className="h-[calc(100vh-120px)]">
          <div className="space-y-6 px-6 py-6">
            {/* Record Summary */}
            <div>
              <SectionTitle icon={<Layers className="h-4 w-4" />} title="Record Summary" />
              <div className="mt-3 grid grid-cols-2 gap-y-3 text-sm">
                <Detail label="Source" value={record.source_system} />
                <Detail label="Destination" value={record.destination_system} />
                <Detail label="Created" value={formatDate(record.created_at)} />
                <Detail label="Last Updated" value={formatDate(record.updated_at)} />
                <Detail label="Retry Eligible" value={record.retry_eligible ? "Yes" : "No"} />
                <Detail label="Failure Reason" value={record.failure_reason ?? "None"} />
              </div>
            </div>

            <Separator />

            {/* Field Mapping Preview */}
            <div>
              <SectionTitle icon={<ArrowRight className="h-4 w-4" />} title="Field Mapping" />
              <div className="mt-3 overflow-hidden rounded-lg border border-border">
                <table className="w-full text-xs">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="px-3 py-2 text-left font-medium text-muted-foreground">Source Field</th>
                      <th className="px-3 py-2 text-left font-medium text-muted-foreground">Destination Field</th>
                      <th className="px-3 py-2 text-left font-medium text-muted-foreground">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {record.field_mapping.map((fm, i) => (
                      <tr key={i} className="border-t border-border/40">
                        <td className="px-3 py-2 font-mono">{fm.source_field}</td>
                        <td className="px-3 py-2 font-mono">{fm.destination_field}</td>
                        <td className="px-3 py-2">
                          <Badge
                            variant="outline"
                            className={`text-[10px] ${
                              fm.status === "Mapped"
                                ? "border-emerald-200 bg-emerald-500/10 text-emerald-700"
                                : fm.status === "Missing"
                                ? "border-red-200 bg-red-500/10 text-red-700"
                                : "border-orange-200 bg-orange-500/10 text-orange-700"
                            }`}
                          >
                            {fm.status}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <Separator />

            {/* Validation Checks */}
            <div>
              <SectionTitle icon={<ShieldCheck className="h-4 w-4" />} title="Validation Checks" />
              <div className="mt-3 space-y-2">
                {record.validation_checks.map((check, i) => (
                  <div
                    key={i}
                    className={`flex items-start gap-3 rounded-lg border p-3 text-sm ${
                      check.passed
                        ? "border-emerald-200/60 bg-emerald-500/5"
                        : "border-red-200/60 bg-red-500/5"
                    }`}
                  >
                    {check.passed ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    ) : (
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
                    )}
                    <div>
                      <p className="font-medium">{check.name}</p>
                      <p className="text-xs text-muted-foreground">{check.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            {/* Sync Attempt History */}
            <div>
              <SectionTitle icon={<RefreshCw className="h-4 w-4" />} title="Sync Attempt History" />
              {record.sync_attempts.length === 0 ? (
                <p className="mt-3 text-sm text-muted-foreground">No sync attempts yet (record is pending).</p>
              ) : (
                <div className="mt-3 space-y-2">
                  {record.sync_attempts.map((attempt, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 rounded-lg border border-border/60 bg-card p-3 text-sm"
                    >
                      {attempt.status === "Success" ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                      ) : (
                        <XCircle className="h-4 w-4 shrink-0 text-red-500" />
                      )}
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-medium">Attempt #{attempt.attempt_number}</span>
                          <span className="text-xs text-muted-foreground">{attempt.duration_ms}ms</span>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {formatDate(attempt.timestamp)}
                          {attempt.error && (
                            <span className="ml-2 text-red-600">· {attempt.error}</span>
                          )}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <Separator />

            {/* Analyst Notes */}
            <div>
              <SectionTitle icon={<FileText className="h-4 w-4" />} title="Analyst Notes" />
              <p className="mt-3 rounded-lg border border-border/60 bg-muted/30 p-4 text-sm leading-relaxed text-muted-foreground">
                {record.analyst_notes}
              </p>
            </div>

            <Separator />

            {/* Recommended Action */}
            <div>
              <SectionTitle icon={<Lightbulb className="h-4 w-4" />} title="Recommended Next Step" />
              <div className="mt-3 rounded-lg border border-amber-200/60 bg-amber-500/5 p-4">
                <p className="text-sm font-medium text-amber-800">{record.recommended_action}</p>
              </div>
            </div>

            {/* Timestamps footer */}
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              Created {formatDate(record.created_at)} · Updated {formatDate(record.updated_at)}
            </div>
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}

function SectionTitle({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div className="flex items-center gap-2 text-sm font-semibold">
      {icon}
      {title}
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="font-medium">{value}</p>
    </div>
  );
}
