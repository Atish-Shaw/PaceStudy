import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#08080A] text-white">
        <div className="flex items-center gap-3 font-mono text-sm text-zinc-400">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FC4C02] animate-ping" />
          Loading...
        </div>
      </div>
    );
  }
  if (!user) return <Navigate to="/login" replace />;
  return children;
}
