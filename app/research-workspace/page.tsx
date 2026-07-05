"use client";

import { AppShell } from "@/components/app-shell";
import { SectionHeader } from "@/components/section-header";
import { Badge, Card, Field, Input, Select, Textarea, Button } from "@/components/ui";
import seedResearch from "@/data/research.json";
import type { ResearchIdea } from "@/lib/types";
import { useLocalData } from "@/lib/use-local-data";

export default function ResearchWorkspacePage() {
  const [ideas, setIdeas] = useLocalData<ResearchIdea[]>("elenii-research", seedResearch as ResearchIdea[]);
  const [form, setForm] = useLocalData<Omit<ResearchIdea, "id">>("elenii-research-form", { title: "", abstract: "", status: "Idea", venue: "" });

  function addIdea() {
    if (!form.title) return;
    setIdeas((current) => [{ ...form, id: crypto.randomUUID() }, ...current]);
    setForm({ title: "", abstract: "", status: "Idea", venue: "" });
  }

  return (
    <AppShell>
      <SectionHeader title="Research Workspace" description="Shape research ideas that support evidence, policy, inclusive education, offline AI, and entrepreneurship narratives." />
      <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <Card>
          <h2 className="text-lg font-bold text-ink">New Research Idea</h2>
          <div className="mt-4 grid gap-3">
            <Field label="Title"><Input value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} /></Field>
            <Field label="Abstract"><Textarea value={form.abstract} onChange={(event) => setForm({ ...form, abstract: event.target.value })} /></Field>
            <Field label="Status"><Select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })}><option>Idea</option><option>Outline</option><option>Concept note</option><option>Drafting</option><option>Submitted</option></Select></Field>
            <Field label="Potential journal/conference"><Input value={form.venue} onChange={(event) => setForm({ ...form, venue: event.target.value })} /></Field>
            <Button type="button" onClick={addIdea}>Save idea</Button>
          </div>
        </Card>
        <div className="grid gap-4">
          {ideas.map((idea) => (
            <Card key={idea.id}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h2 className="text-lg font-bold text-ink">{idea.title}</h2>
                <Badge tone="blue">{idea.status}</Badge>
              </div>
              <p className="mt-3 text-sm leading-7 text-slate-700">{idea.abstract}</p>
              <p className="mt-4 text-sm font-semibold text-slate-600">Potential venue: {idea.venue}</p>
            </Card>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
