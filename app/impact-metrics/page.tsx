"use client";

import { AlertTriangle } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { SectionHeader } from "@/components/section-header";
import { Badge, Card } from "@/components/ui";
import seedMetrics from "@/data/metrics.json";
import type { Metric } from "@/lib/types";
import { useLocalData } from "@/lib/use-local-data";

export default function ImpactMetricsPage() {
  const [metrics] = useLocalData<Metric[]>("elenii-metrics", seedMetrics as Metric[]);

  return (
    <AppShell>
      <SectionHeader title="Impact Metrics" description="Official reach, evidence status, and measurement fields for proposal-safe impact claims." />
      <div className="mb-6 flex items-start gap-3 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm font-semibold text-amber-900">
        <AlertTriangle className="mt-0.5 shrink-0" size={18} aria-hidden />
        Only use verified official metrics.
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {metrics.map((metric) => (
          <Card key={metric.id}>
            <p className="text-sm font-semibold text-slate-500">{metric.label}</p>
            <p className="mt-3 text-2xl font-bold text-ink">{metric.value}</p>
            <div className="mt-4"><Badge tone={metric.status.includes("verified") ? "green" : "amber"}>{metric.status}</Badge></div>
          </Card>
        ))}
      </div>
    </AppShell>
  );
}
