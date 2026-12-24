import { Calendar, HardHat, MapPin, Plus, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatCard } from "@/components/admin/accounting/StatCard";
import { AccountingBadge } from "@/components/admin/accounting/AccountingBadge";
import { fmtDate, fmtNGN, projects } from "@/data/accounting";

function ProgressBar({ value }: { value: number }) {
  const tone =
    value === 100 ? "bg-green-500" : value > 60 ? "bg-blue-500" : value > 40 ? "bg-amber-500" : "bg-yellow-400";
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
      <div className={`h-full rounded-full ${tone}`} style={{ width: `${Math.min(value, 100)}%` }} />
    </div>
  );
}

export default function Projects() {
  const active = projects.filter((p) => p.status === "inprogress").length;
  const totalContract = projects.reduce((s, p) => s + p.contract, 0);
  const totalBudget = projects.reduce((s, p) => s + p.budget, 0);
  const totalActual = projects.reduce((s, p) => s + p.actual, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-admin font-semibold text-foreground">Projects</h1>
          <p className="text-muted-foreground">Job costing across every project — budget vs. actual at a glance.</p>
        </div>
        <Button variant="gold" size="sm">
          <Plus className="mr-1 h-4 w-4" /> New project
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Active projects" value={String(active)} icon={HardHat} />
        <StatCard title="Contract value" value={fmtNGN(totalContract)} icon={HardHat} />
        <StatCard title="Budgeted cost" value={fmtNGN(totalBudget)} icon={HardHat} />
        <StatCard title="Cost to date" value={fmtNGN(totalActual)} icon={HardHat} />
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {projects.map((p) => {
          const costPct = p.budget ? Math.round((p.actual / p.budget) * 100) : 0;
          const over = costPct > 100;
          return (
            <Card key={p.id} className="border-border/50">
              <CardHeader className="flex flex-row items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-accent">
                    <HardHat size={20} />
                  </div>
                  <div>
                    <CardTitle className="text-base font-admin">{p.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{p.client}</p>
                  </div>
                </div>
                <AccountingBadge status={p.status} />
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-3 rounded-lg bg-muted/40 p-3 text-center">
                  <div>
                    <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Contract</p>
                    <p className="mt-0.5 text-sm font-bold text-foreground">{fmtNGN(p.contract)}</p>
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Budget</p>
                    <p className="mt-0.5 text-sm font-bold text-foreground">{fmtNGN(p.budget)}</p>
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Actual</p>
                    <p className={`mt-0.5 text-sm font-bold ${over ? "text-destructive" : "text-foreground"}`}>
                      {fmtNGN(p.actual)}
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="mb-1.5 flex items-center justify-between text-xs">
                    <span className="font-medium text-muted-foreground">Completion</span>
                    <span className="font-semibold text-foreground">{p.progress}%</span>
                  </div>
                  <ProgressBar value={p.progress} />
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-border/50 pt-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <User size={13} /> {p.manager}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin size={13} /> {p.type}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Calendar size={13} /> {fmtDate(p.start)} – {fmtDate(p.end)}
                  </span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
