import apiRequest from "../lib/api";
import { type AdminStats } from "../types";

export function getAdminStats () {
  return apiRequest<AdminStats>("/admin/stats");
}