// ─────────────────────────────────────────────
// SyncSense — Mock Data Layer
// ─────────────────────────────────────────────

export type SyncStatus =
  | "Success"
  | "Failed"
  | "Pending"
  | "Retrying"
  | "Needs Review";

export type FailureReason =
  | "Missing external ID"
  | "Duplicate record"
  | "Invalid status mapping"
  | "Required field missing"
  | "Destination timeout"
  | "Stale data conflict"
  | "Schema mismatch"
  | "Unauthorized API response"
  | null;

export type Priority = "Critical" | "High" | "Medium" | "Low";

export interface ValidationCheck {
  name: string;
  passed: boolean;
  detail: string;
}

export interface SyncAttempt {
  attempt_number: number;
  timestamp: string;
  status: "Success" | "Failed";
  duration_ms: number;
  error?: string;
}

export interface SyncRecord {
  record_id: string;
  record_type: string;
  source_system: string;
  destination_system: string;
  created_at: string;
  updated_at: string;
  sync_status: SyncStatus;
  failure_reason: FailureReason;
  retry_eligible: boolean;
  owner: string;
  priority: Priority;
  analyst_notes: string;
  validation_checks: ValidationCheck[];
  sync_attempts: SyncAttempt[];
  field_mapping: { source_field: string; destination_field: string; status: "Mapped" | "Missing" | "Mismatch" }[];
  recommended_action: string;
}

export interface Recommendation {
  id: string;
  title: string;
  explanation: string;
  expected_impact: string;
  priority: Priority;
  category: string;
}

const owners = [
  "Sarah Chen",
  "Marcus Rivera",
  "Priya Patel",
  "James O'Brien",
  "Aisha Kolawole",
  "Tomás García",
  "Emily Nakamura",
  "David Kim",
];

const recordTypes = [
  "Contact",
  "Opportunity",
  "Account",
  "Lead",
  "Case",
  "Order",
  "Invoice",
  "Subscription",
];

function makeId(i: number): string {
  return `REC-${String(i).padStart(4, "0")}`;
}

function randomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateValidationChecks(status: SyncStatus, failureReason: FailureReason): ValidationCheck[] {
  const base: ValidationCheck[] = [
    { name: "Schema Validation", passed: failureReason !== "Schema mismatch", detail: failureReason === "Schema mismatch" ? "Destination schema has changed since last sync" : "All fields match expected schema" },
    { name: "Required Fields", passed: failureReason !== "Required field missing", detail: failureReason === "Required field missing" ? "Missing: external_id, billing_address" : "All required fields present" },
    { name: "Duplicate Check", passed: failureReason !== "Duplicate record", detail: failureReason === "Duplicate record" ? "Matching record found in destination by email" : "No duplicates detected" },
    { name: "Status Mapping", passed: failureReason !== "Invalid status mapping", detail: failureReason === "Invalid status mapping" ? 'Source status "In Progress" has no destination mapping' : "All statuses map correctly" },
    { name: "API Authentication", passed: failureReason !== "Unauthorized API response", detail: failureReason === "Unauthorized API response" ? "OAuth token expired at 14:23 UTC" : "Authentication valid" },
    { name: "Data Freshness", passed: failureReason !== "Stale data conflict", detail: failureReason === "Stale data conflict" ? "Destination record updated after source; conflict detected" : "Source is most recent version" },
  ];
  if (status === "Success") return base.map((c) => ({ ...c, passed: true, detail: c.detail.includes("Missing") || c.detail.includes("expired") ? c.name + " passed" : c.detail }));
  return base;
}

function generateSyncAttempts(status: SyncStatus, failureReason: FailureReason): SyncAttempt[] {
  if (status === "Pending") return [];
  const attempts: SyncAttempt[] = [];
  const count = status === "Success" ? (Math.random() > 0.7 ? 2 : 1) : status === "Retrying" ? 3 : 2;
  for (let i = 1; i <= count; i++) {
    const isLast = i === count;
    const succeeded = isLast && status === "Success";
    attempts.push({
      attempt_number: i,
      timestamp: `2026-03-${String(20 + i).padStart(2, "0")}T${String(8 + i * 2).padStart(2, "0")}:${String(Math.floor(Math.random() * 59)).padStart(2, "0")}:00Z`,
      status: succeeded ? "Success" : "Failed",
      duration_ms: Math.floor(Math.random() * 4000) + 200,
      error: succeeded ? undefined : (failureReason ?? "Unknown error"),
    });
  }
  return attempts;
}

