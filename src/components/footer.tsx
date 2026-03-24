"use client";

import { Layers } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-muted/20">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-emerald-500" />
            <span className="text-sm font-bold">SyncSense</span>
          </div>
          <p className="text-xs text-muted-foreground">
            Made by Amanda
          </p>
        </div>
      </div>
    </footer>
  );
}
