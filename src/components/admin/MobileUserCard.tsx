import { UserWithRole } from "@/hooks/useUsers";
import { Button } from "@/components/ui/button";
import { AvatarUpload } from "./AvatarUpload";
import { SwipeableCard } from "./SwipeableCard";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { MoreVertical, Shield, ShieldCheck, User, Trash2 } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface MobileUserCardProps {
  user: UserWithRole;
  isCurrentUser: boolean;
  onRoleChange: (userId: string, role: string) => void;
  onDelete: (userId: string) => void;
}

const getRoleBadge = (role: string | null) => {
  switch (role) {
    case "admin":
      return (
        <Badge className="bg-red-500/10 text-red-500 border-red-500/20">
          <ShieldCheck className="h-3 w-3 mr-1" />
          Admin
        </Badge>
      );
    case "moderator":
      return (
        <Badge className="bg-blue-500/10 text-blue-500 border-blue-500/20">
          <Shield className="h-3 w-3 mr-1" />
          Moderator
        </Badge>
      );
    default:
      return (
        <Badge variant="secondary" className="text-muted-foreground">
          <User className="h-3 w-3 mr-1" />
          User
        </Badge>
      );
  }
};

export function MobileUserCard({ user, isCurrentUser, onRoleChange, onDelete }: MobileUserCardProps) {
  const rightActions = !isCurrentUser ? [
    {
      icon: <Trash2 className="h-5 w-5" />,
      label: "Delete",
      onClick: () => onDelete(user.user_id),
      className: "bg-destructive"
    }
  ] : [];

  const leftActions = !isCurrentUser ? [
    ...(user.role !== "admin" ? [{
      icon: <ShieldCheck className="h-5 w-5" />,
      label: "Admin",
      onClick: () => onRoleChange(user.user_id, "admin"),
      className: "bg-red-500"
    }] : []),
    ...(user.role !== "moderator" ? [{
      icon: <Shield className="h-5 w-5" />,
      label: "Moderator",
      onClick: () => onRoleChange(user.user_id, "moderator"),
      className: "bg-blue-500"
    }] : [])
  ] : [];

  return (
    <SwipeableCard leftActions={leftActions} rightActions={rightActions}>
      <div className="border border-border/50 rounded-xl p-4">
        <div className="flex items-center gap-3">
          <AvatarUpload
            userId={user.user_id}
            currentAvatarUrl={user.avatar_url}
            userName={user.full_name}
            size="sm"
          />
          <div className="flex-1 min-w-0">
            <p className="font-medium text-foreground truncate">
              {user.full_name || "Unnamed User"}
              {isCurrentUser && (
                <span className="ml-2 text-xs text-muted-foreground">(You)</span>
              )}
            </p>
            <p className="text-xs text-muted-foreground truncate">
              {user.user_id}
            </p>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onClick={() => onRoleChange(user.user_id, "admin")}
                disabled={isCurrentUser}
              >
                <ShieldCheck className="h-4 w-4 mr-2 text-red-500" />
                Make Admin
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => onRoleChange(user.user_id, "moderator")}
                disabled={isCurrentUser}
              >
                <Shield className="h-4 w-4 mr-2 text-blue-500" />
                Make Moderator
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => onRoleChange(user.user_id, "user")}
                disabled={isCurrentUser}
              >
                <User className="h-4 w-4 mr-2" />
                Remove Role
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="text-destructive focus:text-destructive"
                onClick={() => onDelete(user.user_id)}
                disabled={isCurrentUser}
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Delete User
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="flex items-center justify-between mt-3 pt-3 border-t border-border/50">
          {getRoleBadge(user.role)}
          <span className="text-xs text-muted-foreground">
            Joined {formatDistanceToNow(new Date(user.created_at), { addSuffix: true })}
          </span>
        </div>
      </div>
    </SwipeableCard>
  );
}