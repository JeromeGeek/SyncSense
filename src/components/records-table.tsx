"use client";

import { useState, useMemo } from "react";
import { Search, ArrowUpDown, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { records, getUniqueFailureReasons, type SyncRecord, type SyncStatus, type Priority } from "@/lib/data";

const statusVariant: Record<SyncStatus, string> = {
  Success: "bg-emerald-500/10 text-emerald-700 border-emerald-200",
  Failed: "bg-red-500/10 text-red-700 border-red-200",
  Pending: "bg-amber-500/10 text-amber-700 border-amber-200",
  Retrying: "bg-blue-500/10 text-blue-700 border-blue-200",
  "Needs Review": "bg-orange-500/10 text-orange-700 border-orange-200",
};

const priorityVariant: Record<Priority, string> = {
  Critical: "bg-red-500/10 text-red-700 border-red-200",
  High: "bg-orange-500/10 text-orange-700 border-orange-200",
  Medium: "bg-amber-500/10 text-amber-700 border-amber-200",
  Low: "bg-emerald-500/10 text-emerald-700 border-emerald-200",
};

interface RecordsTableProps {
  onSelectRecord: (record: SyncRecord) => void;
}

export function RecordsTable({ onSelectRecord }: RecordsTableProps) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [failureFilter, setFailureFilter] = useState<string>("all");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  const failureReasons = getUniqueFailureReasons();

  const filtered = useMemo(() => {
    let result = [...records];

    // Search
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (r) =>
          r.record_id.toLowerCase().includes(q) ||
          r.record_type.toLowerCase().includes(q) ||
          r.owner.toLowerCase().includes(q) ||
          (r.failure_reason && r.failure_reason.toLowerCase().includes(q))
      );
    }

    // Status filter
    if (statusFilter !== "all") {
      result = result.filter((r) => r.sync_status === statusFilter);
    }

    // Failure reason filter
    if (failureFilter !== "all") {
      result = result.filter((r) => r.failure_reason === failureFilter);
    }

    // Sort by updated_at
    result.sort((a, b) => {
      const diff = new Date(a.updated_at).getTime() - new Date(b.updated_at).getTime();
      return sortDir === "desc" ? -diff : diff;
    });

    return result;
  }, [search, statusFilter, failureFilter, sortDir]);

  function formatDate(iso: string) {
    return new Date(iso).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  return (
    <section id="records" className="mx-auto max-w-6xl px-6 py-12 scroll-mt-20">
      <div className="mb-6">
        <h2 className="text-2xl font-bold tracking-tight">Sync Records</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Browse, search, and filter all cross-system sync records. Click a row to view detailed analysis.
        </p>
      </div>

      {/* Filters row */}
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by ID, type, owner, or reason…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>

        <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v ?? "all")}>
          <SelectTrigger className="w-[170px]">
            <Filter className="mr-2 h-3.5 w-3.5 text-muted-foreground" />
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="Success">Success</SelectItem>
            <SelectItem value="Failed">Failed</SelectItem>
            <SelectItem value="Pending">Pending</SelectItem>
            <SelectItem value="Retrying">Retrying</SelectItem>
            <SelectItem value="Needs Review">Needs Review</SelectItem>
          </SelectContent>
        </Select>

        <Select value={failureFilter} onValueChange={(v) => setFailureFilter(v ?? "all")}>
          <SelectTrigger className="w-[210px]">
            <Filter className="mr-2 h-3.5 w-3.5 text-muted-foreground" />
            <SelectValue placeholder="Failure Reason" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Reasons</SelectItem>
            {failureReasons.map((r) => (
              <SelectItem key={r} value={r}>
                {r}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <button
          onClick={() => setSortDir((d) => (d === "desc" ? "asc" : "desc"))}
          className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium shadow-sm transition-colors hover:bg-accent"
        >
          <ArrowUpDown className="h-3.5 w-3.5" />
          {sortDir === "desc" ? "Newest" : "Oldest"}
        </button>
      </div>

      {/* Results count */}
      <p className="mb-3 text-xs text-muted-foreground">
        Showing {filtered.length} of {records.length} records
      </p>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="w-[100px]">Record ID</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Source</TableHead>
                <TableHead>Destination</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Failure Reason</TableHead>
                <TableHead>Owner</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Retry</TableHead>
                <TableHead>Last Updated</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((record) => (
                <TableRow
                  key={record.record_id}
                  onClick={() => onSelectRecord(record)}
                  className="cursor-pointer transition-colors hover:bg-muted/50"
                >
                  <TableCell className="font-mono text-xs font-semibold">
                    {record.record_id}
                  </TableCell>
                  <TableCell className="text-sm">{record.record_type}</TableCell>
                  <TableCell className="text-xs text-muted-foreground">{record.source_system}</TableCell>
                  <TableCell className="text-xs text-muted-foreground">{record.destination_system}</TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={`text-xs font-medium ${statusVariant[record.sync_status]}`}
                    >
                      {record.sync_status}
                    </Badge>
                  </TableCell>
                  <TableCell className="max-w-[160px] truncate text-xs text-muted-foreground">
                    {record.failure_reason ?? "—"}
                  </TableCell>
                  <TableCell className="text-sm">{record.owner}</TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={`text-xs font-medium ${priorityVariant[record.priority]}`}
                    >
                      {record.priority}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs">
                    {record.retry_eligible ? (
                      <span className="text-blue-600 font-medium">Yes</span>
                    ) : (
                      <span className="text-muted-foreground">No</span>
                    )}
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground whitespace-nowrap">
                    {formatDate(record.updated_at)}
                  </TableCell>
                </TableRow>
              ))}
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell colSpan={10} className="py-12 text-center text-sm text-muted-foreground">
                    No records match your filters.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </section>
  );
}
