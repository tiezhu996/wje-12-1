import type { DashboardData } from "../types/dashboard";

export async function fetchDashboard(): Promise<DashboardData> {
  const response = await fetch("/api/dashboard/");
  if (!response.ok) {
    throw new Error("慢病工作台数据加载失败");
  }
  return response.json();
}
