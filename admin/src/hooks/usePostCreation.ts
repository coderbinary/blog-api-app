import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createPost } from "../api/posts.api";

export function usePostCreation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createPost,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["admin", "posts"],
      });

      queryClient.invalidateQueries({
        queryKey: ["admin", "recent-posts"],
      });
    },
  });
}