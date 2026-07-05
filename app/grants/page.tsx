"use client";

import { Plus, SearchCheck } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { SectionHeader } from "@/components/section-header";
import { Badge, Button, Card, Field, Input, Select, Textarea } from "@/components/ui";
import seedGrants from "@/data/grants.json";
import type { Grant } from "@/lib/types";
import { useLocalData } from "@/lib/use-local-data";

type Analysis = {
  url: string;
  eligibilitySummary: string;
  recommendation: string;
  suggestedCategory: string;
  requiredDocuments: string[];
  strategy: string;
};

const blankGrant = {
  name: "",
  url: "",
  deadline: "",
  fundingAmount: "",
  eligibility: "",
  category: "Grant",
  status: "Researching",
  fitScore: 75
};

export default function GrantsPage() {
  const [grants, setGrants] = useLocalData<Grant[]>("elenii-grants", seedGrants as Grant[]);
  const [form, setForm] = useLocalData<Omit<Grant, "id">>("elenii-grant-form", blankGrant);
  const [url, setUrl] = useLocalData("elenii-analysis-url", "");
  const [analysis, setAnalysis] = useLocalData<Analysis | null>("elenii-analysis", null);

  function addGrant() {
    if (!form.name || !form.deadline) return;
    setGrants((current) => [{ ...form, id: crypto.randomUUID(), fitScore: Number(form.fitScore) }, ...current]);
    setForm(blankGrant);
  }

  function analyze() {
    if (!url) return;
    setAnalysis({
      url,
      eligibilitySummary: "Likely suitable for a disability inclusion, AI for good, education, or social enterprise application. Verify geography, registration, and stage requirements before applying.",
      recommendation: "Apply if the deadline and evidence requirements are manageable.",
      suggestedCategory: "Accessibility innovation / inclusive education",
      requiredDocuments: ["Organization profile", "Pitch deck", "Pilot budget", "Impact evidence", "Partner or reference letters"],
      strategy: "Lead with Elenii Shepherd as an offline-first accessibility ecosystem, cite the verified 2,000+ reach carefully, and distinguish formal partners from mentors and references."
    });
  }

  return (
    <AppShell>
      <SectionHeader title="Grants & Opportunities" description="Track opportunities, deadlines, fit, eligibility, and placeholder AI analysis for grant links." />
      <div className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
        <Card>
          <h2 className="text-lg font-bold text-ink">Pipeline</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="text-xs uppercase text-slate-500">
                <tr className="border-b border-slate-200">
                  <th className="py-3 pr-4">Name</th>
                  <th className="py-3 pr-4">Deadline</th>
                  <th className="py-3 pr-4">Funding</th>
                  <th className="py-3 pr-4">Category</th>
                  <th className="py-3 pr-4">Status</th>
                  <th className="py-3 pr-4">Fit</th>
                </tr>
              </thead>
              <tbody>
                {grants.map((grant) => (
                  <tr key={grant.id} className="border-b border-slate-100 align-top">
                    <td className="py-3 pr-4">
                      <a className="font-bold text-teal underline-offset-4 hover:underline" href={grant.url} target="_blank" rel="noreferrer">
                        {grant.name}
                      </a>
                      <p className="mt-1 max-w-xs text-xs leading-5 text-slate-500">{grant.eligibility}</p>
                    </td>
                    <td className="py-3 pr-4 text-slate-700">{grant.deadline}</td>
                    <td className="py-3 pr-4 text-slate-700">{grant.fundingAmount}</td>
                    <td className="py-3 pr-4"><Badge tone="slate">{grant.category}</Badge></td>
                    <td className="py-3 pr-4"><Badge tone="blue">{grant.status}</Badge></td>
                    <td className="py-3 pr-4 font-bold text-teal">{grant.fitScore}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
        <div className="grid gap-6">
          <Card>
            <h2 className="text-lg font-bold text-ink">Add Grant</h2>
            <div className="mt-4 grid gap-3">
              <Field label="Name"><Input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></Field>
              <Field label="URL"><Input value={form.url} onChange={(event) => setForm({ ...form, url: event.target.value })} /></Field>
              <div className="grid gap-3 md:grid-cols-2">
                <Field label="Deadline"><Input type="date" value={form.deadline} onChange={(event) => setForm({ ...form, deadline: event.target.value })} /></Field>
                <Field label="Funding amount"><Input value={form.fundingAmount} onChange={(event) => setForm({ ...form, fundingAmount: event.target.value })} /></Field>
              </div>
              <Field label="Eligibility"><Textarea value={form.eligibility} onChange={(event) => setForm({ ...form, eligibility: event.target.value })} /></Field>
              <div className="grid gap-3 md:grid-cols-3">
                <Field label="Category"><Input value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })} /></Field>
                <Field label="Status"><Select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })}><option>Researching</option><option>Active</option><option>Drafting</option><option>Submitted</option><option>Skipped</option></Select></Field>
                <Field label="Fit score"><Input type="number" min={0} max={100} value={form.fitScore} onChange={(event) => setForm({ ...form, fitScore: Number(event.target.value) })} /></Field>
              </div>
              <Button type="button" onClick={addGrant}><Plus size={16} aria-hidden />Add grant</Button>
            </div>
          </Card>
          <Card>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-bold text-ink">Grant Link Analyzer</h2>
              <Badge tone="amber">AI analysis placeholder - connect API later</Badge>
            </div>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <Input placeholder="Paste grant URL" value={url} onChange={(event) => setUrl(event.target.value)} />
              <Button type="button" onClick={analyze}><SearchCheck size={16} aria-hidden />Analyze</Button>
            </div>
            {analysis && (
              <div className="mt-4 grid gap-3 text-sm leading-6 text-slate-700">
                <p><strong>URL:</strong> {analysis.url}</p>
                <p><strong>Eligibility summary:</strong> {analysis.eligibilitySummary}</p>
                <p><strong>Recommendation:</strong> {analysis.recommendation}</p>
                <p><strong>Suggested category:</strong> {analysis.suggestedCategory}</p>
                <p><strong>Required documents:</strong> {analysis.requiredDocuments.join(", ")}</p>
                <p><strong>Application strategy:</strong> {analysis.strategy}</p>
              </div>
            )}
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
