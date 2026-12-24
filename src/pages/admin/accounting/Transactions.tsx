import { useState } from "react";
import { ArrowDownLeft, ArrowUpRight, Download, Filter, Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { fmtDate, fmtNGN, transactions } from "@/data/accounting";

const bankAccounts = [
  { name: "Business Checking", number: "•••• 4812", balance: 426250000, type: "Checking" },
  { name: "Operating Savings", number: "•••• 9024", balance: 120000000, type: "Savings" },
  { name: "Company Credit Card", number: "•••• 1128", balance: -3600000, type: "Credit Card" },
];

export default function Transactions() {
  const [query, setQuery] = useState("");
  const [account, setAccount] = useState("all");
  const [type, setType] = useState("all");

  const filtered = transactions.filter((t) => {
    const q = query.toLowerCase();
    const matchesQuery =
      !q ||
      t.payee.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q) ||
      t.ref.toLowerCase().includes(q);
    const matchesAccount = account === "all" || t.account === account;
    const matchesType = type === "all" || t.type === type;
    return matchesQuery && matchesAccount && matchesType;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-admin font-semibold text-foreground">Transactions</h1>
          <p className="text-muted-foreground">Review and reconcile money moving in and out of the business.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="mr-1 h-4 w-4" /> Export
          </Button>
          <Button variant="gold" size="sm">
            <Plus className="mr-1 h-4 w-4" /> New transaction
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {bankAccounts.map((a) => (
          <Card key={a.name} className="relative overflow-hidden border-border/50">
            <div className="absolute right-0 top-0 h-24 w-24 translate-x-8 -translate-y-8 rounded-full bg-accent/10" />
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{a.name}</CardTitle>
              <CardDescription>
                {a.type} · {a.number}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className={`text-2xl font-admin font-semibold ${a.balance < 0 ? "text-destructive" : "text-foreground"}`}>
                {fmtNGN(a.balance)}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">Current balance</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-border/50">
        <CardHeader className="gap-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle className="text-base font-admin">Transaction register</CardTitle>
              <CardDescription>{filtered.length} transactions shown</CardDescription>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search…"
                  className="h-9 w-44 pl-8"
                />
              </div>
              <Select value={account} onValueChange={setAccount}>
                <SelectTrigger className="h-9 w-44">
                  <SelectValue placeholder="All accounts" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All accounts</SelectItem>
                  <SelectItem value="Business Checking">Business Checking</SelectItem>
                  <SelectItem value="Operating Savings">Operating Savings</SelectItem>
                  <SelectItem value="Company Credit Card">Company Credit Card</SelectItem>
                </SelectContent>
              </Select>
              <Select value={type} onValueChange={setType}>
                <SelectTrigger className="h-9 w-36">
                  <SelectValue placeholder="All types" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All types</SelectItem>
                  <SelectItem value="in">Money in</SelectItem>
                  <SelectItem value="out">Money out</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="icon" className="h-9 w-9">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Payee</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Account</TableHead>
                <TableHead>Ref</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((t) => (
                <TableRow key={t.id}>
                  <TableCell className="whitespace-nowrap text-muted-foreground">{fmtDate(t.date)}</TableCell>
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
                  <TableCell className="text-muted-foreground">{t.account}</TableCell>
                  <TableCell className="font-mono text-xs text-muted-foreground">{t.ref}</TableCell>
                  <TableCell
                    className={`text-right font-semibold ${t.type === "in" ? "text-green-600" : "text-foreground"}`}
                  >
                    {t.type === "in" ? "+" : "−"}
                    {fmtNGN(t.amount)}
                  </TableCell>
                </TableRow>
              ))}
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="py-10 text-center text-muted-foreground">
                    No transactions match your filters.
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
