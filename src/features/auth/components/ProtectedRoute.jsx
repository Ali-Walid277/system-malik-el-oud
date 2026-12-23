import { useEffect } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import useAuthStore from "../../../store/useAuthStore";
import { getCurrentUser } from "../services/authService";

function ProtectedRoute() {
  const token = useAuthStore((state) => state.token);
  const logout = useAuthStore((state) => state.logout);

  const { isPending, isError, error, refetch } = useQuery({
    queryKey: ["auth", "me"],
    queryFn: getCurrentUser,
    enabled: Boolean(token),
    retry: 1,
    staleTime: 1000 * 60,
  });

  const isUnauthorized = error?.response?.status === 401;

  useEffect(() => {
    if (isUnauthorized) {
      logout();
    }
  }, [isUnauthorized, logout]);

  if (!token || isUnauthorized) {
    return <Navigate to="/login" replace />;
  }

  if (isPending) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4">
        <div className="flex w-full max-w-sm flex-col items-center rounded-2xl border border-border bg-surface p-10 text-center shadow-lg">
          <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gray-950 p-2">
            <img src="logo without back ground.jpg" alt="logo" />
          </div>

          <h1 className="text-xl font-bold tracking-wide text-text-primary">
            MALIK EL OUD
          </h1>

          <p className="mt-2 text-sm text-text-secondary">أهلاً بك من جديد</p>

          <div className="my-8 h-10 w-10 animate-spin rounded-full border-4 border-border border-t-primary" />

          <p className="font-medium text-text-primary">جاري التحقق من جلستك</p>

          <p className="mt-2 text-xs text-text-secondary">
            لحظات قليلة ونكون جاهزين
          </p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background">
        <p className="text-text-primary">
          تعذر التحقق من الجلسة. تأكد من اتصال الإنترنت.
        </p>

        <button
          type="button"
          onClick={() => refetch()}
          className="rounded-lg bg-primary px-5 py-2 text-white"
        >
          إعادة المحاولة
        </button>
      </div>
    );
  }

  return <Outlet />;
}

export default ProtectedRoute;
