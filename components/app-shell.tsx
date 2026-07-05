"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import {
  BarChart3,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  FileArchive,
  FileText,
  Handshake,
  Home,
  Lightbulb,
  Settings,
  Sparkles
} from "lucide-react";

const nav = [
  { href: "/", label: "Dashboard", icon: Home },
  { href: "/knowledge-base", label: "Knowledge Base", icon: BookOpen },
  { href: "/official-dossier", label: "Official Dossier", icon: Building2 },
  { href: "/grants", label: "Grants", icon: BriefcaseBusiness },
  { href: "/application-builder", label: "Applications", icon: FileText },
  { href: "/partnerships", label: "Partnerships", icon: Handshake },
  { href: "/impact-metrics", label: "Impact Metrics", icon: BarChart3 },
  { href: "/evidence-vault", label: "Evidence Vault", icon: FileArchive },
  { href: "/research-workspace", label: "Research", icon: Lightbulb },
  { href: "/settings", label: "Settings", icon: Settings }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-mist">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-slate-200 bg-white lg:block">
        <div className="flex h-full flex-col">
          <div className="border-b border-slate-200 p-6">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-lg bg-teal text-white">
                <Sparkles size={22} aria-hidden />
              </div>
              <div>
                <p className="text-lg font-bold text-ink">Elenii OS</p>
                <p className="text-xs font-medium text-slate-500">Project Elenii LTD</p>
              </div>
            </div>
          </div>
          <nav className="grid gap-1 p-3">
            {nav.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={clsx(
                    "flex min-h-11 items-center gap-3 rounded-md px-3 text-sm font-semibold transition",
                    active ? "bg-teal text-white" : "text-slate-700 hover:bg-slate-100"
                  )}
                >
                  <Icon size={18} aria-hidden />
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-auto border-t border-slate-200 p-4 text-xs leading-5 text-slate-500">
            AI drafting, evidence, opportunities, and institutional memory in one focused workspace.
          </div>
        </div>
      </aside>
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
        <div className="mb-3 flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-lg bg-teal text-white">
            <Sparkles size={20} aria-hidden />
          </div>
          <div>
            <p className="font-bold text-ink">Elenii OS</p>
            <p className="text-xs text-slate-500">Project Elenii LTD</p>
          </div>
        </div>
        <nav className="flex gap-2 overflow-x-auto pb-1">
          {nav.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={clsx(
                  "inline-flex min-h-10 shrink-0 items-center gap-2 rounded-md px-3 text-sm font-semibold",
                  active ? "bg-teal text-white" : "bg-slate-100 text-slate-700"
                )}
              >
                <Icon size={16} aria-hidden />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </header>
      <main className="px-4 py-6 lg:ml-72 lg:px-8 lg:py-8">{children}</main>
    </div>
  );
}
