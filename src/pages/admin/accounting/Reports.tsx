import { useState } from "react";
import { CircleCheck, Download, Printer } from "lucide-react";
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
import { accountGroups, accounts, fmtNGN, ledgerCompany } from "@/data/accounting";
import { cn } from "@/lib/utils";

const sum = (g: string) => accounts.filter((a) => a.group === g).reduce((s, a) => s + a.balance, 0);

const income = sum("income");
const cogs = sum("cogs");
const opex = sum("expense");
const gross = income - cogs;
const net = gross - opex;

const assets = sum("asset");
const liabilities = sum("liability");
const equity = sum("equity");

const cashFlow = {
  operating: [
    { label: "Net income (YTD)", value: 92000000 },
    { label: "Depreciation & amortization", value: 6800000 },
    { label: "Increase in accounts receivable", value: -78000000 },
    { label: "Increase in retainage receivable", value: -24600000 },
    { label: "Increase in accounts payable", value: 21000000 },
    { label: "Increase in accrued wages", value: 3200000 },
  ],
  investing: [
    { label: "Purchase of construction equipment", value: -28000000 },
    { label: "Proceeds from equipment sale", value: 0 },
  ],
  financing: [
    { label: "Owner's draws", value: -18000000 },
    { label: "Proceeds from equipment loan", value: 30000000 },
    { label: "Repayment of credit line", value: 0 },
  ],
};

const cfSubtotal = (rows: { value: number }[]) => rows.reduce((s, r) => s + r.value, 0);
const cfOperating = cfSubtotal(cashFlow.operating);
const cfInvesting = cfSubtotal(cashFlow.investing);
const cfFinancing = cfSubtotal(cashFlow.financing);
const netChange = cfOperating + cfInvesting + cfFinancing;
const beginningCash = 541850000;
const endingCash = beginningCash + netChange;

const tabs = [
  { key: "pl", label: "Profit & Loss" },
  { key: "bs", label: "Balance Sheet" },
  { key: "cf", label: "Cash Flow" },
  { key: "coa", label: "Chart of Accounts" },
] as const;

type TabKey = (typeof tabs)[number]["key"];

function Row({ label, value, bold, indent }: { label: string; value: number; bold?: boolean; indent?: boolean }) {
  return (
    <div className={cn("flex items-center justify-between py-1.5", indent && "pl-6")}>
      <span className={cn("text-sm", bold ? "font-semibold text-foreground" : "text-muted-foreground")}>{label}</span>
      <span
        className={cn(
          "text-sm tabular-nums",
          bold ? "font-bold text-foreground" : "font-medium text-foreground",
          value < 0 && !bold && "text-destructive",
        )}
      >
        {fmtNGN(value)}
      </span>
    </div>
  );
}

function SectionLabel({ children, color }: { children: React.ReactNode; color: string }) {
  return (
    <div className="mt-4 flex items-center justify-between border-b border-border pb-1.5">
      <span className={cn("text-xs font-semibold uppercase tracking-wider", color)}>{children}</span>
      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Total</span>
    </div>
  );
}

