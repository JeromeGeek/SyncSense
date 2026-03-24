"use client";

import { Separator } from "@/components/ui/separator";
import {
  FileText,
  Workflow,
  AlertCircle,
  TestTube,
  Rocket,
  BarChart3,
} from "lucide-react";

const sections = [
  {
    icon: <FileText className="h-5 w-5 text-blue-500" />,
    title: "Problem Statement",
    content: `Our organization relies on a bidirectional sync between System A (source-of-truth CRM) and System B (operational platform) to keep customer, opportunity, and account records consistent across teams. Over the past quarter, sync failure rates have climbed from 3% to 12%, leading to data inconsistencies, delayed workflows, and increased manual intervention by operations staff.

This investigation aims to:
• Quantify the scope and distribution of sync failures
• Identify root causes and recurring failure patterns
• Recommend targeted improvements that reduce failure rate back below the 5% SLA threshold
• Establish monitoring and alerting practices that surface issues before they cascade`,
  },
  {
    icon: <Workflow className="h-5 w-5 text-violet-500" />,
    title: "Workflow Overview",
    content: `The sync workflow operates in near-real-time with batch fallback:

1. **Record Created / Updated in System A** — A webhook fires to the integration middleware when a record is created or modified.

2. **Validation Gate** — The middleware checks for required fields, schema compliance, and duplicate detection against the destination.

3. **Field Mapping & Transformation** — Source fields are mapped to destination schema, including status picklist translation and ID cross-referencing.

4. **Destination Write** — The transformed payload is pushed to System B via REST API. On success, the sync log is updated and the record is marked "Success."

5. **Error Handling** — On failure, the record enters a retry queue with exponential backoff (max 3 attempts). After exhausting retries, the record is flagged "Failed" or "Needs Review" for analyst triage.

6. **Batch Reconciliation** — A nightly batch job compares records across systems to catch any missed real-time syncs and surface stale data conflicts.`,
  },
  {
    icon: <AlertCircle className="h-5 w-5 text-amber-500" />,
    title: "Key Edge Cases",
    content: `Through analysis of the failure data, the following edge cases were identified as the highest-impact patterns:

**1. Simultaneous Edits (Stale Data Conflict)**
Both systems edit the same record within a narrow time window. The current "last-write-wins" strategy at the record level leads to data loss when individual field changes aren't preserved.

**2. Schema Drift**
The destination team added a required field (Region__c) without notifying the integration team. All records without this field began failing silently until an analyst noticed the spike.

**3. ID Format Migration**
External IDs migrated from UUID format to integer format in the source system, but the integration connector still validates for UUID pattern, causing false "Missing external ID" failures.

**4. Duplicate Detection False Positives**
Email-only matching incorrectly merges records for contacts who share a company domain email alias (e.g., info@company.com), leading to data corruption.

**5. Token Rotation During Sync Window**
OAuth token rotation occurs on a fixed schedule that overlaps with peak sync hours, causing a burst of "Unauthorized" failures until the token refreshes.`,
  },
  {
    icon: <TestTube className="h-5 w-5 text-emerald-500" />,
    title: "Testing Strategy",
    content: `To validate improvements and prevent regressions, the following testing approach is recommended:

**Unit Tests**
• Validation logic for each required field and schema rule
• Status mapping lookup for all known source/destination status combinations
• Duplicate detection matching algorithm with edge-case inputs

**Integration Tests**
• End-to-end sync for each record type (Contact, Account, Opportunity, etc.)
• Retry mechanism behavior after 1, 2, and 3 failures
• Token refresh handling during active sync operations
• Schema compatibility check against current destination schema

**Load & Stress Tests**
• Simulate peak sync volume (500+ records/minute) to identify timeout thresholds
• Concurrent writes to the same record from both systems
• Batch reconciliation performance with 100K+ record differential

**Monitoring & Alerting Validation**
• Alert triggers for failure rate exceeding 5% over 15-minute window
• Dashboard accuracy during high-volume periods
• Escalation workflow from auto-retry to analyst review`,
  },
  {
    icon: <Rocket className="h-5 w-5 text-rose-500" />,
    title: "Suggested Rollout Plan",
    content: `**Phase 1 — Quick Wins (Week 1–2)**
• Deploy pre-sync validation layer to catch missing fields and invalid mappings before queue entry
• Update OAuth token rotation schedule to off-peak hours
• Add schema change detection webhook from destination system

**Phase 2 — Core Improvements (Week 3–4)**
• Implement multi-field duplicate detection (email + phone + company name)
• Build field-level conflict resolution for stale data scenarios
• Create comprehensive status mapping table with fallback values and alerts for new statuses

**Phase 3 — Reliability & Observability (Week 5–6)**
• Replace fixed-interval retries with exponential backoff and jitter
• Deploy real-time failure rate monitoring with automated Slack/PagerDuty alerts
• Build internal troubleshooting runbook linked to each failure category

**Phase 4 — User Experience (Week 7–8)**
• Improve user-facing sync error messages with actionable guidance
• Add self-service resolution flows for common failure types
• Launch analyst dashboard (this tool) for ongoing monitoring and investigation`,
  },
  {
    icon: <BarChart3 className="h-5 w-5 text-cyan-500" />,
    title: "Success Metrics",
    content: `The following KPIs will measure the effectiveness of the recommended improvements:

| Metric | Current | Target | Measurement |
|--------|---------|--------|-------------|
| **Sync Success Rate** | ~58% | ≥95% | Rolling 7-day average |
| **Mean Time to Resolution** | 4.2 hours | <1 hour | From failure to resolution |
| **Retry Success Rate** | 22% | ≥70% | Records resolved by auto-retry |
| **Manual Review Volume** | 8 records/day | <2 records/day | Records requiring analyst triage |
| **Duplicate Failure Rate** | 15% of failures | <2% of failures | Duplicate-related sync errors |
| **Schema Mismatch Incidents** | 3/month | 0/month | Undetected schema changes |
| **Support Ticket Volume** | 12 tickets/week | <3 tickets/week | Sync-related support requests |

**Tracking Cadence:** Weekly review during standup, monthly deep-dive in product review, quarterly OKR assessment.`,
  },
];

