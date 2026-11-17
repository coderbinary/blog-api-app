
import { useRecentComments } from "../hooks/useRecentComments";

export function RecentComments() {
  const { data: { comments: recentComments } } = useRecentComments();

  return (
    <div className="mt-3 flex-1 rounded-xl border border-gray-300/70 bg-gray-50 p-4">
      {recentComments.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-10 text-gray-400">
          <p className="text-sm">No comments yet</p>
        </div>
      ) : (
        <div className="divide-y divide-gray-200">
          {recentComments.map((comment) => (
            <article
              key={comment.id}
              className="flex items-start justify-between gap-4 py-4 first:pt-0 last:pb-0"
            >
              <div className="min-w-0">
                <p className="text-sm text-gray-700 leading-relaxed line-clamp-2">
                  {comment.body}
                </p>

                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-400">
                  <span className="font-medium text-gray-500">
                    {comment.post.title}
                  </span>
                  <span>
                    {new Date(comment.createdAt).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                </div>
              </div>

              <button
                type="button"
                className="shrink-0 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 transition hover:bg-red-50"
              >
                Delete
              </button>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
