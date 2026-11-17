import { NavLink, useNavigate } from "react-router";
import { Dialog } from "./Dialog";
import { useRef } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { logoutUser } from "../api/auth.api";

export function Sidebar() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const logoutMutation = useMutation({
    mutationKey: ['admin', 'logout'],
    mutationFn: logoutUser,
    onSuccess: () => {
      queryClient.removeQueries({
        queryKey: ['admin']
      });
      navigate("/login", { replace: true });
    }
  })

  const openLogoutDialog = () => {
    dialogRef.current?.showModal();
  }

  const cancelLogout = () => {
    dialogRef.current?.close();
  }

  const confirmLogout = async () => {
    dialogRef.current?.close();
    await logoutMutation.mutateAsync();
  }

  return (
    <>
      <div className="hidden lg:flex lg:border lg:border-gray-300 lg:bg-gray-50 rounded-2xl p-2 flex-col h-full">
        <aside className="flex flex-col h-full">

          {/* Header / Brand */}
          <div className="flex items-center gap-3 px-4 py-5">
            <span className="material-symbols-rounded text-gray-800 text-2xl">
              stylus_fountain_pen
            </span>

            <div>
              <h1 className="font-semibold text-xl tracking-tight text-gray-900">
                Karma's Blog
              </h1>
              <p className="text-xs font-medium text-gray-500 mt-0.5">
                Admin Panel
              </p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 mt-5 px-2">
            <p className="px-3 mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
              Menu
            </p>

            <ul className="space-y-1">
              <li>
                <NavLink
                  to="dashboard"
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive
                      ? "bg-gray-200 text-gray-950"
                      : "text-gray-600 hover:bg-gray-200/70 hover:text-gray-900"
                    }`
                  }
                >
                  <span className="material-symbols-rounded text-xl">
                    dashboard
                  </span>
                  Dashboard
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="posts"
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive
                      ? "bg-gray-200 text-gray-950"
                      : "text-gray-600 hover:bg-gray-200/70 hover:text-gray-900"
                    }`
                  }
                >
                  <span className="material-symbols-rounded text-xl">
                    dynamic_feed
                  </span>
                  Posts
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="users"
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive
                      ? "bg-gray-200 text-gray-950"
                      : "text-gray-600 hover:bg-gray-200/70 hover:text-gray-900"
                    }`
                  }
                >
                  <span className="material-symbols-rounded text-xl">
                    groups
                  </span>
                  Users
                </NavLink>
              </li>
            </ul>
          </nav>

          {/* Footer / Logout */}
          <div className="border-t border-gray-300 pt-3 mt-auto px-2">
            <button
              className="flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-200/70 hover:text-gray-900 transition-colors cursor-pointer"
              onClick={openLogoutDialog}
            >
              <span>Logout</span>
              <span className="material-symbols-rounded text-xl">
                logout
              </span>
            </button>
          </div>

        </aside>
      </div>

      <Dialog
        ref={dialogRef}
        cancelLogout={cancelLogout}
        confirmLogout={confirmLogout}
      />
    </>

  )
}