import apiRequest from "../lib/api";
import type { CreatePostInput, CreatePostResponse, RecentPostsResponse } from "../types";

export function getAdminPosts() {
  return apiRequest<RecentPostsResponse>("/admin/recent-posts");
}

export function createPost(data: CreatePostInput) {
  return apiRequest<CreatePostResponse>("/admin/posts", {
    method: "POST",
    body: JSON.stringify(data),
  });
}