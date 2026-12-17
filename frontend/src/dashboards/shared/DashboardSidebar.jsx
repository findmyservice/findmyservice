import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  Search,
  ClipboardList,
  CalendarDays,
  Bell,
  UserRound,
  LockKeyhole,
  Settings,
  Star,
  BriefcaseBusiness,
  X,
  Menu,
  LogOut,
  Loader2,
} from "lucide-react";

import { supabase } from "../../services/supabase";

// ==========================================
// CUSTOMER MENU
// ==========================================

const customerMenu = [
  { label: "Dashboard", path: "/customer-dashboard", icon: LayoutDashboard },
  { label: "Find Services", path: "/search", icon: Search },
  { label: "My Requests", path: "/customer-dashboard/requests", icon: ClipboardList },
  { label: "My Bookings", path: "/customer-dashboard/bookings", icon: CalendarDays },
  { label: "Notifications", path: "/customer-dashboard/notifications", icon: Bell },
  { label: "My Profile", path: "/customer-dashboard/profile", icon: UserRound },
  { label: "Change Password", path: "/customer-dashboard/change-password", icon: LockKeyhole },
  { label: "Settings", path: "/customer-dashboard/settings", icon: Settings },
];

// ==========================================
// PROVIDER MENU
// ==========================================

const providerMenu = [
  { label: "Dashboard", path: "/provider-dashboard", icon: LayoutDashboard },
  { label: "New Requests", path: "/provider-dashboard/requests", icon: ClipboardList },
  { label: "My Jobs", path: "/provider-dashboard/jobs", icon: BriefcaseBusiness },
  { label: "My Schedule", path: "/provider-dashboard/schedule", icon: CalendarDays },
  { label: "Reviews", path: "/provider-dashboard/reviews", icon: Star },
  { label: "Notifications", path: "/provider-dashboard/notifications", icon: Bell },
  { label: "My Profile", path: "/provider-dashboard/profile", icon: UserRound },
  { label: "Change Password", path: "/provider-dashboard/change-password", icon: LockKeyhole },
  { label: "Settings", path: "/provider-dashboard/settings", icon: Settings },
];

// ==========================================
// DASHBOARD SIDEBAR
// ==========================================

export default function DashboardSidebar({ role = "customer", user }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const navigate = useNavigate();

  const isProvider = role === "provider";
  const menuItems = isProvider ? providerMenu : customerMenu;

  // ==========================================
  // LOGOUT
  // ==========================================

  const handleLogout = async () => {
    if (!window.confirm("Are you sure you want to logout?")) return;

    try {
      setLoggingOut(true);

      const { error } = await supabase.auth.signOut();

      if (error) throw error;

      setMobileOpen(false);
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout error:", error.message);
      alert("Unable to logout. Please try again.");
    } finally {
      setLoggingOut(false);
    }
  };

  // ==========================================
  // USER INFORMATION
  // ==========================================

  const displayName =
    user?.full_name ||
    user?.name ||
    user?.email?.split("@")[0] ||
    (isProvider ? "Service Provider" : "Customer");

  const displayEmail = user?.email || "";

  // ==========================================
  // SIDEBAR
  // ==========================================

  return (
    <>
      {/* MOBILE MENU BUTTON */}

      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        aria-label="Open sidebar"
        style={{
          display: "none",
        }}
        className="fixed left-4 top-4 z-[100001] h-11 w-11 items-center justify-center rounded-xl bg-[#641E32] text-white shadow-lg max-lg:!flex lg:!hidden"
      >
        <Menu size={22} />
      </button>

      {/* MOBILE OVERLAY */}

      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-[99998] bg-black/50 lg:hidden"
        />
      )}

      {/* SIDEBAR */}

      <aside
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          bottom: 0,
          width: "288px",
          height: "100vh",
          zIndex: 99999,
          backgroundColor: "#641E32",
          color: "#FFFFFF",
          display: "flex",
          flexDirection: "column",
          transform: mobileOpen ? "translateX(0)" : undefined,
          transition: "transform 300ms ease",
        }}
        className={`max-lg:!fixed max-lg:!top-0 max-lg:!bottom-0 ${
          mobileOpen
            ? "max-lg:!translate-x-0"
            : "max-lg:!-translate-x-full"
        }`}
      >
        {/* BRAND */}

        <div className="flex h-20 shrink-0 items-center justify-between border-b border-white/10 px-5">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#D4A373]">
              <img
                src="/logo.png"
                alt="Find My Service"
                className="h-full w-full object-contain"
              />
            </div>

            <div className="min-w-0">
              <h1 className="truncate text-lg font-bold tracking-wide">
                Find My Service
              </h1>

              <p className="text-xs text-white/60">
                {isProvider ? "Provider Portal" : "Customer Portal"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close sidebar"
            className="ml-2 rounded-lg p-2 text-white/70 hover:bg-white/10 lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* USER PROFILE */}

        <div className="mx-4 mt-6 shrink-0 rounded-2xl bg-white/10 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#D4A373] font-bold text-[#641E32]">
              {displayName.charAt(0).toUpperCase()}
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">
                {displayName}
              </p>

              <p className="truncate text-xs text-white/60">
                {displayEmail}
              </p>
            </div>
          </div>

          <div className="mt-3 inline-flex rounded-full bg-white/10 px-3 py-1 text-xs capitalize text-[#D4A373]">
            {role}
          </div>
        </div>

        {/* NAVIGATION */}

        <nav className="mt-6 min-h-0 flex-1 overflow-y-auto px-4 pb-4">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-widest text-white/40">
            Main Menu
          </p>

          <div className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={
                    item.path === "/customer-dashboard" ||
                    item.path === "/provider-dashboard"
                  }
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all ${
                      isActive
                        ? "bg-[#D4A373] text-[#641E32] shadow-md"
                        : "text-white/75 hover:bg-white/10 hover:text-white"
                    }`
                  }
                >
                  <Icon size={19} />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </div>
        </nav>

        {/* FOOTER */}

        <div className="shrink-0 border-t border-white/10 p-4">
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-white/80 transition-all hover:bg-red-500/20 hover:text-white disabled:opacity-60"
          >
            {loggingOut ? (
              <Loader2 size={19} className="animate-spin" />
            ) : (
              <LogOut size={19} />
            )}

            <span>
              {loggingOut ? "Logging out..." : "Logout"}
            </span>
          </button>

          <p className="mt-3 text-center text-xs text-white/35">
            Find My Service © 2026
          </p>
        </div>
      </aside>
    </>
  );
}
