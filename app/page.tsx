import { AppShell } from "@/components/app-shell";
import { Badge, Card } from "@/components/ui";
import { SectionHeader } from "@/components/section-header";
import grants from "@/data/grants.json";
import contacts from "@/data/contacts.json";
import metrics from "@/data/metrics.json";
import evidence from "@/data/evidence.json";
import type { Contact, EvidenceItem, Grant, Metric } from "@/lib/types";

const grantData = grants as Grant[];
const contactData = contacts as Contact[];
const metricData = metrics as Metric[];
const evidenceData = evidence as EvidenceItem[];

export default function DashboardPage() {
  const activeGrants = grantData.filter((grant) => ["Active", "Drafting", "Researching"].includes(grant.status));
  const partners = contactData.filter((contact) => contact.relationshipType === "partner");
  const nextDeadlines = [...grantData].sort((a, b) => a.deadline.localeCompare(b.deadline)).slice(0, 4);

  return (
    <AppShell>
      <SectionHeader
        title="Dashboard"
        description="A live command center for grants, evidence, institutional facts, partners, and proposal readiness."
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card>
          <p className="text-sm font-semibold text-slate-500">Active Grants</p>
          <p className="mt-3 text-3xl font-bold text-ink">{activeGrants.length}</p>
          <p className="mt-1 text-sm text-slate-600">Drafting, researching, or active opportunities</p>
        </Card>
        <Card>
          <p className="text-sm font-semibold text-slate-500">Next Deadline</p>
          <p className="mt-3 text-2xl font-bold text-ink">{nextDeadlines[0]?.deadline}</p>
          <p className="mt-1 text-sm text-slate-600">{nextDeadlines[0]?.name}</p>
        </Card>
        <Card>
          <p className="text-sm font-semibold text-slate-500">Partners</p>
          <p className="mt-3 text-3xl font-bold text-ink">{partners.length}</p>
          <p className="mt-1 text-sm text-slate-600">Mentors and references are tracked separately</p>
        </Card>
        <Card>
          <p className="text-sm font-semibold text-slate-500">Official Reach</p>
          <p className="mt-3 text-3xl font-bold text-ink">{metricData[0]?.value}</p>
          <p className="mt-1 text-sm text-slate-600">Verified people with visual impairments reached</p>
        </Card>
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <Card>
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-ink">Grant Pipeline</h2>
            <Badge tone="green">Funding status: active search</Badge>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="text-xs uppercase text-slate-500">
                <tr className="border-b border-slate-200">
                  <th className="py-3 pr-4">Opportunity</th>
                  <th className="py-3 pr-4">Deadline</th>
                  <th className="py-3 pr-4">Category</th>
                  <th className="py-3 pr-4">Status</th>
                  <th className="py-3 pr-4">Fit</th>
                </tr>
              </thead>
              <tbody>
                {grantData.map((grant) => (
                  <tr key={grant.id} className="border-b border-slate-100">
                    <td className="py-3 pr-4 font-semibold text-ink">{grant.name}</td>
                    <td className="py-3 pr-4 text-slate-600">{grant.deadline}</td>
                    <td className="py-3 pr-4 text-slate-600">{grant.category}</td>
                    <td className="py-3 pr-4"><Badge tone="blue">{grant.status}</Badge></td>
                    <td className="py-3 pr-4 font-bold text-teal">{grant.fitScore}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
        <Card>
          <h2 className="text-lg font-bold text-ink">Pending Tasks</h2>
          <div className="mt-4 grid gap-3">
            {[
              "Attach evidence for the 2,000+ reach claim",
              "Finalize FID Stage 1 pilot budget",
              "Confirm partner/reference wording before submission",
              "Prepare WISE Prize education narrative",
              `Review ${evidenceData.filter((item) => item.status !== "Available").length} evidence vault items`
            ].map((task) => (
              <div key={task} className="rounded-md border border-slate-200 bg-slate-50 p-3 text-sm font-medium text-slate-700">
                {task}
              </div>
            ))}
          </div>
        </Card>
      </div>
      <Card className="mt-6">
        <h2 className="text-lg font-bold text-ink">Recent Activity</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {[
            "Seeded official dossier narratives",
            "Created placeholder AI grant analyzer",
            "Separated partners from mentors and references",
            "Loaded research workspace ideas"
          ].map((activity) => (
            <div key={activity} className="rounded-md border border-slate-200 p-3 text-sm text-slate-700">{activity}</div>
          ))}
        </div>
      </Card>
    </AppShell>
  );
}
