import { useState, useEffect, useCallback, useRef } from "react";
import { api } from "@/api/apiClient";
import { toast } from "sonner";

// The migrated API does not provide database subscriptions. Poll only while
// the app is visible, and refresh when a user returns to the app.
export default function useNotifications(recipient) {
  const [notifications, setNotifications] = useState([]);
  const seenIds = useRef(new Set());
  const initialized = useRef(false);

  const load = useCallback(async ({ announce = false } = {}) => {
    if (!recipient) return;
    try {
      const list = await api.entities.Notification.filter({ recipient }, "-created_date", 50);
      if (initialized.current && announce) {
        list.filter((item) => !item.is_read && !seenIds.current.has(item.id)).forEach((item) => {
          toast(item.title || "New notification", { description: item.body });
        });
      }
      list.forEach((item) => seenIds.current.add(item.id));
      initialized.current = true;
      setNotifications(list);
    } catch (error) {
      console.warn("Could not refresh notifications:", error?.message || error);
    }
  }, [recipient]);

  useEffect(() => {
    initialized.current = false;
    seenIds.current.clear();
    load();
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") load({ announce: true });
    }, 30_000);
    const refreshOnFocus = () => load({ announce: true });
    window.addEventListener("focus", refreshOnFocus);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus", refreshOnFocus);
    };
  }, [load]);

  const markRead = useCallback(async (id) => {
    setNotifications((prev) => prev.map((item) => item.id === id ? { ...item, is_read: true } : item));
    await api.entities.Notification.update(id, { is_read: true }).catch(() => {});
  }, []);

  const markAllRead = useCallback(async () => {
    const unread = notifications.filter((item) => !item.is_read);
    setNotifications((prev) => prev.map((item) => ({ ...item, is_read: true })));
    await Promise.all(unread.map((item) => api.entities.Notification.update(item.id, { is_read: true }).catch(() => {})));
  }, [notifications]);

  const unreadCount = notifications.filter((item) => !item.is_read).length;
  return { notifications, unreadCount, markRead, markAllRead, reload: load };
}

