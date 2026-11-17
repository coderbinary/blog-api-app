import { useSuspenseQuery } from "@tanstack/react-query";
import { getAdminPosts } from "../api/posts.api";


export function useRecentPosts() {
  return useSuspenseQuery({
    queryKey: ["admin", "recent-posts"],
    queryFn: getAdminPosts,
  });
}