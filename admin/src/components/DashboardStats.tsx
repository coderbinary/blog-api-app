import { useDashboardStats } from "../hooks/useDashboardStats";
import type { DashboardStats } from "../types";

const statItems = [
  { label: "Total Posts", value: "totalPosts", icon: "article" },
  { label: "Categories", value: "totalCategories", icon: "category" },
  { label: "Total Users", value: "totalUsers", icon: "group" },
  { label: "Comments", value: "totalComments", icon: "chat_bubble" },
];

export function DashboardStats() {
  const {data:stats} = useDashboardStats();
  
  return (
    <div className="grid grid-cols-1 sm:grid-cols-4 xl:grid-cols-4 gap-3">
      {statItems.map(({ label, value, icon }) => (
        <div
          key={value}
          className="rounded-xl border border-gray-300/70 bg-gray-50/70 p-5"
        >
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-gray-600">
              {label}
            </p>

            <span className="material-symbols-rounded text-gray-600 text-xl">
              {icon}
            </span>
          </div>

          <p className="mt-3 text-3xl font-semibold tracking-tight text-gray-900">
            {stats[value as keyof typeof stats]}
          </p>
        </div>
      ))}
    </div>
  );
}
