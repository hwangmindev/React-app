import { useMemo } from "react";
import { DollarSign, Users, Activity, TrendingUp } from "lucide-react";
import { StatCard } from "@/components/StatCard";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import { useAuth } from "@/contexts/AuthContext";

const revenueData = [
  { month: "Jan", revenue: 4000, users: 240 },
  { month: "Feb", revenue: 3000, users: 198 },
  { month: "Mar", revenue: 5000, users: 300 },
  { month: "Apr", revenue: 4500, users: 278 },
  { month: "May", revenue: 6000, users: 389 },
  { month: "Jun", revenue: 5500, users: 430 },
  { month: "Jul", revenue: 7000, users: 520 },
];

const activityData = [
  { day: "Mon", tasks: 12 },
  { day: "Tue", tasks: 19 },
  { day: "Wed", tasks: 8 },
  { day: "Thu", tasks: 15 },
  { day: "Fri", tasks: 22 },
  { day: "Sat", tasks: 6 },
  { day: "Sun", tasks: 3 },
];

export default function Dashboard() {
  const { user } = useAuth();

  const stats = useMemo(
    () => [
      { title: "Revenue", value: "$45,231", change: "20.1%", positive: true, icon: DollarSign },
      { title: "Users", value: "2,350", change: "12%", positive: true, icon: Users },
      { title: "Active Now", value: "573", change: "3.2%", positive: false, icon: Activity },
      { title: "Growth", value: "+18.2%", change: "4.1%", positive: true, icon: TrendingUp },
    ],
    []
  );

  return (
    <div className="space-y-6 max-w-6xl">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Welcome back, {user?.name?.split(" ")[0]}</h1>
        <p className="text-muted-foreground text-sm">Here's what's happening today.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <StatCard key={i} {...s} />
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="glass-card rounded-lg p-5 lg:col-span-2 fade-in">
          <h2 className="font-semibold mb-4">Revenue Overview</h2>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <Tooltip
                contentStyle={{
                  background: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "var(--radius)",
                  fontSize: 12,
                }}
              />
              <Area type="monotone" dataKey="revenue" stroke="hsl(var(--primary))" fill="url(#revGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-card rounded-lg p-5 fade-in">
          <h2 className="font-semibold mb-4">Weekly Activity</h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={activityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <Tooltip
                contentStyle={{
                  background: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "var(--radius)",
                  fontSize: 12,
                }}
              />
              <Bar dataKey="tasks" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
