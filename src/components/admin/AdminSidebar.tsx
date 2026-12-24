import { useLocation } from "react-router-dom";
import { NavLink } from "@/components/NavLink";
import type { LucideIcon } from "lucide-react";
import {
  LayoutDashboard,
  Building2,
  MessageSquare,
  Users,
  BarChart3,
  Settings,
  LogOut,
  ChevronLeft,
  UserSquare2,
  Briefcase,
  Calculator,
  Landmark,
  FileText,
  ClipboardList,
  ReceiptText,
  HardHat,
  ChartPie
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  useSidebar
} from "@/components/ui/sidebar";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";

interface NavItem {
  title: string;
  url: string;
  icon: LucideIcon;
  exact?: boolean;
}

const mainNavItems: NavItem[] = [
  { title: "Dashboard", url: "/admin", icon: LayoutDashboard },
  { title: "Properties", url: "/admin/properties", icon: Building2 },
  { title: "Leads", url: "/admin/leads", icon: MessageSquare },
  { title: "Users", url: "/admin/users", icon: Users },
  { title: "Team", url: "/admin/team", icon: UserSquare2 },
  { title: "Careers", url: "/admin/careers", icon: Briefcase },
  { title: "Analytics", url: "/admin/analytics", icon: BarChart3 }
];

const accountingNavItems: NavItem[] = [
  { title: "Accounting", url: "/admin/accounting", icon: Calculator, exact: true },
  { title: "Transactions", url: "/admin/accounting/transactions", icon: Landmark },
  { title: "Invoices", url: "/admin/accounting/invoices", icon: FileText },
  { title: "Estimates", url: "/admin/accounting/estimates", icon: ClipboardList },
  { title: "Bills", url: "/admin/accounting/bills", icon: ReceiptText },
  { title: "Projects", url: "/admin/accounting/projects", icon: HardHat },
  { title: "Reports", url: "/admin/accounting/reports", icon: ChartPie }
];

const settingsNavItems: NavItem[] = [
  { title: "Settings", url: "/admin/settings", icon: Settings }
];

export function AdminSidebar() {
  const { state, toggleSidebar, setOpenMobile, isMobile } = useSidebar();
  const collapsed = state === "collapsed";
  const location = useLocation();
  const { signOut } = useAuth();

  const isActive = (path: string, exact?: boolean) => {
    if (exact || path === "/admin") {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path);
  };

  const handleNavClick = () => {
    if (isMobile) {
      setOpenMobile(false);
    }
  };

  const renderNavItems = (items: NavItem[]) =>
    items.map((item) => (
      <SidebarMenuItem key={item.title}>
        <SidebarMenuButton asChild>
          <NavLink
            to={item.url}
            end={item.exact || item.url === "/admin"}
            onClick={handleNavClick}
            className={`flex items-center rounded-lg py-2.5 transition-colors ${
              collapsed ? "justify-center px-0" : "gap-3 px-3"
            } ${
              isActive(item.url, item.exact)
                ? "bg-sidebar-accent text-sidebar-primary font-medium"
                : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
            }`}
            activeClassName="bg-sidebar-accent text-sidebar-primary font-medium"
          >
            <item.icon
              className={`h-5 w-5 shrink-0 ${
                isActive(item.url, item.exact) ? "text-sidebar-primary" : ""
              }`}
            />
            {!collapsed && <span>{item.title}</span>}
          </NavLink>
        </SidebarMenuButton>
      </SidebarMenuItem>
    ));

  return (
    <Sidebar
      className={`${collapsed ? "w-16" : "w-64"} border-r border-border/50 bg-sidebar transition-all duration-300`}
      collapsible="icon"
    >
      <SidebarHeader className="border-b border-border/50 p-4">
        <div className="flex items-center justify-between">
          {!collapsed && (
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Building2 className="h-4 w-4 text-primary" />
              </div>
              <span className="font-admin text-lg text-sidebar-foreground">
                AssetBridge
              </span>
            </div>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleSidebar}
            className="h-8 w-8 text-sidebar-foreground/70 hover:text-sidebar-foreground"
          >
            <ChevronLeft className={`h-4 w-4 transition-transform ${collapsed ? "rotate-180" : ""}`} />
          </Button>
        </div>
      </SidebarHeader>

      <SidebarContent className="p-2">
        <SidebarGroup>
          <SidebarGroupLabel className={`text-xs text-sidebar-foreground/50 uppercase tracking-wider ${collapsed ? "sr-only" : "px-3 py-2"}`}>
            Main
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>{renderNavItems(mainNavItems)}</SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className={`text-xs text-sidebar-foreground/50 uppercase tracking-wider ${collapsed ? "sr-only" : "px-3 py-2"}`}>
            Accounting
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>{renderNavItems(accountingNavItems)}</SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="mt-auto">
          <SidebarGroupLabel className={`text-xs text-sidebar-foreground/50 uppercase tracking-wider ${collapsed ? "sr-only" : "px-3 py-2"}`}>
            System
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>{renderNavItems(settingsNavItems)}</SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-border/50 p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <button
                onClick={signOut}
                className={`flex w-full items-center rounded-lg py-2.5 text-sidebar-foreground/70 transition-colors hover:bg-destructive/10 hover:text-destructive ${
                  collapsed ? "justify-center px-0" : "gap-3 px-3"
                }`}
              >
                <LogOut className="h-5 w-5 shrink-0" />
                {!collapsed && <span>Sign Out</span>}
              </button>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
