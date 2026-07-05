"use client";

import { Upload } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { SectionHeader } from "@/components/section-header";
import { Badge, Button, Card, Field, Input, Select, Textarea } from "@/components/ui";
import seedEvidence from "@/data/evidence.json";
import type { EvidenceItem } from "@/lib/types";
import { useLocalData } from "@/lib/use-local-data";

export default function EvidenceVaultPage() {
  const [items, setItems] = useLocalData<EvidenceItem[]>("elenii-evidence", seedEvidence as EvidenceItem[]);
  const [form, setForm] = useLocalData<Omit<EvidenceItem, "id">>("elenii-evidence-form", { title: "", type: "Certificate", status: "Needed", notes: "" });

  function addItem() {
    if (!form.title) return;
    setItems((current) => [{ ...form, id: crypto.randomUUID() }, ...current]);
    setForm({ title: "", type: "Certificate", status: "Needed", notes: "" });
  }

  return (
    <AppShell>
      <SectionHeader title="Evidence Vault" description="Manual evidence registry for certificates, confirmations, partner letters, photos, budgets, decks, and reports. Upload UI is staged for the next version." />
      <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <Card>
          <h2 className="text-lg font-bold text-ink">Add Evidence Record</h2>
          <div className="mt-4 grid gap-3">
            <Field label="Title"><Input value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} /></Field>
            <Field label="Type"><Select value={form.type} onChange={(event) => setForm({ ...form, type: event.target.value })}><option>Certificate</option><option>Grant confirmation</option><option>Partner letter</option><option>Pitch deck</option><option>Budget</option><option>Photos</option><option>Report</option></Select></Field>
            <Field label="Status"><Input value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })} /></Field>
            <Field label="Notes"><Textarea value={form.notes} onChange={(event) => setForm({ ...form, notes: event.target.value })} /></Field>
            <Button type="button" variant="secondary" disabled><Upload size={16} aria-hidden />Upload file coming soon</Button>
            <Button type="button" onClick={addItem}>Save evidence record</Button>
          </div>
        </Card>
        <div className="grid gap-4">
          {items.map((item) => (
            <Card key={item.id}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-ink">{item.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.notes}</p>
                </div>
                <div className="flex gap-2"><Badge>{item.type}</Badge><Badge tone={item.status === "Available" ? "green" : "amber"}>{item.status}</Badge></div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
