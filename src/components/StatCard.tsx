import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  change?: string;
  positive?: boolean;
  icon: LucideIcon;
  className?: string;
}

export function StatCard({ title, value, change, positive, icon: Icon, className }: StatCardProps) {
  return (
    <div className={cn("glass-card rounded-lg p-5 fade-in", className)}>
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm text-muted-foreground font-medium">{title}</span>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </div>
      <div className="text-2xl font-bold tracking-tight">{value}</div>
      {change && (
        <p className={cn("text-xs mt-1 font-medium", positive ? "text-success" : "text-destructive")}>
          {positive ? "+" : ""}{change} from last month
        </p>
      )}
    </div>
  );
}