export function CaseStudy() {
  return (
    <section id="case-study" className="mx-auto max-w-6xl px-6 py-12 scroll-mt-20">
      <div className="mb-10">
        <h2 className="text-2xl font-bold tracking-tight">Case Study</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          A structured product analysis document covering the investigation methodology, findings, and proposed path forward.
        </p>
      </div>

      <div className="space-y-0">
        {sections.map((section, index) => (
          <div key={section.title}>
            <div className="flex gap-5">
              {/* Timeline line */}
              <div className="flex flex-col items-center">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-card shadow-sm">
                  {section.icon}
                </div>
                {index < sections.length - 1 && (
                  <div className="w-px flex-1 bg-border/60" />
                )}
              </div>

              {/* Content */}
              <div className="pb-10">
                <h3 className="text-lg font-semibold">{section.title}</h3>
                <div className="mt-3 max-w-3xl space-y-3 text-sm leading-relaxed text-muted-foreground">
                  {section.content.split("\n\n").map((paragraph, pi) => {
                    // Handle markdown-style tables
                    if (paragraph.includes("|") && paragraph.includes("---")) {
                      return <MarkdownTable key={pi} content={paragraph} />;
                    }
                    return (
                      <p key={pi} className="whitespace-pre-line">
                        {renderInlineBold(paragraph)}
                      </p>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* Render **bold** text */
function renderInlineBold(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <span key={i} className="font-semibold text-foreground">
          {part.slice(2, -2)}
        </span>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

/* Simple markdown table renderer */
function MarkdownTable({ content }: { content: string }) {
  const lines = content
    .trim()
    .split("\n")
    .filter((l) => !l.match(/^\|[\s-|]+\|$/));
  if (lines.length === 0) return null;

  const parseRow = (line: string) =>
    line
      .split("|")
      .filter((c) => c.trim() !== "")
      .map((c) => c.trim());

  const headers = parseRow(lines[0]);
  const rows = lines.slice(1).map(parseRow);

  return (
    <div className="overflow-x-auto rounded-lg border border-border">
      <table className="w-full text-xs">
        <thead className="bg-muted/50">
          <tr>
            {headers.map((h, i) => (
              <th key={i} className="px-3 py-2 text-left font-semibold text-foreground">
                {renderInlineBold(h)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr key={ri} className="border-t border-border/40">
              {row.map((cell, ci) => (
                <td key={ci} className="px-3 py-2">
                  {renderInlineBold(cell)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
