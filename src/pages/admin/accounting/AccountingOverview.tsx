import { Link } from "react-router-dom";
import {
  ArrowDownLeft,
  ArrowRight,
  ArrowUpRight,
  CircleDollarSign,
  FileText,
  ReceiptText,
  Wallet,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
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
import {
  expenseByCategory,
  fmtDateShort,
  fmtNGN,
  invoices,
  kpis,
  ledgerCompany,
  monthlyCashflow,
  projects,
  transactions,
} from "@/data/accounting";

function ChartTooltip({ active, payload, label }: {
  active?: boolean;
  payload?: { dataKey?: string; name?: string; value?: number; color?: string }[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-border bg-card px-3 py-2 shadow-panel">
      <p className="mb-1 text-xs font-semibold text-muted-foreground">{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} className="text-xs font-medium" style={{ color: p.color }}>
          {p.name}: {fmtNGN(p.value || 0)}
        </p>
      ))}
    </div>
  );
}

function ProgressBar({ value }: { value: number }) {
  const tone =
    value === 100 ? "bg-green-500" : value > 60 ? "bg-blue-500" : value > 40 ? "bg-amber-500" : "bg-yellow-400";
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
      <div className={`h-full rounded-full ${tone}`} style={{ width: `${Math.min(value, 100)}%` }} />
    </div>
  );
}

export default function AccountingOverview() {
  const activeProjects = projects.filter((p) => p.status === "inprogress");
  const recent = transactions.slice(0, 6);
  const overdueInvoices = invoices.filter((i) => i.status === "overdue");

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-admin font-semibold text-foreground">Accounting</h1>
          <p className="text-muted-foreground">
            Construction ledger for {ledgerCompany.name} — {ledgerCompany.fiscalYear}.
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-green-500/20 bg-green-500/10 px-3 py-1.5 text-sm font-medium text-green-600">
          <span className="h-2 w-2 rounded-full bg-green-500" />
          Books reconciled through 22 Dec 2026
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Cash on hand"
          value={fmtNGN(kpis.cash)}
          description="vs last month"
          icon={Wallet}
          trend={{ value: 4.2, positive: true }}
        />
        <StatCard
          title="Accounts receivable"
          value={fmtNGN(kpis.receivable)}
          description="vs last month"
          icon={FileText}
          trend={{ value: 6.8, positive: true }}
        />
        <StatCard
          title="Accounts payable"
          value={fmtNGN(kpis.payable)}
          description="vs last month"
          icon={ReceiptText}
          trend={{ value: 2.1, positive: false }}
        />
        <StatCard
          title="Net profit (YTD)"
          value={fmtNGN(kpis.netProfit)}
          description="vs last year"
          icon={CircleDollarSign}
          trend={{ value: 11.3, positive: true }}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="border-border/50 lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-base font-admin">Income vs. expenses</CardTitle>
              <CardDescription>Last 6 months · cash basis</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/admin/accounting/reports">View reports</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyCashflow} margin={{ top: 8, right: 8, left: 8, bottom: 0 }}>
                  <defs>
                    <linearGradient id="gIncome" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#E8A530" stopOpacity={0.28} />
                      <stop offset="100%" stopColor="#E8A530" stopOpacity={0.02} />
                    </linearGradient>
                    <linearGradient id="gExpense" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#1F2430" stopOpacity={0.18} />
                      <stop offset="100%" stopColor="#1F2430" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="month" tick={{ fill: "#64748b", fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis
                    tick={{ fill: "#64748b", fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v: number) => `₦${Math.round(v / 1000000)}m`}
                    width={52}
                  />
                  <Tooltip content={<ChartTooltip />} />
                  <Area type="monotone" dataKey="income" name="Income" stroke="#E8A530" strokeWidth={2} fill="url(#gIncome)" />
                  <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#1F2430" strokeWidth={2} fill="url(#gExpense)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-2 flex items-center gap-5 border-t border-border/50 pt-3">
              <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                <span className="h-2.5 w-2.5 rounded-full bg-[#E8A530]" /> Income
              </span>
              <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                <span className="h-2.5 w-2.5 rounded-full bg-[#1F2430]" /> Expenses
              </span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="text-base font-admin">Expense mix</CardTitle>
            <CardDescription>YTD direct & operating costs</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative mx-auto h-44 w-44">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={expenseByCategory}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={2}
                    stroke="none"
                  >
                    {expenseByCategory.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value: number) => fmtNGN(value)} />
                </PieChart>
              </ResponsiveContainer>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-lg font-bold text-foreground">₦657.8m</span>
                <span className="text-[11px] text-muted-foreground">total spend</span>
              </div>
            </div>
            <ul className="mt-4 space-y-2">
              {expenseByCategory.slice(0, 5).map((c) => (
                <li key={c.name} className="flex items-center gap-2 text-sm">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: c.color }} />
                  <span className="text-muted-foreground">{c.name}</span>
                  <span className="ml-auto font-semibold text-foreground">{fmtNGN(c.value)}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="border-border/50 lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-base font-admin">Recent transactions</CardTitle>
              <CardDescription>Latest activity across your accounts</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/admin/accounting/transactions">
                View all <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Payee</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recent.map((t) => (
                  <TableRow key={t.id}>
                    <TableCell className="whitespace-nowrap text-muted-foreground">{fmtDateShort(t.date)}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`flex h-7 w-7 items-center justify-center rounded-full ${
                            t.type === "in" ? "bg-green-500/10 text-green-600" : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {t.type === "in" ? <ArrowDownLeft size={14} /> : <ArrowUpRight size={14} />}
                        </span>
                        <span className="font-medium text-foreground">{t.payee}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{t.category}</TableCell>
                    <TableCell
                      className={`text-right font-semibold ${t.type === "in" ? "text-green-600" : "text-foreground"}`}
                    >
                      {t.type === "in" ? "+" : "−"}
                      {fmtNGN(t.amount)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="border-border/50">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-base font-admin">Active projects</CardTitle>
                <CardDescription>{activeProjects.length} jobs in progress</CardDescription>
              </div>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/admin/accounting/projects">All</Link>
              </Button>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {activeProjects.map((p) => (
                  <li key={p.id}>
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <span className="truncate text-sm font-medium text-foreground">{p.name}</span>
                      <span className="shrink-0 text-xs font-semibold text-muted-foreground">{p.progress}%</span>
                    </div>
                    <ProgressBar value={p.progress} />
                    <p className="mt-1 text-xs text-muted-foreground">{p.client}</p>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="text-base font-admin">Needs attention</CardTitle>
              <CardDescription>Overdue receivables</CardDescription>
            </CardHeader>
            <CardContent>
              {overdueInvoices.length ? (
                <ul className="space-y-3">
                  {overdueInvoices.map((i) => (
                    <li
                      key={i.id}
                      className="flex items-center justify-between gap-3 rounded-lg border border-red-500/20 bg-red-500/5 px-3 py-2.5"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-foreground">{i.client}</p>
                        <p className="text-xs text-muted-foreground">{i.id}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-red-600">{fmtNGN(i.balance)}</p>
                        <AccountingBadge status={i.status} />
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-muted-foreground">Nothing overdue. Great job! 🎉</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
