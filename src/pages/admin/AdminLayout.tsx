import { Outlet } from "react-router-dom";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { ProtectedRoute } from "@/components/admin/ProtectedRoute";

export default function AdminLayout() {
  return (
    <ProtectedRoute>
      <SidebarProvider>
        <div className="flex min-h-screen w-full bg-background font-admin">
          <AdminSidebar />
          <div className="flex flex-1 flex-col min-w-0">
            <AdminHeader />
            <main className="flex-1 overflow-auto p-3 md:p-6 pb-20 md:pb-6">
              <Outlet />
            </main>
          </div>
        </div>
      </SidebarProvider>
    </ProtectedRoute>
  );
}
