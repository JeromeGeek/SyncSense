"use client";

import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { DashboardOverview } from "@/components/dashboard-overview";
import { RecordsTable } from "@/components/records-table";
import { RecordDetailSheet } from "@/components/record-detail-sheet";
import { FailureAnalysis } from "@/components/failure-analysis";
import { Recommendations } from "@/components/recommendations";
import { CaseStudy } from "@/components/case-study";
import { Footer } from "@/components/footer";
import { Separator } from "@/components/ui/separator";
import type { SyncRecord } from "@/lib/data";

export default function Home() {
  const [selectedRecord, setSelectedRecord] = useState<SyncRecord | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);

  function handleSelectRecord(record: SyncRecord) {
    setSelectedRecord(record);
    setSheetOpen(true);
  }

  function handleCloseSheet() {
    setSheetOpen(false);
    setTimeout(() => setSelectedRecord(null), 300);
  }

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <DashboardOverview />
        <Separator className="mx-auto max-w-5xl" />
        <RecordsTable onSelectRecord={handleSelectRecord} />
        <Separator className="mx-auto max-w-5xl" />
        <FailureAnalysis />
        <Separator className="mx-auto max-w-5xl" />
        <Recommendations />
        <Separator className="mx-auto max-w-5xl" />
        <CaseStudy />
      </main>
      <Footer />

      <RecordDetailSheet
        record={selectedRecord}
        open={sheetOpen}
        onClose={handleCloseSheet}
      />
    </>
  );
}
