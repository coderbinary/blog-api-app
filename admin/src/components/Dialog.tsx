
import { forwardRef } from "react";
import type { DialogProps } from "../types";

export const Dialog = forwardRef<HTMLDialogElement, DialogProps>(
  function Dialog({ cancelLogout, confirmLogout }, ref) {
    return (
      <dialog
        ref={ref}
        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
        w-[calc(100%-2rem)] max-w-sm rounded-2xl border border-gray-200
        bg-gray-50 p-0 text-gray-900 shadow-xl
        backdrop:bg-black/30 backdrop:backdrop-blur-sm"
      >
        <div className="p-6">

          {/* Icon */}
          <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-red-50">
            <span className="material-symbols-rounded text-2xl text-red-600">
              logout
            </span>
          </div>

          {/* Content */}
          <div className="mt-4 text-center">
            <h2 className="text-lg font-semibold tracking-tight">
              Log out?
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-gray-500">
              Are you sure you want to log out of your admin account?
            </p>
          </div>

          {/* Actions */}
          <div className="mt-7 flex gap-3">
            <button
              onClick={cancelLogout}
              className="flex-1 rounded-lg border border-gray-300
              bg-white px-4 py-2.5 text-sm font-medium text-gray-700
              hover:bg-gray-100 transition-colors cursor-pointer"
            >
              Cancel
            </button>

            <button
              onClick={confirmLogout}
              className="flex-1 rounded-lg bg-red-600 px-4 py-2.5
              text-sm font-medium text-white hover:bg-red-700
              transition-colors cursor-pointer"
            >
              Log out
            </button>
          </div>

        </div>
      </dialog>
    );
  }
);
