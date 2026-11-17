import apiRequest from "../lib/api";
import { type RecentCommentsResponse } from "../types";

export function getRecentComments() {
  return apiRequest<RecentCommentsResponse>("/admin/recent-comments");
}