function generateFieldMapping(failureReason: FailureReason): SyncRecord["field_mapping"] {
  const base = [
    { source_field: "full_name", destination_field: "Name", status: "Mapped" as const },
    { source_field: "email_address", destination_field: "Email", status: "Mapped" as const },
    { source_field: "phone", destination_field: "Phone", status: "Mapped" as const },
    { source_field: "company_name", destination_field: "Account", status: "Mapped" as const },
    { source_field: "external_id", destination_field: "ExtID__c", status: failureReason === "Missing external ID" ? "Missing" as const : "Mapped" as const },
    { source_field: "status", destination_field: "SyncStatus__c", status: failureReason === "Invalid status mapping" ? "Mismatch" as const : "Mapped" as const },
    { source_field: "created_date", destination_field: "CreatedDate", status: "Mapped" as const },
  ];
  return base;
}

const recordDefinitions: Partial<SyncRecord>[] = [
  { sync_status: "Failed", failure_reason: "Missing external ID", priority: "Critical", analyst_notes: "External ID was stripped during source migration. Needs backfill before retry.", recommended_action: "Backfill external ID from legacy system export and retry sync." },
  { sync_status: "Failed", failure_reason: "Duplicate record", priority: "High", analyst_notes: "Duplicate detected by email match. Source has newer data but destination record is locked.", recommended_action: "Merge duplicate records in destination, then re-trigger sync." },
  { sync_status: "Success", failure_reason: null, priority: "Low", analyst_notes: "Clean sync. No issues detected.", recommended_action: "No action needed." },
  { sync_status: "Failed", failure_reason: "Invalid status mapping", priority: "High", analyst_notes: "Source uses 'In Progress' which has no equivalent in destination picklist.", recommended_action: "Add 'In Progress' to destination status picklist or create mapping rule." },
  { sync_status: "Retrying", failure_reason: "Destination timeout", priority: "Medium", analyst_notes: "Destination API latency spike during peak hours. Auto-retry scheduled.", recommended_action: "Monitor retry queue. If persists, escalate to destination platform team." },
  { sync_status: "Success", failure_reason: null, priority: "Low", analyst_notes: "Synced on first attempt. All validations passed.", recommended_action: "No action needed." },
  { sync_status: "Needs Review", failure_reason: "Stale data conflict", priority: "Critical", analyst_notes: "Both systems edited the record within 2 minutes. Conflict resolution needed.", recommended_action: "Compare field-level timestamps and apply most-recent-wins strategy." },
  { sync_status: "Failed", failure_reason: "Required field missing", priority: "High", analyst_notes: "Billing address and postal code removed by user before sync triggered.", recommended_action: "Add pre-sync validation to block records missing required fields." },
  { sync_status: "Success", failure_reason: null, priority: "Low", analyst_notes: "Clean sync after one retry.", recommended_action: "No action needed." },
  { sync_status: "Pending", failure_reason: null, priority: "Medium", analyst_notes: "Queued for batch processing. Expected to sync within next cycle.", recommended_action: "Monitor batch queue for processing." },
  { sync_status: "Failed", failure_reason: "Schema mismatch", priority: "Critical", analyst_notes: "Destination added a required field 'Region__c' not present in source schema.", recommended_action: "Update field mapping to include Region__c with default value or source derivation." },
  { sync_status: "Success", failure_reason: null, priority: "Low", analyst_notes: "No issues. All fields mapped correctly.", recommended_action: "No action needed." },
  { sync_status: "Retrying", failure_reason: "Unauthorized API response", priority: "High", analyst_notes: "OAuth token rotation happened during sync window. Token refreshed, retry in progress.", recommended_action: "Verify token refresh mechanism. Add buffer before token expiry." },
  { sync_status: "Failed", failure_reason: "Duplicate record", priority: "High", analyst_notes: "Phone number match found. Different emails suggest separate contacts merged incorrectly.", recommended_action: "Review merge logic. Consider adding multi-field dedup matching." },
  { sync_status: "Success", failure_reason: null, priority: "Low", analyst_notes: "Synced successfully. All checks passed.", recommended_action: "No action needed." },
  { sync_status: "Needs Review", failure_reason: "Stale data conflict", priority: "High", analyst_notes: "Source record was updated while destination had pending changes. Manual review required.", recommended_action: "Implement field-level conflict detection before overwrite." },
  { sync_status: "Failed", failure_reason: "Missing external ID", priority: "Critical", analyst_notes: "External ID field is null. Record was created via API without required identifier.", recommended_action: "Enforce external ID requirement at source creation. Backfill missing IDs." },
  { sync_status: "Pending", failure_reason: null, priority: "Low", analyst_notes: "Low-priority record in queue. Will process in next batch.", recommended_action: "No immediate action needed." },
  { sync_status: "Success", failure_reason: null, priority: "Low", analyst_notes: "Clean sync.", recommended_action: "No action needed." },
  { sync_status: "Failed", failure_reason: "Destination timeout", priority: "Medium", analyst_notes: "Timeout after 30s. Destination system under maintenance.", recommended_action: "Retry after maintenance window. Consider async queue for large payloads." },
  { sync_status: "Retrying", failure_reason: "Required field missing", priority: "High", analyst_notes: "Country field added as required in destination. Source records being enriched.", recommended_action: "Enrich source records with country data before retry." },
  { sync_status: "Success", failure_reason: null, priority: "Low", analyst_notes: "Synced after schema fix was applied.", recommended_action: "No action needed." },
  { sync_status: "Failed", failure_reason: "Schema mismatch", priority: "Critical", analyst_notes: "Currency field type changed from string to decimal in destination.", recommended_action: "Update transformation logic to handle new currency field type." },
  { sync_status: "Success", failure_reason: null, priority: "Low", analyst_notes: "Clean first-attempt sync.", recommended_action: "No action needed." },
  { sync_status: "Needs Review", failure_reason: "Invalid status mapping", priority: "High", analyst_notes: "Status 'Closed - Duplicate' has no mapping. Review if new status was added.", recommended_action: "Update status mapping table to include new source statuses." },
  { sync_status: "Failed", failure_reason: "Unauthorized API response", priority: "Critical", analyst_notes: "Service account permissions revoked. All syncs failing for this integration.", recommended_action: "Restore service account permissions immediately. Audit access changes." },
  { sync_status: "Pending", failure_reason: null, priority: "Medium", analyst_notes: "Waiting for dependency record to sync first.", recommended_action: "Process parent record before retrying this one." },
  { sync_status: "Success", failure_reason: null, priority: "Low", analyst_notes: "No issues detected.", recommended_action: "No action needed." },
  { sync_status: "Failed", failure_reason: "Duplicate record", priority: "High", analyst_notes: "Triple duplicate detected. Three records share same company name and domain.", recommended_action: "Implement domain-based dedup rules at source. Merge destination records." },
  { sync_status: "Retrying", failure_reason: "Destination timeout", priority: "Medium", analyst_notes: "Third retry attempt. Timeout reduced from 30s to 15s threshold.", recommended_action: "Increase timeout threshold for large record payloads." },
  { sync_status: "Success", failure_reason: null, priority: "Low", analyst_notes: "Successful after retry.", recommended_action: "No action needed." },
  { sync_status: "Failed", failure_reason: "Stale data conflict", priority: "High", analyst_notes: "Record was deleted in destination but still active in source.", recommended_action: "Add soft-delete detection. Prevent sync of records deleted in destination." },
  { sync_status: "Success", failure_reason: null, priority: "Low", analyst_notes: "All validations passed.", recommended_action: "No action needed." },
  { sync_status: "Failed", failure_reason: "Required field missing", priority: "High", analyst_notes: "Contact type field is required but was left blank at creation.", recommended_action: "Add client-side validation for required fields in source system." },
  { sync_status: "Pending", failure_reason: null, priority: "Low", analyst_notes: "Batch queued. No concerns.", recommended_action: "Process in next cycle." },
  { sync_status: "Needs Review", failure_reason: "Missing external ID", priority: "Critical", analyst_notes: "External ID format changed from UUID to integer. Existing records need migration.", recommended_action: "Run ID format migration script. Update sync connector to handle new format." },
];