function StatementShell({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Card className="border-border/50">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="text-base font-admin">{ledgerCompany.name}</CardTitle>
          <p className="text-xs text-muted-foreground">{title}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Printer className="mr-1 h-4 w-4" /> Print
          </Button>
          <Button variant="outline" size="sm">
            <Download className="mr-1 h-4 w-4" /> Export
          </Button>
        </div>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

export default function Reports() {
  const [tab, setTab] = useState<TabKey>("pl");
  const inBalance = Math.abs(assets - (liabilities + equity)) < 0.01;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-admin font-semibold text-foreground">Reports</h1>
        <p className="text-muted-foreground">Standard financial statements, generated live from the ledger.</p>
      </div>

      <div className="inline-flex flex-wrap rounded-lg border border-border bg-card p-1 shadow-sm">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={cn(
              "rounded-md px-4 py-2 text-sm font-semibold transition-colors",
              tab === t.key ? "bg-foreground text-background" : "text-muted-foreground hover:bg-muted",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "pl" && (
        <StatementShell title="Year to date · January 1 – December 24, 2026 · Cash basis">
          <SectionLabel color="text-emerald-700 dark:text-emerald-400">Income</SectionLabel>
          {accounts.filter((a) => a.group === "income").map((a) => (
            <Row key={a.no} label={a.name} value={a.balance} indent />
          ))}
          <Row label="Total income" value={income} bold />

          <SectionLabel color="text-rose-700 dark:text-rose-400">Cost of Goods Sold</SectionLabel>
          {accounts.filter((a) => a.group === "cogs").map((a) => (
            <Row key={a.no} label={a.name} value={a.balance} indent />
          ))}
          <Row label="Total cost of goods sold" value={cogs} bold />

          <Row label="Gross profit" value={gross} bold />

          <SectionLabel color="text-slate-600 dark:text-slate-400">Operating Expenses</SectionLabel>
          {accounts.filter((a) => a.group === "expense").map((a) => (
            <Row key={a.no} label={a.name} value={a.balance} indent />
          ))}
          <Row label="Total operating expenses" value={opex} bold />

          <div className="mt-4 flex items-center justify-between rounded-lg bg-green-500/10 px-4 py-3">
            <span className="text-sm font-bold text-green-700 dark:text-green-400">Net income</span>
            <span className="text-sm font-bold tabular-nums text-green-700 dark:text-green-400">{fmtNGN(net)}</span>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            Gross margin {((gross / income) * 100).toFixed(1)}% · Net margin {((net / income) * 100).toFixed(1)}%
          </p>
        </StatementShell>
      )}

      {tab === "bs" && (
        <StatementShell title="As of December 24, 2026">
          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <SectionLabel color="text-blue-700 dark:text-blue-400">Assets</SectionLabel>
              {accounts.filter((a) => a.group === "asset").map((a) => (
                <Row key={a.no} label={a.name} value={a.balance} indent />
              ))}
              <Row label="Total assets" value={assets} bold />
            </div>
            <div>
              <SectionLabel color="text-amber-700 dark:text-amber-400">Liabilities</SectionLabel>
              {accounts.filter((a) => a.group === "liability").map((a) => (
                <Row key={a.no} label={a.name} value={a.balance} indent />
              ))}
              <Row label="Total liabilities" value={liabilities} bold />

              <SectionLabel color="text-violet-700 dark:text-violet-400">Equity</SectionLabel>
              {accounts.filter((a) => a.group === "equity").map((a) => (
                <Row key={a.no} label={a.name} value={a.balance} indent />
              ))}
              <Row label="Total equity" value={equity} bold />

              <Row label="Total liabilities & equity" value={liabilities + equity} bold />
            </div>
          </div>
        </StatementShell>
      )}

      {tab === "cf" && (
        <StatementShell title="Year to date · January 1 – December 24, 2026">
          <SectionLabel color="text-emerald-700 dark:text-emerald-400">Operating Activities</SectionLabel>
          {cashFlow.operating.map((r) => (
            <Row key={r.label} label={r.label} value={r.value} indent />
          ))}
          <Row label="Net cash from operating" value={cfOperating} bold />

          <SectionLabel color="text-blue-700 dark:text-blue-400">Investing Activities</SectionLabel>
          {cashFlow.investing.map((r) => (
            <Row key={r.label} label={r.label} value={r.value} indent />
          ))}
          <Row label="Net cash from investing" value={cfInvesting} bold />

          <SectionLabel color="text-violet-700 dark:text-violet-400">Financing Activities</SectionLabel>
          {cashFlow.financing.map((r) => (
            <Row key={r.label} label={r.label} value={r.value} indent />
          ))}
          <Row label="Net cash from financing" value={cfFinancing} bold />

          <div className="mt-4 space-y-1.5 rounded-lg border border-border p-4">
            <Row label="Net change in cash" value={netChange} bold />
            <Row label="Cash at beginning of period" value={beginningCash} />
            <Row label="Cash at end of period" value={endingCash} bold />
          </div>
        </StatementShell>
      )}

      {tab === "coa" && (
        <div className="space-y-5">
          <div
            className={cn(
              "flex flex-col gap-4 rounded-xl border p-5 sm:flex-row sm:items-center sm:justify-between",
              inBalance ? "border-green-500/20 bg-green-500/5" : "border-red-500/20 bg-red-500/5",
            )}
          >
            <div className="flex items-center gap-3">
              <div
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-lg",
                  inBalance ? "bg-green-500/10 text-green-600" : "bg-red-500/10 text-red-600",
                )}
              >
                <CircleCheck size={22} />
              </div>
              <div>
                <p className="font-semibold text-foreground">Books are {inBalance ? "in balance" : "out of balance"}</p>
                <p className="text-sm text-muted-foreground">
                  Assets equal liabilities plus equity — {inBalance ? "your ledger reconciles." : "please review."}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-6 text-center sm:text-right">
              <div>
                <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Assets</p>
                <p className="font-bold text-foreground">{fmtNGN(assets)}</p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Liabilities</p>
                <p className="font-bold text-foreground">{fmtNGN(liabilities)}</p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Equity</p>
                <p className="font-bold text-foreground">{fmtNGN(equity)}</p>
              </div>
            </div>
          </div>

          {accountGroups.map((group) => {
            const rows = accounts.filter((a) => a.group === group.key);
            const subtotal = sum(group.key);
            return (
              <Card key={group.key} className="overflow-hidden border-border/50">
                <CardHeader className="flex flex-row items-center justify-between border-b border-border/50 bg-muted/30 py-3">
                  <CardTitle className={cn("text-sm font-semibold", group.color)}>{group.label}</CardTitle>
                  <span className="text-sm font-semibold text-foreground">{fmtNGN(subtotal)}</span>
                </CardHeader>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Account #</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead className="text-right">Balance</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {rows.map((a) => (
                        <TableRow key={a.no}>
                          <TableCell className="font-mono text-xs text-muted-foreground">{a.no}</TableCell>
                          <TableCell className="font-medium text-foreground">{a.name}</TableCell>
                          <TableCell className="text-muted-foreground">{a.type}</TableCell>
                          <TableCell
                            className={cn(
                              "text-right font-medium",
                              a.balance < 0 ? "text-destructive" : "text-foreground",
                            )}
                          >
                            {fmtNGN(a.balance)}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
