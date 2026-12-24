// ---------------------------------------------------------------------------
// Accounting module — illustrative mock data for the AssetBridge construction
// ledger. All figures are sample Naira values; nothing is saved, edited or
// deleted. This module is intentionally backend-free for the demonstration.
// ---------------------------------------------------------------------------

import { formatCurrency } from "@/lib/utils";
import type {
  Account,
  AccountGroup,
  Bill,
  Customer,
  Estimate,
  ExpenseSlice,
  Invoice,
  MonthlyPoint,
  Project,
  Transaction,
  Vendor,
} from "@/types/accounting";

export const ledgerCompany = {
  name: "AssetBridge Construction",
  division: "Development & Construction Division",
  fiscalYear: "FY 2026",
};

// ------------------------------------------------------------ Helpers

export function fmtNGN(amount: number, showDecimal = false): string {
  return formatCurrency(amount, "NGN", { showDecimal });
}

export function fmtDate(iso: string): string {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export function fmtDateShort(iso: string): string {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

// ------------------------------------------------------------ Accounts

export const accounts: Account[] = [
  // Assets
  { no: "1000", name: "Business Checking", type: "Bank", group: "asset", balance: 426250000 },
  { no: "1010", name: "Operating Savings", type: "Bank", group: "asset", balance: 120000000 },
  { no: "1100", name: "Accounts Receivable", type: "Accounts Receivable", group: "asset", balance: 312800000 },
  { no: "1110", name: "Retainage Receivable", type: "Other Current Asset", group: "asset", balance: 24600000 },
  { no: "1200", name: "Undeposited Funds", type: "Other Current Asset", group: "asset", balance: 8400000 },
  { no: "1300", name: "Materials Inventory", type: "Other Current Asset", group: "asset", balance: 22500000 },
  { no: "1500", name: "Construction Equipment", type: "Fixed Asset", group: "asset", balance: 95000000 },
  { no: "1510", name: "Accumulated Depreciation", type: "Fixed Asset", group: "asset", balance: -22500000 },
  { no: "1600", name: "Prepaid Insurance", type: "Other Current Asset", group: "asset", balance: 6200000 },

  // Liabilities
  { no: "2000", name: "Accounts Payable", type: "Accounts Payable", group: "liability", balance: 98450000 },
  { no: "2010", name: "Retainage Payable", type: "Other Current Liability", group: "liability", balance: 13800000 },
  { no: "2100", name: "Accrued Wages", type: "Other Current Liability", group: "liability", balance: 9200000 },
  { no: "2200", name: "Company Credit Card", type: "Credit Card", group: "liability", balance: 3600000 },
  { no: "2500", name: "Equipment Loan", type: "Long Term Liability", group: "liability", balance: 46000000 },

  // Equity
  { no: "3000", name: "Owner's Equity", type: "Equity", group: "equity", balance: 200000000 },
  { no: "3100", name: "Retained Earnings", type: "Equity", group: "equity", balance: 548200000 },
  { no: "3200", name: "Owner's Draws", type: "Equity", group: "equity", balance: -18000000 },
  { no: "3300", name: "Net Income (YTD)", type: "Equity", group: "equity", balance: 92000000 },

  // Income
  { no: "4000", name: "Construction Revenue", type: "Income", group: "income", balance: 686000000 },
  { no: "4100", name: "Change Order Revenue", type: "Income", group: "income", balance: 38000000 },
  { no: "4200", name: "Service & Maintenance", type: "Income", group: "income", balance: 21000000 },
  { no: "4300", name: "Equipment Rental Income", type: "Income", group: "income", balance: 4800000 },

  // Cost of goods sold (direct job costs)
  { no: "5000", name: "Direct Materials", type: "Cost of Goods Sold", group: "cogs", balance: 176000000 },
  { no: "5100", name: "Subcontractor Costs", type: "Cost of Goods Sold", group: "cogs", balance: 232000000 },
  { no: "5200", name: "Direct Labour", type: "Cost of Goods Sold", group: "cogs", balance: 118000000 },
  { no: "5300", name: "Equipment Rental", type: "Cost of Goods Sold", group: "cogs", balance: 18000000 },

  // Operating expenses
  { no: "6000", name: "Office Rent", type: "Expense", group: "expense", balance: 12000000 },
  { no: "6100", name: "Administrative Salaries", type: "Expense", group: "expense", balance: 52000000 },
  { no: "6200", name: "Insurance", type: "Expense", group: "expense", balance: 14000000 },
  { no: "6300", name: "Fuel & Vehicles", type: "Expense", group: "expense", balance: 9500000 },
  { no: "6400", name: "Utilities", type: "Expense", group: "expense", balance: 3200000 },
  { no: "6500", name: "Marketing", type: "Expense", group: "expense", balance: 5500000 },
  { no: "6600", name: "Professional Fees", type: "Expense", group: "expense", balance: 8400000 },
  { no: "6700", name: "Software & Subscriptions", type: "Expense", group: "expense", balance: 2400000 },
  { no: "6800", name: "Depreciation", type: "Expense", group: "expense", balance: 6800000 },
];

export interface AccountGroupMeta {
  key: AccountGroup;
  label: string;
  color: string;
}

export const accountGroups: AccountGroupMeta[] = [
  { key: "asset", label: "Assets", color: "text-blue-700 dark:text-blue-400" },
  { key: "liability", label: "Liabilities", color: "text-amber-700 dark:text-amber-400" },
  { key: "equity", label: "Equity", color: "text-violet-700 dark:text-violet-400" },
  { key: "income", label: "Income", color: "text-emerald-700 dark:text-emerald-400" },
  { key: "cogs", label: "Cost of Goods Sold", color: "text-rose-700 dark:text-rose-400" },
  { key: "expense", label: "Operating Expenses", color: "text-slate-600 dark:text-slate-400" },
];

// ------------------------------------------------------------ Transactions

export const transactions: Transaction[] = [
  { id: "T-4891", date: "2026-12-19", payee: "Rockview Estates", category: "Construction Revenue", account: "Business Checking", type: "in", amount: 38400000, ref: "INV-2026-052" },
  { id: "T-4890", date: "2026-12-18", payee: "BuildRight Materials", category: "Direct Materials", account: "Business Checking", type: "out", amount: 8250000, ref: "BILL-2214" },
  { id: "T-4889", date: "2026-12-17", payee: "Lagos Electrical Co.", category: "Subcontractor Costs", account: "Business Checking", type: "out", amount: 11900000, ref: "BILL-2212" },
  { id: "T-4888", date: "2026-12-16", payee: "Payroll — Site Crew", category: "Direct Labour", account: "Business Checking", type: "out", amount: 14200000, ref: "PAY-1216" },
  { id: "T-4887", date: "2026-12-15", payee: "Lakeview Residences", category: "Construction Revenue", account: "Business Checking", type: "in", amount: 52600000, ref: "INV-2026-055" },
  { id: "T-4886", date: "2026-12-13", payee: "Bello & Sons Concrete", category: "Subcontractor Costs", account: "Business Checking", type: "out", amount: 16400000, ref: "BILL-2208" },
  { id: "T-4885", date: "2026-12-11", payee: "Asokoro Heights Ltd", category: "Construction Revenue", account: "Business Checking", type: "in", amount: 28100000, ref: "INV-2026-051" },
  { id: "T-4884", date: "2026-12-10", payee: "IronMasters Ltd", category: "Direct Materials", account: "Company Credit Card", type: "out", amount: 2150000, ref: "CARD-0921" },
  { id: "T-4883", date: "2026-12-08", payee: "Abuja Power & Gas", category: "Utilities", account: "Business Checking", type: "out", amount: 620000, ref: "AUTO" },
  { id: "T-4882", date: "2026-12-06", payee: "SolidFrame Carpentry", category: "Subcontractor Costs", account: "Business Checking", type: "out", amount: 9800000, ref: "BILL-2205" },
  { id: "T-4881", date: "2026-12-05", payee: "Wuse Developments", category: "Construction Revenue", account: "Business Checking", type: "in", amount: 16300000, ref: "INV-2026-050" },
  { id: "T-4880", date: "2026-12-04", payee: "Abuja Plumbing Works", category: "Subcontractor Costs", account: "Business Checking", type: "out", amount: 6900000, ref: "BILL-2203" },
  { id: "T-4879", date: "2026-12-02", payee: "Fuel — Site Trucks", category: "Fuel & Vehicles", account: "Company Credit Card", type: "out", amount: 740000, ref: "CARD-0907" },
  { id: "T-4878", date: "2026-12-01", payee: "Gwarinpa Dev Co.", category: "Construction Revenue", account: "Operating Savings", type: "in", amount: 22000000, ref: "INV-2026-054" },
];

// ------------------------------------------------------------ Invoices

export const invoices: Invoice[] = [
  { id: "INV-2026-056", client: "Lakeview Residences", project: "Jabi Apartments", date: "2026-12-20", due: "2027-01-19", amount: 62000000, retainage: 6200000, balance: 55800000, status: "sent" },
  { id: "INV-2026-055", client: "Lakeview Residences", project: "Jabi Apartments", date: "2026-12-01", due: "2026-12-31", amount: 52600000, retainage: 5260000, balance: 0, status: "paid" },
  { id: "INV-2026-054", client: "Gwarinpa Dev Co.", project: "Gwarinpa Estate (Phase 1)", date: "2026-11-25", due: "2026-12-25", amount: 22000000, retainage: 2200000, balance: 0, status: "paid" },
  { id: "INV-2026-053", client: "Rockview Estates", project: "Maitama Mansion", date: "2026-11-14", due: "2026-12-14", amount: 68000000, retainage: 6800000, balance: 61200000, status: "overdue" },
  { id: "INV-2026-052", client: "Rockview Estates", project: "Maitama Mansion", date: "2026-11-01", due: "2026-12-01", amount: 38400000, retainage: 3840000, balance: 0, status: "paid" },
  { id: "INV-2026-051", client: "Asokoro Heights Ltd", project: "Asokoro Villa", date: "2026-10-28", due: "2026-11-27", amount: 28100000, retainage: 2810000, balance: 0, status: "paid" },
  { id: "INV-2026-050", client: "Wuse Developments", project: "Wuse 2 Terrace", date: "2026-10-15", due: "2026-11-14", amount: 16300000, retainage: 1630000, balance: 0, status: "paid" },
  { id: "INV-2026-049", client: "Rockview Estates", project: "Maitama Mansion", date: "2026-10-01", due: "2026-10-31", amount: 54000000, retainage: 5400000, balance: 48600000, status: "overdue" },
  { id: "INV-2026-048", client: "Asokoro Heights Ltd", project: "Asokoro Villa", date: "2026-09-20", due: "2026-10-20", amount: 31000000, retainage: 3100000, balance: 0, status: "paid" },
  { id: "INV-2026-047", client: "Wuse Developments", project: "Wuse 2 Terrace", date: "2026-09-02", due: "2026-10-02", amount: 22000000, retainage: 2200000, balance: 0, status: "paid" },
];

// ------------------------------------------------------------ Estimates

export const estimates: Estimate[] = [
  { id: "EST-0312", client: "Rockview Estates", project: "Maitama Phase 2", date: "2026-12-12", expiry: "2027-01-11", amount: 96000000, status: "pending" },
  { id: "EST-0311", client: "Jabi Lake Residences", project: "Jabi Marina Fit-Out", date: "2026-12-05", expiry: "2027-01-04", amount: 48000000, status: "sent" },
  { id: "EST-0310", client: "Gwarinpa Dev Co.", project: "Gwarinpa Estate (Phase 1)", date: "2026-11-18", expiry: "2026-12-18", amount: 680000000, status: "accepted" },
  { id: "EST-0309", client: "Lakeview Residences", project: "Jabi Apartments", date: "2026-10-30", expiry: "2026-11-29", amount: 220000000, status: "accepted" },
  { id: "EST-0308", client: "Rockview Estates", project: "Maitama Mansion", date: "2026-08-02", expiry: "2026-09-01", amount: 420000000, status: "accepted" },
  { id: "EST-0307", client: "CBD Office Group", project: "CBD Office Block", date: "2026-12-10", expiry: "2027-01-09", amount: 380000000, status: "draft" },
];

// ------------------------------------------------------------ Bills

export const bills: Bill[] = [
  { id: "BILL-2215", vendor: "BuildRight Materials", project: "Maitama Mansion", date: "2026-12-16", due: "2027-01-15", amount: 8250000, category: "Direct Materials", status: "open" },
  { id: "BILL-2214", vendor: "Lagos Electrical Co.", project: "Maitama Mansion", date: "2026-12-12", due: "2027-01-11", amount: 11900000, category: "Subcontractor Costs", status: "open" },
  { id: "BILL-2213", vendor: "Bello & Sons Concrete", project: "Asokoro Villa", date: "2026-12-08", due: "2027-01-07", amount: 16400000, category: "Subcontractor Costs", status: "open" },
  { id: "BILL-2212", vendor: "SolidFrame Carpentry", project: "Jabi Apartments", date: "2026-12-03", due: "2027-01-02", amount: 9800000, category: "Subcontractor Costs", status: "open" },
  { id: "BILL-2211", vendor: "Abuja Plumbing Works", project: "Maitama Mansion", date: "2026-11-28", due: "2026-12-28", amount: 6900000, category: "Subcontractor Costs", status: "open" },
  { id: "BILL-2210", vendor: "IronMasters Ltd", project: "Gwarinpa Estate (Phase 1)", date: "2026-11-22", due: "2026-12-22", amount: 6400000, category: "Direct Materials", status: "overdue" },
  { id: "BILL-2209", vendor: "GreenScape Landscaping", project: "Asokoro Villa", date: "2026-11-18", due: "2026-12-18", amount: 3200000, category: "Subcontractor Costs", status: "paid" },
  { id: "BILL-2208", vendor: "BuildRight Materials", project: "Wuse 2 Terrace", date: "2026-11-10", due: "2026-12-10", amount: 7100000, category: "Direct Materials", status: "paid" },
  { id: "BILL-2207", vendor: "Lagos Electrical Co.", project: "Wuse 2 Terrace", date: "2026-11-04", due: "2026-12-04", amount: 4200000, category: "Subcontractor Costs", status: "paid" },
  { id: "BILL-2206", vendor: "Abuja Power & Gas", project: "—", date: "2026-11-01", due: "2026-11-30", amount: 620000, category: "Utilities", status: "paid" },
];

// ------------------------------------------------------------ Projects

export const projects: Project[] = [
  { id: "PRJ-01", name: "Maitama Mansion", client: "Rockview Estates", type: "Residential", manager: "Sam Adeyemi", contract: 420000000, budget: 315000000, actual: 246000000, progress: 58, status: "inprogress", start: "2026-03-02", end: "2027-06-30" },
  { id: "PRJ-02", name: "Asokoro Villa", client: "Asokoro Heights Ltd", type: "Residential", manager: "Tunde Bello", contract: 310000000, budget: 232000000, actual: 201000000, progress: 84, status: "inprogress", start: "2026-05-12", end: "2027-01-15" },
  { id: "PRJ-03", name: "Wuse 2 Terrace", client: "Wuse Developments", type: "Residential", manager: "Amara Chukwu", contract: 160000000, budget: 120000000, actual: 108000000, progress: 91, status: "inprogress", start: "2026-07-01", end: "2026-12-30" },
  { id: "PRJ-04", name: "Jabi Apartments", client: "Lakeview Residences", type: "Residential", manager: "Sam Adeyemi", contract: 220000000, budget: 165000000, actual: 52000000, progress: 24, status: "inprogress", start: "2026-11-10", end: "2028-03-31" },
  { id: "PRJ-05", name: "Gwarinpa Estate (Phase 1)", client: "Gwarinpa Dev Co.", type: "Estate", manager: "Tunde Bello", contract: 680000000, budget: 510000000, actual: 0, progress: 0, status: "notstarted", start: "2027-01-05", end: "2027-11-30" },
  { id: "PRJ-06", name: "CBD Office Block", client: "Abuja Commercial", type: "Commercial", manager: "Amara Chukwu", contract: 380000000, budget: 285000000, actual: 284500000, progress: 100, status: "completed", start: "2026-01-20", end: "2026-11-15" },
];

// ------------------------------------------------------------ Customers

export const customers: Customer[] = [
  { id: "C-01", name: "Rockview Estates", contact: "Eleanor Okafor", email: "e.okafor@rockview.ng", phone: "0703 210 8841", openBalance: 109800000, invoiced: 420000000, since: "2023" },
  { id: "C-02", name: "Asokoro Heights Ltd", contact: "Marcus Audu", email: "m.audu@asokoroheights.ng", phone: "0805 334 1120", openBalance: 0, invoiced: 310000000, since: "2024" },
  { id: "C-03", name: "Wuse Developments", contact: "Sofia Balogun", email: "sofia@wusedev.ng", phone: "0902 782 3304", openBalance: 0, invoiced: 160000000, since: "2022" },
  { id: "C-04", name: "Lakeview Residences", contact: "David Eze", email: "d.eze@lakeview.ng", phone: "0811 908 2217", openBalance: 55800000, invoiced: 220000000, since: "2026" },
  { id: "C-05", name: "Gwarinpa Dev Co.", contact: "Priya Nnamdi", email: "priya@gwarinpa.co", phone: "0706 654 8870", openBalance: 0, invoiced: 22000000, since: "2026" },
  { id: "C-06", name: "Abuja Commercial", contact: "Robert Lang", email: "r.lang@abujacommercial.ng", phone: "0803 411 9933", openBalance: 12800000, invoiced: 380000000, since: "2025" },
];

// ------------------------------------------------------------ Vendors

export const vendors: Vendor[] = [
  { id: "V-01", name: "Bello & Sons Concrete", type: "Subcontractor", contact: "Yusuf Bello", email: "yusuf@belloconcrete.ng", phone: "0802 320 7788", openBalance: 16400000, insured: true, since: "2021" },
  { id: "V-02", name: "Lagos Electrical Co.", type: "Subcontractor", contact: "Lisa Adeyemi", email: "lisa@lagoselectrical.ng", phone: "0810 667 4410", openBalance: 16100000, insured: true, since: "2021" },
  { id: "V-03", name: "Abuja Plumbing Works", type: "Subcontractor", contact: "Ray Nwosu", email: "ray@abujaplumb.ng", phone: "0905 245 9902", openBalance: 6900000, insured: true, since: "2022" },
  { id: "V-04", name: "SolidFrame Carpentry", type: "Subcontractor", contact: "Miguel Alade", email: "miguel@solidframe.ng", phone: "0806 889 3341", openBalance: 9800000, insured: false, since: "2023" },
  { id: "V-05", name: "GreenScape Landscaping", type: "Subcontractor", contact: "Hannah Cole", email: "hannah@greenscape.ng", phone: "0701 551 7780", openBalance: 0, insured: true, since: "2022" },
  { id: "V-06", name: "BuildRight Materials", type: "Supplier", contact: "Kevin Doyle", email: "kevin@buildright.ng", phone: "0803 402 1188", openBalance: 8250000, insured: true, since: "2020" },
  { id: "V-07", name: "IronMasters Ltd", type: "Supplier", contact: "Grace Liu", email: "grace@ironmasters.ng", phone: "0812 771 6623", openBalance: 6400000, insured: true, since: "2021" },
  { id: "V-08", name: "Abuja Power & Gas", type: "Utility", contact: "Billing Dept.", email: "billing@abujapower.ng", phone: "0700 100 2000", openBalance: 0, insured: true, since: "2019" },
];

// ------------------------------------------------------------ Chart data

export const monthlyCashflow: MonthlyPoint[] = [
  { month: "Jul", income: 98000000, expenses: 71000000 },
  { month: "Aug", income: 112000000, expenses: 84000000 },
  { month: "Sep", income: 96000000, expenses: 79000000 },
  { month: "Oct", income: 138000000, expenses: 102000000 },
  { month: "Nov", income: 124000000, expenses: 95000000 },
  { month: "Dec", income: 118000000, expenses: 88000000 },
];

export const expenseByCategory: ExpenseSlice[] = [
  { name: "Subcontractors", value: 232000000, color: "#E8A530" },
  { name: "Materials", value: 176000000, color: "#1F2430" },
  { name: "Direct Labour", value: 118000000, color: "#0EA5E9" },
  { name: "Admin Salaries", value: 52000000, color: "#22A35B" },
  { name: "Equipment", value: 18000000, color: "#8B5CF6" },
  { name: "Other", value: 61800000, color: "#94A3B8" },
];

export const kpis = {
  cash: 546250000,
  receivable: 312800000,
  payable: 98450000,
  netProfit: 92000000,
};
