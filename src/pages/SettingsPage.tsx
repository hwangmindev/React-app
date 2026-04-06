import { useState } from "react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export default function SettingsPage() {
  const [notifications, setNotifications] = useState(true);
  const [analytics, setAnalytics] = useState(false);

  const toggle = (setter: (v: boolean) => void, name: string) => (val: boolean) => {
    setter(val);
    toast.success(`${name} ${val ? "enabled" : "disabled"}`);
  };

  return (
    <div className="max-w-lg space-y-6 fade-in">
      <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
      <div className="glass-card rounded-lg p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <Label className="text-sm font-medium">Email Notifications</Label>
            <p className="text-xs text-muted-foreground">Receive updates via email</p>
          </div>
          <Switch checked={notifications} onCheckedChange={toggle(setNotifications, "Notifications")} />
        </div>
        <div className="flex items-center justify-between">
          <div>
            <Label className="text-sm font-medium">Usage Analytics</Label>
            <p className="text-xs text-muted-foreground">Help us improve with anonymous data</p>
          </div>
          <Switch checked={analytics} onCheckedChange={toggle(setAnalytics, "Analytics")} />
        </div>
      </div>
    </div>
  );
}
