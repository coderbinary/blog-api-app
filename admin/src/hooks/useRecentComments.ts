import { useSuspenseQuery } from "@tanstack/react-query";
import { getRecentComments } from "../api/comments.api";

export function useRecentComments() {
  return useSuspenseQuery({
    queryKey: ["admin", "recent-comments"],
    queryFn: getRecentComments
  })
}