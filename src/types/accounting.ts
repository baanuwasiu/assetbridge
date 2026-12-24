// ---------------------------------------------------------------------------
// Accounting module — TypeScript types for the AssetBridge construction ledger.
// Illustrative only: no persistence, no backend.
// ---------------------------------------------------------------------------

export type AccountGroup = "asset" | "liability" | "equity" | "income" | "cogs" | "expense";

export interface Account {
  no: string;
  name: string;
  type: string;
  group: AccountGroup;
  balance: number;
}

export interface Transaction {
  id: string;
  date: string;
  payee: string;
  category: string;
  account: string;
  type: "in" | "out";
  amount: number;
  ref: string;
}

export type InvoiceStatus = "sent" | "paid" | "overdue" | "draft";

export interface Invoice {
  id: string;
  client: string;
  project: string;
  date: string;
  due: string;
  amount: number;
  retainage: number;
  balance: number;
  status: InvoiceStatus;
}

export type EstimateStatus = "pending" | "sent" | "accepted" | "draft";

export interface Estimate {
  id: string;
  client: string;
  project: string;
  date: string;
  expiry: string;
  amount: number;
  status: EstimateStatus;
}

export type BillStatus = "open" | "paid" | "overdue";

export interface Bill {
  id: string;
  vendor: string;
  project: string;
  date: string;
  due: string;
  amount: number;
  category: string;
  status: BillStatus;
}

export type ProjectStatus = "inprogress" | "completed" | "notstarted";

export interface Project {
  id: string;
  name: string;
  client: string;
  type: string;
  manager: string;
  contract: number;
  budget: number;
  actual: number;
  progress: number;
  status: ProjectStatus;
  start: string;
  end: string;
}

export interface Customer {
  id: string;
  name: string;
  contact: string;
  email: string;
  phone: string;
  openBalance: number;
  invoiced: number;
  since: string;
}

export type VendorType = "Subcontractor" | "Supplier" | "Utility";

export interface Vendor {
  id: string;
  name: string;
  type: VendorType;
  contact: string;
  email: string;
  phone: string;
  openBalance: number;
  insured: boolean;
  since: string;
}

export interface MonthlyPoint {
  month: string;
  income: number;
  expenses: number;
}

export interface ExpenseSlice {
  name: string;
  value: number;
  color: string;
}
