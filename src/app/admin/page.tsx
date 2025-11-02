"use client";

import { StatsCard } from "@/components/admin/StatsCard";
import { apiRequest } from "@/lib/apiRequest";
import { useEffect, useState } from "react";

type Stats = {
  totalClients: number;
  totalCleaners: number;
  activeBookings: number;
  completedBookings: number;
  pendingBookings: number;
};

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    (async () => {
      const data = await apiRequest<Stats>("/api/admin/stats", { method: "GET" });
      setStats(data);
    })();
  }, []);

  if (!stats) return <div>Loading...</div>;

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
        <StatsCard title="Clients" value={stats.totalClients} />
        <StatsCard title="Cleaners" value={stats.totalCleaners} />
        <StatsCard title="Active Bookings" value={stats.activeBookings} />
        <StatsCard title="Completed Bookings" value={stats.completedBookings} />
        <StatsCard title="Pending Bookings" value={stats.pendingBookings} />
      </div>
    </div>
  );
}
