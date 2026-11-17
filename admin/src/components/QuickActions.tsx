
import { Link } from "react-router";

const actions = [
  {
    title: "Create Post",
    description: "Write and publish a new post",
    to: "/posts/create",
  },
  {
    title: "Manage Posts",
    description: "Edit or delete existing posts",
    to: "/posts",
  },
  {
    title: "Manage Users",
    description: "View and manage registered users",
    to: "/users",
  },
];

export function QuickActions() {
  return (
    <section className="mt-6">
      <h2 className="font-semibold text-xl tracking-tight text-gray-900">
        Quick Actions
      </h2>

      <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
        {actions.map((action) => (
          <Link
            key={action.title}
            to={action.to}
            className="group flex flex-col justify-between rounded-xl border border-gray-300/70 bg-white/60 p-4 transition hover:border-gray-400 hover:bg-white"
          >
            <div>
              <h3 className="text-sm font-semibold text-gray-900">
                {action.title}
              </h3>
              <p className="mt-1 text-xs text-gray-500">
                {action.description}
              </p>
            </div>

            <span className="mt-4 text-xs font-semibold text-gray-600 transition group-hover:text-gray-900">
              Open <span aria-hidden="true">→</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
