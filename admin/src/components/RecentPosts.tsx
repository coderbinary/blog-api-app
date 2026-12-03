
import { useRecentPosts } from "../hooks/useRecentPosts";

export function RecentPosts() {
  const { data: { posts: recentPosts } } = useRecentPosts();
  console.log(recentPosts)

  return (
    // <div className="mt-3 flex-1 rounded-xl border border-gray-300/70 bg-gray-50 p-4">
    //   {recentPosts.length === 0 ? (
    //     <div className="flex flex-col items-center justify-center py-10 text-gray-400">
    //       <p className="text-sm">No posts yet</p>
    //     </div>
    //   ) : (
    //     <div className="divide-y divide-gray-200">
    //       {recentPosts.map((post, index) => (
    //         <article
    //           key={index}
    //           className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"
    //         >
    //           <div className="min-w-0">
    //             <h3 className="text-sm font-semibold text-gray-900 leading-5 truncate">
    //               {post.title}
    //             </h3>

    //             {post.description && (
    //               <p className="mt-1 text-sm text-gray-500 line-clamp-1">
    //                 {post.description}
    //               </p>
    //             )}

    //             <p className="mt-2 text-xs text-gray-400">
    //               {new Date(post.createdAt).toLocaleDateString("en-IN", {
    //                 day: "numeric",
    //                 month: "short",
    //                 year: "numeric",
    //               })}
    //             </p>
    //           </div>

    //           {post.published ? (
    //             <span className="shrink-0 rounded-lg bg-green-50 px-3 py-1.5 text-xs font-medium text-green-700">
    //               Published
    //             </span>
    //           ) : (
    //             <button
    //               type="button"
    //               className="shrink-0 rounded-lg bg-gray-900 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-gray-700"
    //             >
    //               Publish
    //             </button>
    //           )}
    //         </article>
    //       ))}
    //     </div>
    //   )}
    // </div>
    <div></div>
  );
}
