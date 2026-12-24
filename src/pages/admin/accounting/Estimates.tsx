import { ClipboardList, Download, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { estimates, fmtDate, fmtNGN } from "@/data/accounting";

export default function Estimates() {
  const openCount = estimates.filter((e) => e.status === "pending" || e.status === "sent").length;
  const won = estimates.filter((e) => e.status === "accepted").reduce((s, e) => s + e.amount, 0);
  const pipeline = estimates.reduce((s, e) => s + e.amount, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-admin font-semibold text-foreground">Estimates</h1>
          <p className="text-muted-foreground">Quotes and proposals that convert into projects with one click.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="mr-1 h-4 w-4" /> Export
          </Button>
          <Button variant="gold" size="sm">
            <Plus className="mr-1 h-4 w-4" /> New estimate
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard title="Open estimates" value={String(openCount)} icon={ClipboardList} />
        <StatCard title="Won this year" value={fmtNGN(won)} icon={ClipboardList} />
        <StatCard title="Pipeline value" value={fmtNGN(pipeline)} icon={ClipboardList} />
      </div>

      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-base font-admin">All estimates</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Estimate</TableHead>
                <TableHead>Client</TableHead>
                <TableHead>Project</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Expires</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {estimates.map((e) => (
                <TableRow key={e.id}>
                  <TableCell className="font-semibold text-primary">{e.id}</TableCell>
                  <TableCell className="font-medium text-foreground">{e.client}</TableCell>
                  <TableCell className="text-muted-foreground">{e.project}</TableCell>
                  <TableCell className="whitespace-nowrap text-muted-foreground">{fmtDate(e.date)}</TableCell>
                  <TableCell className="whitespace-nowrap text-muted-foreground">{fmtDate(e.expiry)}</TableCell>
                  <TableCell className="text-right font-semibold text-foreground">{fmtNGN(e.amount)}</TableCell>
                  <TableCell>
                    <AccountingBadge status={e.status} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
