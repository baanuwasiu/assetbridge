import { useState } from "react";
import { Download, Plus, ReceiptText, Search } from "lucide-react";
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
import { bills, fmtDate, fmtNGN } from "@/data/accounting";
import { cn } from "@/lib/utils";

const filters = ["all", "open", "paid", "overdue"] as const;

export default function Bills() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<(typeof filters)[number]>("all");

  const open = bills.filter((b) => b.status === "open").reduce((s, b) => s + b.amount, 0);
  const overdue = bills.filter((b) => b.status === "overdue").reduce((s, b) => s + b.amount, 0);
  const paid = bills.filter((b) => b.status === "paid").reduce((s, b) => s + b.amount, 0);

  const filtered = bills.filter((b) => {
    const q = query.toLowerCase();
    const matchesQuery =
      !q || b.vendor.toLowerCase().includes(q) || b.project.toLowerCase().includes(q) || b.id.toLowerCase().includes(q);
    const matchesStatus = status === "all" || b.status === status;
    return matchesQuery && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-admin font-semibold text-foreground">Bills</h1>
          <p className="text-muted-foreground">Track subcontractor invoices and supplier bills, with retention held back.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="mr-1 h-4 w-4" /> Export
          </Button>
          <Button variant="gold" size="sm">
            <Plus className="mr-1 h-4 w-4" /> New bill
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard title="Open bills" value={fmtNGN(open)} icon={ReceiptText} />
        <StatCard title="Overdue" value={fmtNGN(overdue)} icon={ReceiptText} />
        <StatCard title="Paid (recent)" value={fmtNGN(paid)} icon={ReceiptText} />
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
                placeholder="Search bills…"
                className="h-9 w-full pl-8 sm:w-64"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Bill</TableHead>
                <TableHead>Vendor</TableHead>
                <TableHead>Project</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Due</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((b) => (
                <TableRow key={b.id}>
                  <TableCell className="font-semibold text-primary">{b.id}</TableCell>
                  <TableCell className="font-medium text-foreground">{b.vendor}</TableCell>
                  <TableCell className="text-muted-foreground">{b.project}</TableCell>
                  <TableCell className="whitespace-nowrap text-muted-foreground">{fmtDate(b.date)}</TableCell>
                  <TableCell className="whitespace-nowrap text-muted-foreground">{fmtDate(b.due)}</TableCell>
                  <TableCell className="text-muted-foreground">{b.category}</TableCell>
                  <TableCell className="text-right font-semibold text-foreground">{fmtNGN(b.amount)}</TableCell>
                  <TableCell>
                    <AccountingBadge status={b.status} />
                  </TableCell>
                </TableRow>
              ))}
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell colSpan={8} className="py-10 text-center text-muted-foreground">
                    No bills match your filters.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
