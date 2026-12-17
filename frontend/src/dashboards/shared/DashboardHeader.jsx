import { useNavigate } from "react-router-dom";

import {
  Bell,
  Search,
  ChevronDown,
} from "lucide-react";

export default function DashboardHeader({
  title = "Dashboard",
  subtitle = "Welcome back!",
  user,
  role = "customer",
  notificationCount = 0,
}) {
  const navigate = useNavigate();

  const displayName =
    user?.full_name ||
    user?.name ||
    user?.email?.split("@")[0] ||
    (role === "provider" ? "Service Provider" : "Customer");

  const profilePath =
    role === "provider"
      ? "/provider-dashboard/profile"
      : "/customer-dashboard/profile";

  const notificationPath =
    role === "provider"
      ? "/provider-dashboard/notifications"
      : "/customer-dashboard/notifications";

  return (
    <header className="sticky top-0 z-30 border-b border-gray-100 bg-white/95 backdrop-blur-md">
      <div className="flex min-h-20 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">

        {/* LEFT SECTION */}

        <div className="min-w-0 pl-12 lg:pl-0">
          <h1 className="truncate text-xl font-bold text-[#292329] sm:text-2xl">
            {title}
          </h1>

          <p className="hidden text-sm text-gray-500 sm:block">
            {subtitle}
          </p>
        </div>

        {/* RIGHT SECTION */}

        <div className="flex items-center gap-2 sm:gap-4">

          {/* SEARCH */}

          <button
            type="button"
            onClick={() => navigate("/search")}
            className="hidden items-center gap-2 rounded-xl border border-gray-200 px-4 py-2 text-sm text-gray-500 transition hover:border-[#D4A373] hover:bg-[#FFF9F4] md:flex"
          >
            <Search size={17} />
            <span>Find services</span>
          </button>

          {/* NOTIFICATIONS */}

          <button
            type="button"
            onClick={() => navigate(notificationPath)}
            className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 text-gray-600 transition hover:bg-[#FFF9F4] hover:text-[#641E32]"
            aria-label="Notifications"
          >
            <Bell size={20} />

            {notificationCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                {notificationCount > 99
                  ? "99+"
                  : notificationCount}
              </span>
            )}
          </button>

          {/* PROFILE */}

          <button
            type="button"
            onClick={() => navigate(profilePath)}
            className="flex items-center gap-2 rounded-xl p-1.5 transition hover:bg-gray-50 sm:gap-3 sm:px-2"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D4A373] font-semibold text-[#641E32]">
              {displayName.charAt(0).toUpperCase()}
            </div>

            <div className="hidden text-left sm:block">
              <p className="max-w-32 truncate text-sm font-semibold text-gray-800">
                {displayName}
              </p>

              <p className="text-xs capitalize text-gray-500">
                {role}
              </p>
            </div>

            <ChevronDown
              size={16}
              className="hidden text-gray-400 sm:block"
            />
          </button>

        </div>
      </div>
    </header>
  );
}
