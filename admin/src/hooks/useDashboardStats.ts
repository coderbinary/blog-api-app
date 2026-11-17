
import { useSuspenseQuery } from "@tanstack/react-query";
import { getAdminStats } from "../api/stats.api";


export function useDashboardStats() {
  return useSuspenseQuery({
    queryKey: ["admin", "stats"],
    queryFn: getAdminStats,
    staleTime: 1000 * 60 * 5,
  });
}
