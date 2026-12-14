import { useCallback, useEffect, useState } from "react";
import { Bell, BellRing } from "lucide-react";
import { api } from "@/api/apiClient";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

function urlBase64ToUint8Array(value) {
  const padding = "=".repeat((4 - (value.length % 4)) % 4);
  const base64 = (value + padding).replace(/-/g, "+").replace(/_/g, "/");
  const raw = window.atob(base64);
  return Uint8Array.from([...raw].map((char) => char.charCodeAt(0)));
}

export default function PushNotificationSetup() {
  const [enabled, setEnabled] = useState(false);
  const [busy, setBusy] = useState(false);
  const isNativeApp = typeof navigator !== "undefined" && /LatielleMarketHub\//i.test(navigator.userAgent);
  const supported = typeof window !== "undefined" && "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;

  const subscribe = useCallback(async ({ askPermission = false } = {}) => {
    if (!supported) throw new Error("Push notifications are not supported in this browser.");
    let permission = Notification.permission;
    if (askPermission && permission === "default") permission = await Notification.requestPermission();
    if (permission !== "granted") throw new Error(permission === "denied" ? "Notifications are blocked in your browser settings." : "Allow notifications to continue.");

    const registration = await navigator.serviceWorker.ready;
    const { publicKey } = await api.request("/api/push/public-key");
    if (!publicKey) throw new Error("Push alerts are not configured yet. You can still see updates in the in-app Notifications feed.");
    let subscription = await registration.pushManager.getSubscription();
    if (!subscription) subscription = await registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: urlBase64ToUint8Array(publicKey) });
    await api.request("/api/push/subscribe", { method: "POST", body: JSON.stringify({ subscription: subscription.toJSON() }) });
    setEnabled(true);
  }, [supported]);

  useEffect(() => {
    if (supported && Notification.permission === "granted") {
      subscribe().catch((error) => console.warn("Could not restore push subscription:", error?.message || error));
    }
  }, [supported, subscribe]);

  const enable = async () => {
    setBusy(true);
    try {
      await subscribe({ askPermission: true });
      toast.success("Push notifications are on for this browser.");
    } catch (error) {
      toast.error(error?.message || "Push notifications could not be enabled.");
    } finally {
      setBusy(false);
    }
  };

  if (isNativeApp) {
    return <p className="rounded-xl border border-border bg-card p-4 text-sm text-muted-foreground">Your in-app notification feed works here. Alerts while the app is closed require native push setup, which is not connected yet.</p>;
  }

  if (!supported) {
    return <p className="rounded-xl border border-border bg-card p-4 text-sm text-muted-foreground">This browser does not support push alerts. You can still see new activity in the in-app Notifications feed.</p>;
  }

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-border bg-card p-4">
      <div className="flex min-w-0 items-start gap-3">
        {enabled ? <BellRing className="mt-0.5 h-5 w-5 shrink-0 text-primary" /> : <Bell className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" />}
        <div className="min-w-0">
          <p className="text-sm font-medium">{enabled ? "Browser alerts are on" : "Get alerts on this device"}</p>
          <p className="mt-1 text-xs text-muted-foreground">New approved businesses and important account updates.</p>
        </div>
      </div>
      {!enabled && <Button onClick={enable} disabled={busy} className="w-full sm:w-auto">{busy ? "Enabling…" : "Enable alerts"}</Button>}
    </div>
  );
}

