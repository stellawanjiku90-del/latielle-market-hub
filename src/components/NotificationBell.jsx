import { Bell } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { useNavigate } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import useNotifications from "@/hooks/useNotifications";

export default function NotificationBell({ recipient }) {
  const navigate = useNavigate();
  const { notifications, unreadCount, markRead, markAllRead, reload } = useNotifications(recipient);

  return (
    <DropdownMenu onOpenChange={(open) => { if (open) reload(); }}>
      <DropdownMenuTrigger className="relative outline-none">
        <Bell className="h-5 w-5 text-muted-foreground hover:text-foreground transition-colors" />
        {unreadCount > 0 && (
          <span className="absolute -top-1.5 -right-1.5 h-4 min-w-4 px-1 rounded-full bg-destructive text-destructive-foreground text-[9px] font-bold flex items-center justify-center">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80 font-body p-0 max-h-96 overflow-y-auto">
        <div className="px-4 py-3 border-b border-border flex items-center justify-between">
          <p className="text-sm font-semibold">Notifications</p>
          {unreadCount > 0 && <button type="button" onClick={markAllRead} className="text-xs font-medium text-primary hover:underline">Mark all read <Badge variant="destructive" className="ml-1 text-[10px]">{unreadCount}</Badge></button>}
        </div>
        {notifications.length === 0 ? (
          <div className="py-10 text-center">
            <Bell className="h-7 w-7 text-muted-foreground mx-auto mb-2 opacity-40" />
            <p className="text-xs text-muted-foreground">No notifications yet.</p>
          </div>
        ) : (
          <div>
            {notifications.map((n) => (
              <DropdownMenuItem
                key={n.id}
                onSelect={() => {
                  markRead(n.id);
                  if (typeof n.link === "string" && n.link.startsWith("/")) navigate(n.link);
                }}
                className={`items-start whitespace-normal px-4 py-3 border-b border-border/50 last:border-0 ${!n.is_read ? "bg-primary/5" : ""}`}
              >
                <span className={`mt-1.5 h-1.5 w-1.5 rounded-full shrink-0 ${n.type === "warning" ? "bg-destructive" : !n.is_read ? "bg-primary" : "bg-transparent"}`} />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium leading-tight">{n.title}</span>
                  {n.body && <span className="mt-0.5 block text-xs text-muted-foreground line-clamp-2">{n.body}</span>}
                  <span className="mt-1 block text-[10px] text-muted-foreground/70">
                    {n.created_date ? formatDistanceToNow(new Date(n.created_date), { addSuffix: true }) : ""}
                  </span>
                </span>
              </DropdownMenuItem>
            ))}
          </div>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

