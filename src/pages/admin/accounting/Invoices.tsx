import { useState } from "react";
import { Download, FileText, Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { StatCard } from "@/components/admin/accounting/StatCard";
import { AccountingBadge } from "@/components/admin/accounting/AccountingBadge";
import { fmtDate, fmtNGN, invoices } from "@/data/accounting";
import { cn } from "@/lib/utils";

const filters = ["all", "sent", "paid", "overdue"] as const;

export default function Invoices() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<(typeof filters)[number]>("all");

  const outstanding = invoices.filter((i) => i.status !== "paid").reduce((s, i) => s + i.balance, 0);
  const overdue = invoices.filter((i) => i.status === "overdue").reduce((s, i) => s + i.balance, 0);
  const collected = invoices.filter((i) => i.status === "paid").reduce((s, i) => s + i.amount, 0);

  const filtered = invoices.filter((i) => {
    const q = query.toLowerCase();
    const matchesQuery =
      !q || i.client.toLowerCase().includes(q) || i.project.toLowerCase().includes(q) || i.id.toLowerCase().includes(q);
    const matchesStatus = status === "all" || i.status === status;
    return matchesQuery && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-admin font-semibold text-foreground">Invoices</h1>
          <p className="text-muted-foreground">Progress billing with retention held until job completion.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="mr-1 h-4 w-4" /> Export
          </Button>
          <Button variant="gold" size="sm">
            <Plus className="mr-1 h-4 w-4" /> New invoice
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard title="Total outstanding" value={fmtNGN(outstanding)} icon={FileText} />
        <StatCard title="Overdue" value={fmtNGN(overdue)} icon={FileText} />
        <StatCard title="Collected (recent)" value={fmtNGN(collected)} icon={FileText} />
      </div>

      <Card className="border-border/50">
        <CardHeader className="gap-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-1.5">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setStatus(f)}
                  className={cn(
                    "rounded-full px-3 py-1.5 text-xs font-semibold capitalize transition-colors",
                    status === f ? "bg-foreground text-background" : "text-muted-foreground hover:bg-muted",
                  )}
                >
                  {f}
                </button>
              ))}
            </div>
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search invoices…"
                className="h-9 w-full pl-8 sm:w-64"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice</TableHead>
                <TableHead>Client</TableHead>
                <TableHead>Project</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Due</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="text-right">Retainage</TableHead>
                <TableHead className="text-right">Balance</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((i) => (
                <TableRow key={i.id}>
                  <TableCell className="font-semibold text-primary">{i.id}</TableCell>
                  <TableCell className="font-medium text-foreground">{i.client}</TableCell>
                  <TableCell className="text-muted-foreground">{i.project}</TableCell>
                  <TableCell className="whitespace-nowrap text-muted-foreground">{fmtDate(i.date)}</TableCell>
                  <TableCell className="whitespace-nowrap text-muted-foreground">{fmtDate(i.due)}</TableCell>
                  <TableCell className="text-right font-medium text-foreground">{fmtNGN(i.amount)}</TableCell>
                  <TableCell className="text-right text-muted-foreground">{fmtNGN(i.retainage)}</TableCell>
                  <TableCell className="text-right font-semibold text-foreground">{fmtNGN(i.balance)}</TableCell>
                  <TableCell>
                    <AccountingBadge status={i.status} />
                  </TableCell>
                </TableRow>
              ))}
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell colSpan={9} className="py-10 text-center text-muted-foreground">
                    No invoices match your filters.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
        <p className="border-t border-border/50 px-6 py-3 text-xs text-muted-foreground">
          Retainage of 10% is held on each progress draw and released at substantial completion.
        </p>
      </Card>
    </div>
  );
}