export const records: SyncRecord[] = recordDefinitions.map((def, i) => ({
  record_id: makeId(i + 1),
  record_type: recordTypes[i % recordTypes.length],
  source_system: "System A",
  destination_system: "System B",
  created_at: `2026-03-${String(1 + (i % 20)).padStart(2, "0")}T${String(8 + (i % 12)).padStart(2, "0")}:00:00Z`,
  updated_at: `2026-03-${String(18 + (i % 5)).padStart(2, "0")}T${String(10 + (i % 10)).padStart(2, "0")}:${String((i * 7) % 60).padStart(2, "0")}:00Z`,
  sync_status: def.sync_status!,
  failure_reason: def.failure_reason as FailureReason,
  retry_eligible: def.sync_status === "Failed" || def.sync_status === "Retrying",
  owner: owners[i % owners.length],
  priority: def.priority!,
  analyst_notes: def.analyst_notes!,
  recommended_action: def.recommended_action!,
  validation_checks: generateValidationChecks(def.sync_status!, def.failure_reason as FailureReason),
  sync_attempts: generateSyncAttempts(def.sync_status!, def.failure_reason as FailureReason),
  field_mapping: generateFieldMapping(def.failure_reason as FailureReason),
}));

// ─── Computed helpers ──────────────────────────────────────────

