import { useEffect, useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  Users,
  UserCheck,
  Layers,
  ClipboardList,
  Menu,
  X,
  ShieldCheck,
  Bell,
  Trash2,
  RefreshCw,
  Clock,
  BarChart3,
  Settings,
  LogOut,
} from "lucide-react";

import { supabase } from "../../services/supabase";

// ==========================================
// ADMIN MENU ITEMS
// ==========================================

const menuItems = [
  {
    name: "Dashboard",
    path: "/admin-dashboard",
    icon: LayoutDashboard,
    end: true,
  },
  {
    name: "Users",
    path: "/admin-dashboard/users",
    icon: Users,
  },
  {
    name: "Providers",
    path: "/admin-dashboard/providers",
    icon: UserCheck,
  },
  {
    name: "Services",
    path: "/admin-dashboard/categories",
    icon: Layers,
  },
  {
    name: "Service Requests",
    path: "/admin-dashboard/requests",
    icon: ClipboardList,
  },
  {
    name: "Analytics",
    path: "/admin-dashboard/analytics",
    icon: BarChart3,
  },
  {
    name: "Settings",
    path: "/admin-dashboard/settings",
    icon: Settings,
  },
];

// ==========================================
// ADMIN LAYOUT
// ==========================================

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [notificationOpen, setNotificationOpen] = useState(false);

  const [notifications, setNotifications] = useState([]);

  const [unreadCount, setUnreadCount] = useState(0);

  const [notificationLoading, setNotificationLoading] = useState(false);

  const [loggingOut, setLoggingOut] = useState(false);

  const navigate = useNavigate();

  // ==========================================
  // FETCH NOTIFICATIONS
  // ==========================================

  const fetchNotifications = async () => {
    setNotificationLoading(true);

    try {
      const { data, error } = await supabase
        .from("notifications")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(5);

      if (error) {
        throw error;
      }

      setNotifications(data || []);

      const { count, error: countError } = await supabase
        .from("notifications")
        .select("*", { count: "exact", head: true })
        .eq("is_read", false);

      if (countError) {
        throw countError;
      }

      setUnreadCount(count || 0);
    } catch (error) {
      console.error("Notification fetch error:", error);
    } finally {
      setNotificationLoading(false);
    }
  };

  // ==========================================
  // LOAD NOTIFICATIONS
  // REFRESH EVERY 30 SECONDS
  // ==========================================

  useEffect(() => {
    fetchNotifications();

    const interval = setInterval(() => {
      fetchNotifications();
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  // ==========================================
  // MARK NOTIFICATION AS READ
  // ==========================================

  const markAsRead = async (notification) => {
    if (notification.is_read) return true;

    const { error } = await supabase
      .from("notifications")
      .update({ is_read: true })
      .eq("id", notification.id);

    if (error) {
      console.error("Mark notification as read error:", error);
      return false;
    }

    setNotifications((prev) =>
      prev.map((item) =>
        item.id === notification.id
          ? { ...item, is_read: true }
          : item
      )
    );

    setUnreadCount((prev) => Math.max(prev - 1, 0));

    return true;
  };

  // ==========================================
  // OPEN NOTIFICATION
  // ==========================================

  const openNotification = async (notification) => {
    const success = await markAsRead(notification);

    if (!success) {
      return;
    }

    setNotificationOpen(false);

    navigate("/admin-dashboard/notifications");
  };

  // ==========================================
  // DELETE NOTIFICATION
  // ==========================================

  const deleteNotification = async (id) => {
    const notification = notifications.find(
      (item) => item.id === id
    );

    const { error } = await supabase
      .from("notifications")
      .delete()
      .eq("id", id);

    if (error) {
      console.error("Delete notification error:", error);

      alert("Unable to delete notification.");

      return;
    }

    setNotifications((prev) =>
      prev.filter((item) => item.id !== id)
    );

    if (notification && !notification.is_read) {
      setUnreadCount((prev) => Math.max(prev - 1, 0));
    }
  };

  // ==========================================
  // FORMAT NOTIFICATION TIME
  // ==========================================

  const formatTime = (date) => {
    if (!date) return "";

    const created = new Date(date);

    const now = new Date();

    const difference = Math.floor(
      (now - created) / 1000
    );

    if (difference < 60) return "Just now";

    if (difference < 3600) {
      return `${Math.floor(difference / 60)}m ago`;
    }

    if (difference < 86400) {
      return `${Math.floor(difference / 3600)}h ago`;
    }

    if (difference < 604800) {
      return `${Math.floor(difference / 86400)}d ago`;
    }

    return created.toLocaleDateString("en-IN");
  };

  // ==========================================
  // VIEW ALL NOTIFICATIONS
  // ==========================================

  const viewAllNotifications = () => {
    setNotificationOpen(false);

    setSidebarOpen(false);

    navigate("/admin-dashboard/notifications");
  };

  // ==========================================
  // LOGOUT ADMIN
  // ==========================================

  const handleLogout = async () => {
    if (loggingOut) return;

    const confirmed = window.confirm(
      "Are you sure you want to logout from the Admin Dashboard?"
    );

    if (!confirmed) return;

    setLoggingOut(true);

    try {
      const { error } = await supabase.auth.signOut();

      if (error) {
        throw error;
      }

      setSidebarOpen(false);

      setNotificationOpen(false);

      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout error:", error);

      alert(error.message || "Unable to logout. Please try again.");

      setLoggingOut(false);
    }
  };

  // ==========================================
  // SIDEBAR NAVIGATION
  // ==========================================

  const renderMenuItems = () => {
    return menuItems.map((item) => {
      const Icon = item.icon;

      return (
        <NavLink
          key={item.name}
          to={item.path}
          end={item.end}
          onClick={() => setSidebarOpen(false)}
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
            ${
              isActive
                ? "bg-[#D4A373] text-[#641E32] font-semibold shadow-md"
                : "text-white/80 hover:bg-white/10 hover:text-white"
            }`
          }
        >
          <Icon size={20} />

          <span>{item.name}</span>
        </NavLink>
      );
    });
  };

  // ==========================================
  // NOTIFICATION DROPDOWN PROPS
  // ==========================================

  const notificationDropdownProps = {
    notifications,
    loading: notificationLoading,
    unreadCount,
    onRefresh: fetchNotifications,
    onOpen: openNotification,
    onDelete: deleteNotification,
    onViewAll: viewAllNotifications,
    formatTime,
  };

  // ==========================================
  // MAIN LAYOUT
  // ==========================================

  return (
    <div className="min-h-screen bg-[#FFF9F4] flex">

      {/* ==================================
          MOBILE HEADER
      ================================== */}

      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">

        <div className="flex items-center gap-2">
          <ShieldCheck
            className="text-[#641E32]"
            size={24}
          />

          <span className="font-bold text-[#641E32]">
            Admin Panel
          </span>
        </div>

        <div className="flex items-center gap-2">

          {/* Mobile Notification Bell */}

          <div className="relative">
            <button
              onClick={() =>
                setNotificationOpen((prev) => !prev)
              }
              className="relative p-2 rounded-lg hover:bg-gray-100 text-[#641E32]"
              aria-label="Notifications"
            >
              <Bell size={22} />

              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 flex items-center justify-center rounded-full bg-red-500 text-white text-[10px] font-bold">
                  {unreadCount > 99 ? "99+" : unreadCount}
                </span>
              )}
            </button>

            {notificationOpen && (
              <NotificationDropdown
                {...notificationDropdownProps}
              />
            )}
          </div>

          {/* Mobile Menu Button */}

          <button
            onClick={() =>
              setSidebarOpen((prev) => !prev)
            }
            className="p-2 rounded-lg hover:bg-gray-100"
            aria-label="Toggle navigation"
          >
            {sidebarOpen ? (
              <X size={24} />
            ) : (
              <Menu size={24} />
            )}
          </button>

        </div>
      </div>

      {/* ==================================
          DESKTOP HEADER
      ================================== */}

      <header className="hidden lg:flex fixed top-0 right-0 z-40 h-16 w-[calc(100%-18rem)] items-center justify-end border-b border-gray-200 bg-white px-8">

        <div className="relative">

          <button
            onClick={() =>
              setNotificationOpen((prev) => !prev)
            }
            className="relative rounded-xl p-3 text-[#641E32] transition hover:bg-[#FFF9F4]"
            aria-label="Notifications"
          >
            <Bell size={22} />

            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 flex items-center justify-center rounded-full bg-red-500 text-white text-[10px] font-bold">
                {unreadCount > 99 ? "99+" : unreadCount}
              </span>
            )}
          </button>

          {notificationOpen && (
            <NotificationDropdown
              {...notificationDropdownProps}
            />
          )}

        </div>
      </header>

      {/* ==================================
          MOBILE OVERLAY
      ================================== */}

      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ==================================
          SIDEBAR
      ================================== */}

      <aside
        className={`fixed top-0 left-0 z-50 h-screen w-72 bg-[#641E32] text-white transform transition-transform duration-300 flex flex-col
        ${
          sidebarOpen
            ? "translate-x-0"
            : "-translate-x-full"
        }
        lg:translate-x-0`}
      >

        {/* Sidebar Header */}

        <div className="h-20 shrink-0 flex items-center px-6 border-b border-white/10">

          <div className="flex items-center gap-3">

            <div className="bg-[#D4A373] p-2 rounded-xl">
              <ShieldCheck
                className="text-[#641E32]"
                size={24}
              />
            </div>

            <div>
              <h1 className="text-xl font-bold">
                Find My Service
              </h1>

              <p className="text-xs text-white/60">
                Admin Panel
              </p>
            </div>

          </div>
        </div>

        {/* Navigation */}

        <nav className="flex-1 overflow-y-auto p-4 space-y-2">
          {renderMenuItems()}
        </nav>

        {/* ==================================
            SIDEBAR FOOTER
            LOGOUT BUTTON
        ================================== */}

        <div className="shrink-0 p-5 border-t border-white/10">

          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-red-200 transition hover:bg-red-500/20 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            <LogOut size={20} />

            <span className="font-semibold">
              {loggingOut ? "Logging out..." : "Logout"}
            </span>
          </button>

          <p className="mt-3 text-xs text-white/50">
            Find My Service · Admin
          </p>

        </div>

      </aside>

      {/* ==================================
          MAIN CONTENT
      ================================== */}

      <main className="flex-1 min-w-0 pt-16 lg:pt-16 lg:ml-72">

        <div className="w-full p-4 sm:p-6 lg:p-8">
          <Outlet />
        </div>

      </main>

    </div>
  );
}

// ==========================================
// NOTIFICATION DROPDOWN COMPONENT
// ==========================================

function NotificationDropdown({
  notifications,
  loading,
  unreadCount,
  onRefresh,
  onOpen,
  onDelete,
  onViewAll,
  formatTime,
}) {
  return (
    <div className="absolute right-0 top-12 z-[100] w-[350px] max-w-[calc(100vw-24px)] overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-2xl">

      {/* Dropdown Header */}

      <div className="flex items-center justify-between bg-[#641E32] px-4 py-4 text-white">

        <div>
          <h3 className="font-bold">
            Notifications
          </h3>

          <p className="text-xs text-white/70">
            {unreadCount} unread notification
            {unreadCount !== 1 ? "s" : ""}
          </p>
        </div>

        <button
          onClick={onRefresh}
          disabled={loading}
          className="rounded-lg p-2 hover:bg-white/10 disabled:opacity-50"
          title="Refresh notifications"
          aria-label="Refresh notifications"
        >
          <RefreshCw
            size={17}
            className={loading ? "animate-spin" : ""}
          />
        </button>

      </div>

      {/* Notification List */}

      <div className="max-h-[400px] overflow-y-auto">

        {loading ? (
          <div className="py-10 text-center text-sm text-gray-400">
            Loading notifications...
          </div>
        ) : notifications.length === 0 ? (
          <div className="py-12 text-center">

            <Bell
              size={32}
              className="mx-auto text-gray-300"
            />

            <p className="mt-3 text-sm text-gray-500">
              No notifications yet
            </p>

          </div>
        ) : (
          notifications.map((notification) => (
            <div
              key={notification.id}
              className={`group relative border-b border-gray-100 transition hover:bg-[#FFF9F4] ${
                !notification.is_read
                  ? "bg-[#FFF9F4]"
                  : "bg-white"
              }`}
            >

              {/* Notification Content */}

              <button
                onClick={() => onOpen(notification)}
                className="w-full px-4 py-4 text-left"
              >

                <div className="flex gap-3">

                  <div className="mt-1">
                    {!notification.is_read ? (
                      <span className="block h-2.5 w-2.5 rounded-full bg-[#641E32]" />
                    ) : (
                      <span className="block h-2.5 w-2.5 rounded-full bg-gray-200" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">

                    <p className="text-sm font-semibold text-gray-800">
                      {notification.title || "Notification"}
                    </p>

                    <p className="mt-1 line-clamp-2 text-xs leading-5 text-gray-500">
                      {notification.message || ""}
                    </p>

                    <div className="mt-2 flex items-center gap-1 text-[11px] text-gray-400">
                      <Clock size={12} />

                      {formatTime(notification.created_at)}
                    </div>

                  </div>

                </div>

              </button>

              {/* Delete Button */}

              <button
                onClick={() => onDelete(notification.id)}
                className="absolute right-2 top-2 rounded-lg p-1.5 text-gray-400 opacity-100 transition hover:bg-red-50 hover:text-red-600 sm:opacity-0 sm:group-hover:opacity-100"
                title="Delete notification"
                aria-label="Delete notification"
              >
                <Trash2 size={14} />
              </button>

            </div>
          ))
        )}

      </div>

      {/* Dropdown Footer */}

      <button
        onClick={onViewAll}
        className="w-full border-t border-gray-100 bg-gray-50 px-4 py-3 text-sm font-semibold text-[#641E32] transition hover:bg-[#FFF9F4]"
      >
        View All Notifications →
      </button>

    </div>
  );
}