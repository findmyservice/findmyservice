import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { supabase } from "../../services/supabase";
import DashboardLoading from "./DashboardLoading";

export default function DashboardProtectedRoute({ allowedRole }) {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [userRole, setUserRole] = useState(null);

  useEffect(() => {
    let mounted = true;

    const checkUser = async () => {
      try {
        const {
          data: { user: authenticatedUser },
          error: authError,
        } = await supabase.auth.getUser();

        if (authError || !authenticatedUser) {
          if (mounted) {
            setUser(null);
            setUserRole(null);
            setLoading(false);
          }
          return;
        }

        const { data: profile, error: profileError } = await supabase
          .from("profiles")
          .select("id, role, full_name, email")
          .eq("id", authenticatedUser.id)
          .maybeSingle();

        if (profileError) {
          console.error("Profile fetch error:", profileError.message);
        }

        if (mounted) {
          setUser({
            ...authenticatedUser,
            ...profile,
            email: authenticatedUser.email,
          });

          setUserRole(profile?.role || null);
          setLoading(false);
        }
      } catch (error) {
        console.error("Authentication check failed:", error);

        if (mounted) {
          setUser(null);
          setUserRole(null);
          setLoading(false);
        }
      }
    };

    checkUser();

    return () => {
      mounted = false;
    };
  }, []);

  if (loading) {
    return <DashboardLoading message="Verifying your account..." />;
  }

  // User is not logged in
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // User role does not match the required role
  if (userRole !== allowedRole) {
    if (userRole === "admin") {
      return <Navigate to="/admin-dashboard" replace />;
    }

    if (userRole === "provider") {
      return <Navigate to="/provider-dashboard" replace />;
    }

    if (userRole === "customer") {
      return <Navigate to="/customer-dashboard" replace />;
    }

    return <Navigate to="/login" replace />;
  }

  // Authorized user
  return <Outlet context={{ user }} />;
}