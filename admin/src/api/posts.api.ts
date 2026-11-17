import apiRequest from "../lib/api";
import type { RecentPostsResponse } from "../types";

export function getAdminPosts() {
  return apiRequest<RecentPostsResponse>("/admin/recent-posts");
}