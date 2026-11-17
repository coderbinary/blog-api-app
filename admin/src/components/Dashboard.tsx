import { Suspense } from "react";
import { DashboardStats } from "./DashboardStats";
import { RecentPosts } from "./RecentPosts";
import { Loading } from "./Loading";
import { QuickActions } from "./QuickActions";
import { RecentComments } from "./RecentComments";

export function Dashboard() {
  return (
    <main className="py-7 overflow-y-auto rounded-2xl bg-gray-50 border border-gray-300 flex flex-col px-4 gap-2 scrollbar-none">
      {/* Statistics */}
      <p className="font-semibold text-xl tracking-tight text-gray-900">
        Dashboard Statistics
      </p>
      <Suspense fallback={<Loading text="Loading statistics..." />}>
        <DashboardStats />
      </Suspense>

      {/* Dashboard content */}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 mt-6 items-stretch">
        <div className="flex flex-col">
          <p className="font-semibold text-xl tracking-tight text-gray-900">
            Recent Posts
          </p>
          <Suspense fallback={<Loading text="Loading recent posts..." />}>
            <RecentPosts />
          </Suspense>
        </div>
      
        <div className="flex flex-col">
          <p className="font-semibold text-xl tracking-tight text-gray-900">
            Recent Comments
          </p>
          <Suspense fallback={<Loading text="Loading recent comments..." />}>
            <RecentComments />
          </Suspense>
        </div>
      </div>

      {/* Quick Actions */}
      <QuickActions />
    </main>
  );
}
