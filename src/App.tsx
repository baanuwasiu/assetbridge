import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { AuthProvider } from "@/hooks/useAuth";
import { InstallBanner } from "@/components/pwa/InstallBanner";
import { ScrollToTop } from "@/components/ScrollToTop";
import Index from "./pages/Index";
import Properties from "./pages/Properties";
import PropertyDetail from "./pages/PropertyDetail";
import About from "./pages/About";
import Team from "./pages/Team";
import Careers from "./pages/Careers";
import Contact from "./pages/Contact";
import Install from "./pages/Install";
import NotFound from "./pages/NotFound";
import AdminAuth from "./pages/admin/AdminAuth";
import ResetPassword from "./pages/admin/ResetPassword";
import AdminLayout from "./pages/admin/AdminLayout";
import Dashboard from "./pages/admin/Dashboard";
import AdminProperties from "./pages/admin/Properties";
import PropertyEdit from "./pages/admin/PropertyEdit";
import Leads from "./pages/admin/Leads";
import Users from "./pages/admin/Users";
import Analytics from "./pages/admin/Analytics";
import Settings from "./pages/admin/Settings";
import AdminTeam from "./pages/admin/AdminTeam";
import AdminCareers from "./pages/admin/AdminCareers";
import AccountingOverview from "./pages/admin/accounting/AccountingOverview";
import AccountingTransactions from "./pages/admin/accounting/Transactions";
import AccountingInvoices from "./pages/admin/accounting/Invoices";
import AccountingEstimates from "./pages/admin/accounting/Estimates";
import AccountingBills from "./pages/admin/accounting/Bills";
import AccountingProjects from "./pages/admin/accounting/Projects";
import AccountingReports from "./pages/admin/accounting/Reports";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <InstallBanner />
          <BrowserRouter>
            <ScrollToTop />
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/properties" element={<Properties />} />
              <Route path="/properties/:slug" element={<PropertyDetail />} />
              <Route path="/about" element={<About />} />
              <Route path="/team" element={<Team />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/install" element={<Install />} />
              
              {/* Admin Routes */}
              <Route path="/admin/auth" element={<AdminAuth />} />
              <Route path="/admin/reset-password" element={<ResetPassword />} />
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<Dashboard />} />
                <Route path="properties" element={<AdminProperties />} />
                <Route path="properties/:id" element={<PropertyEdit />} />
                <Route path="leads" element={<Leads />} />
                <Route path="users" element={<Users />} />
                <Route path="team" element={<AdminTeam />} />
                <Route path="careers" element={<AdminCareers />} />
                <Route path="analytics" element={<Analytics />} />
                <Route path="settings" element={<Settings />} />
                <Route path="accounting" element={<AccountingOverview />} />
                <Route path="accounting/transactions" element={<AccountingTransactions />} />
                <Route path="accounting/invoices" element={<AccountingInvoices />} />
                <Route path="accounting/estimates" element={<AccountingEstimates />} />
                <Route path="accounting/bills" element={<AccountingBills />} />
                <Route path="accounting/projects" element={<AccountingProjects />} />
                <Route path="accounting/reports" element={<AccountingReports />} />
              </Route>
              
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