export function getStatusCounts() {
  const counts = { Success: 0, Failed: 0, Pending: 0, Retrying: 0, "Needs Review": 0 };
  records.forEach((r) => counts[r.sync_status]++);
  return counts;
}

export function getFailureReasonCounts() {
  const map: Record<string, number> = {};
  records.forEach((r) => {
    if (r.failure_reason) {
      map[r.failure_reason] = (map[r.failure_reason] || 0) + 1;
    }
  });
  return Object.entries(map)
    .map(([reason, count]) => ({ reason, count }))
    .sort((a, b) => b.count - a.count);
}

export function getSyncSuccessRate(): number {
  const total = records.length;
  const success = records.filter((r) => r.sync_status === "Success").length;
  return Math.round((success / total) * 100);
}

export function getUniqueFailureReasons(): string[] {
  const set = new Set<string>();
  records.forEach((r) => {
    if (r.failure_reason) set.add(r.failure_reason);
  });
  return Array.from(set).sort();
}

// ─── Recommendations ──────────────────────────────────────────

export const recommendations: Recommendation[] = [
  {
    id: "rec-1",
    title: "Implement Pre-Sync Validation Layer",
    explanation: "Add a validation gate before records enter the sync queue. This would catch missing required fields, invalid status mappings, and schema mismatches before they cause failures — reducing retry volume by an estimated 40%.",
    expected_impact: "Prevent ~40% of current sync failures from entering the queue",
    priority: "Critical",
    category: "Validation",
  },
  {
    id: "rec-2",
    title: "Add Duplicate Detection Before Destination Write",
    explanation: "Implement multi-field fuzzy matching (email + phone + company) before writing to the destination system. Current duplicate failures represent 15% of all failures and could be resolved upstream.",
    expected_impact: "Eliminate duplicate-related failures, saving ~3 hours/week of analyst review time",
    priority: "High",
    category: "Data Quality",
  },
  {
    id: "rec-3",
    title: "Strengthen Status Mapping Logic",
    explanation: "Create a comprehensive status mapping table with fallback values for unmapped statuses. Add automated alerts when new source statuses are detected that don't have a destination equivalent.",
    expected_impact: "Reduce invalid mapping failures to near-zero; faster onboarding of new status types",
    priority: "High",
    category: "Configuration",
  },
  {
    id: "rec-4",
    title: "Improve Retry Handling with Exponential Backoff",
    explanation: "Replace fixed-interval retries with exponential backoff and jitter. Add maximum retry limits with automatic escalation to 'Needs Review' after N attempts to prevent infinite retry loops.",
    expected_impact: "30% reduction in API timeout failures; better system resource utilization",
    priority: "Medium",
    category: "Reliability",
  },
  {
    id: "rec-5",
    title: "Build Internal Troubleshooting Runbook",
    explanation: "Create a structured troubleshooting guide linked to each failure type. When an analyst opens a failed record, surface the relevant runbook section automatically to reduce resolution time.",
    expected_impact: "50% faster mean-time-to-resolution for common failure types",
    priority: "Medium",
    category: "Operations",
  },
  {
    id: "rec-6",
    title: "Improve User-Facing Sync Error Messaging",
    explanation: "Replace technical error codes with clear, actionable messages for end users. Include what happened, why, and what the user can do. Add contextual help links for self-service resolution.",
    expected_impact: "Reduce support ticket volume for sync errors by ~25%",
    priority: "Medium",
    category: "User Experience",
  },
  {
    id: "rec-7",
    title: "Implement Field-Level Conflict Resolution",
    explanation: "For stale data conflicts, add field-level timestamp comparison instead of record-level. Apply 'most-recent-wins' per field, preserving the latest value from either system.",
    expected_impact: "Resolve 80% of stale data conflicts automatically without manual review",
    priority: "High",
    category: "Data Quality",
  },
  {
    id: "rec-8",
    title: "Add Schema Change Detection & Alerts",
    explanation: "Monitor destination system schema for changes (new required fields, type changes) and alert before the next sync cycle. This prevents cascade failures from unannounced schema updates.",
    expected_impact: "Prevent schema-mismatch failure spikes; reduce emergency triage incidents",
    priority: "Critical",
    category: "Monitoring",
  },
];
