import { useUsers } from "@/hooks/useUsers";
import { UsersTable } from "@/components/admin/UsersTable";
import { Users as UsersIcon } from "lucide-react";

export default function Users() {
  const { data: users = [], isLoading } = useUsers();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-semibold text-foreground flex items-center gap-2">
            <UsersIcon className="h-6 w-6" />
            User Management
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage user accounts and assign roles
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span className="px-3 py-1 bg-muted rounded-full">
            {users.length} {users.length === 1 ? "user" : "users"}
          </span>
        </div>
      </div>

      {/* Users Table */}
      <UsersTable users={users} isLoading={isLoading} />
    </div>
  );
}
