import { useForm } from "react-hook-form";
import type { LoginInfo } from "../types";
import { LoginValidation } from "../validation";
import { useMutation, useQuery } from "@tanstack/react-query";
import { getAdmin, loginUser } from "../api/auth.api";
import { Navigate, useNavigate } from "react-router";

export function Login() {
  const { data } = useQuery({
    queryKey: ["admin", "me"],
    queryFn: getAdmin,
    staleTime: 1000 * 60 * 5,
    retry: 0,
  });

  const navigate = useNavigate();

  const loginMutation = useMutation({
    mutationKey: ["admin", "login"],
    mutationFn: loginUser,
    onSuccess: () => {
      navigate("/");
    },
  });

  const submitForm = async (data: LoginInfo) => {
    await loginMutation.mutateAsync(data);
  };

  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitting, isDirty },
  } = useForm<LoginInfo>({
    mode: "onChange",
    defaultValues: {
      username: "",
      password: "",
    },
  });

  if (data?.success) return <Navigate to="/" replace />;

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-4 text-gray-900">

      <div className="w-full max-w-md rounded-2xl border border-gray-300 bg-gray-50 p-8 sm:p-10 shadow-sm">

        {/* Branding */}
        <div className="flex flex-col items-center mb-8">
          <div className="flex size-14 items-center justify-center rounded-xl bg-gray-200 mb-4">
            <span className="material-symbols-rounded text-3xl text-gray-800">
              stylus_fountain_pen
            </span>
          </div>

          <h1 className="text-2xl font-semibold tracking-tight">
            Karma's Blog
          </h1>

          <p className="text-sm text-gray-500 mt-1">
            Admin Panel
          </p>
        </div>

        {/* Heading */}
        <div className="mb-7">
          <h2 className="text-xl font-semibold tracking-tight">
            Welcome back
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Sign in to manage your blog.
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit(submitForm)} className="flex flex-col gap-5">

          {/* Username */}
          <div className="flex flex-col gap-2">
            <label
              htmlFor="username"
              className="text-sm font-medium text-gray-700"
            >
              Username
            </label>

            <div className="relative">
              <span className="material-symbols-rounded absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl">
                person
              </span>

              <input
                id="username"
                type="text"
                autoComplete="username"
                placeholder="Enter your username"
                {...register("username", LoginValidation.username)}
                className={`w-full rounded-lg border bg-white py-2.5 pl-10 pr-3 text-sm outline-none transition-colors placeholder:text-gray-400 focus:border-gray-500 focus:ring-2 focus:ring-gray-200 ${
                  errors.username
                    ? "border-red-400"
                    : "border-gray-300"
                }`}
              />
            </div>

            {errors.username && (
              <p className="text-xs text-red-600">
                {errors.username.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="flex flex-col gap-2">
            <label
              htmlFor="password"
              className="text-sm font-medium text-gray-700"
            >
              Password
            </label>

            <div className="relative">
              <span className="material-symbols-rounded absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl">
                lock
              </span>

              <input
                id="password"
                type="password"
                autoComplete="current-password"
                placeholder="Enter your password"
                {...register("password", LoginValidation.password)}
                className={`w-full rounded-lg border bg-white py-2.5 pl-10 pr-3 text-sm outline-none transition-colors placeholder:text-gray-400 focus:border-gray-500 focus:ring-2 focus:ring-gray-200 ${
                  errors.password
                    ? "border-red-400"
                    : "border-gray-300"
                }`}
              />
            </div>

            {errors.password && (
              <p className="text-xs text-red-600">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Server Error */}
          {loginMutation.isError && (
            <p className="text-sm text-red-600">
              Login failed. Please check your credentials and try again.
            </p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={!isValid || isSubmitting || !isDirty || loginMutation.isPending}
            className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-gray-700 active:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loginMutation.isPending ? (
              <>
                <span className="material-symbols-rounded animate-spin text-lg">
                  progress_activity
                </span>
                Signing in...
              </>
            ) : (
              <>
                Sign in
                <span className="material-symbols-rounded text-lg">
                  arrow_forward
                </span>
              </>
            )}
          </button>
        </form>

        {/* Footer */}
        <div className="mt-8 border-t border-gray-200 pt-5 text-center">
          <p className="text-xs text-gray-400">
            Authorized access only
          </p>
        </div>

      </div>
    </main>
  );
}
