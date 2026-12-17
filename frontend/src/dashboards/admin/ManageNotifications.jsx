import { useEffect, useState } from "react";
import { supabase } from "../../services/supabase";
import {
  Bell,
  Search,
  RefreshCw,
  Trash2,
  CheckCheck,
  AlertCircle,
  Clock,
  User,
  ClipboardList,
  CheckCircle,
  Info,
  BellRing,
} from "lucide-react";

export default function ManageNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  // Fetch notifications
  const fetchNotifications = async () => {
    setLoading(true);
    setError("");

    try {
      const { data, error } = await supabase
        .from("notifications")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;

      setNotifications(data || []);
    } catch (err) {
      console.error("Notification fetch error:", err);
      setError(err.message || "Failed to load notifications.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  // Notification icon
  const getNotificationIcon = (type) => {
    const normalizedType = (type || "").toLowerCase();

    if (normalizedType.includes("user")) return User;
    if (normalizedType.includes("request")) return ClipboardList;
    if (normalizedType.includes("complete")) return CheckCircle;
    if (normalizedType.includes("alert")) return AlertCircle;

    return Bell;
  };

  // Notification color
  const getNotificationColor = (type) => {
    const normalizedType = (type || "").toLowerCase();

    if (normalizedType.includes("user"))
      return "bg-blue-100 text-blue-700";

    if (normalizedType.includes("request"))
      return "bg-purple-100 text-purple-700";

    if (normalizedType.includes("complete"))
      return "bg-green-100 text-green-700";

    if (normalizedType.includes("alert"))
      return "bg-red-100 text-red-700";

    return "bg-[#D4A373]/20 text-[#641E32]";
  };

  // Statistics
  const totalNotifications = notifications.length;

  const unreadNotifications = notifications.filter(
    (notification) => !notification.is_read
  ).length;

  const readNotifications = notifications.filter(
    (notification) => notification.is_read
  ).length;

  // Search and filtering
  const filteredNotifications = notifications.filter((notification) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      (notification.title || "").toLowerCase().includes(searchText) ||
      (notification.message || "").toLowerCase().includes(searchText) ||
      (notification.type || "").toLowerCase().includes(searchText);

    const matchesFilter =
      filter === "all" ||
      (filter === "unread" && !notification.is_read) ||
      (filter === "read" && notification.is_read);

    return matchesSearch && matchesFilter;
  });

  // Mark one notification as read
  const markAsRead = async (notification) => {
    if (notification.is_read) return;

    const { error } = await supabase
      .from("notifications")
      .update({ is_read: true })
      .eq("id", notification.id);

    if (error) {
      alert(error.message);
      return;
    }

    setNotifications((previous) =>
      previous.map((item) =>
        item.id === notification.id
          ? { ...item, is_read: true }
          : item
      )
    );
  };

  // Mark all as read
  const markAllAsRead = async () => {
    if (unreadNotifications === 0) return;

    const confirmAction = window.confirm(
      "Mark all notifications as read?"
    );

    if (!confirmAction) return;

    const unreadIds = notifications
      .filter((notification) => !notification.is_read)
      .map((notification) => notification.id);

    const { error } = await supabase
      .from("notifications")
      .update({ is_read: true })
      .in("id", unreadIds);

    if (error) {
      alert(error.message);
      return;
    }

    setNotifications((previous) =>
      previous.map((notification) => ({
        ...notification,
        is_read: true,
      }))
    );
  };

  // Delete notification
  const deleteNotification = async (notification) => {
    const confirmDelete = window.confirm(
      `Delete notification "${notification.title}"?`
    );

    if (!confirmDelete) return;

    const { error } = await supabase
      .from("notifications")
      .delete()
      .eq("id", notification.id);

    if (error) {
      alert(error.message);
      return;
    }

    setNotifications((previous) =>
      previous.filter((item) => item.id !== notification.id)
    );
  };

  // Delete all notifications
  const deleteAllNotifications = async () => {
    if (notifications.length === 0) return;

    const confirmDelete = window.confirm(
      "Are you sure you want to delete ALL notifications? This action cannot be undone."
    );

    if (!confirmDelete) return;

    const { error } = await supabase
      .from("notifications")
      .delete()
      .not("id", "is", null);

    if (error) {
      alert(error.message);
      return;
    }

    setNotifications([]);
  };

  // Date formatting
  const formatDate = (date) => {
    if (!date) return "Unknown date";

    return new Date(date).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-[#FFF9F4] p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-sm font-semibold tracking-wider text-[#D4A373]">
            ADMIN CENTER
          </p>

          <h1 className="text-3xl font-bold text-[#641E32]">
            Notifications
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Monitor important platform activities and notifications.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={fetchNotifications}
            disabled={loading}
            className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 font-medium text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
          >
            <RefreshCw
              size={18}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>

          <button
            onClick={markAllAsRead}
            disabled={unreadNotifications === 0}
            className="flex items-center gap-2 rounded-xl bg-[#641E32] px-4 py-3 font-medium text-white transition hover:bg-[#4E1727] disabled:opacity-50"
          >
            <CheckCheck size={18} />
            Mark All Read
          </button>
        </div>
      </div>

      {/* Statistics */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          {
            label: "Total Notifications",
            value: totalNotifications,
            icon: Bell,
            color: "#641E32",
          },
          {
            label: "Unread",
            value: unreadNotifications,
            icon: BellRing,
            color: "#D97706",
          },
          {
            label: "Read",
            value: readNotifications,
            icon: CheckCheck,
            color: "#16A34A",
          },
        ].map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.label}
              className="rounded-2xl border border-[#E9D8CC] bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{card.label}</p>
                  <h2 className="mt-2 text-3xl font-bold text-[#292329]">
                    {loading ? "..." : card.value}
                  </h2>
                </div>

                <div
                  className="rounded-xl p-3"
                  style={{
                    backgroundColor: `${card.color}15`,
                    color: card.color,
                  }}
                >
                  <Icon size={23} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Search and Filter */}
      <div className="mb-6 rounded-2xl border border-[#E9D8CC] bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-3 lg:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search notifications..."
              className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 outline-none transition focus:border-[#641E32]"
            />
          </div>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-[#641E32] lg:w-52"
          >
            <option value="all">All Notifications</option>
            <option value="unread">Unread</option>
            <option value="read">Read</option>
          </select>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
          <AlertCircle size={20} />
          <div>
            <p className="font-semibold">Notification Error</p>
            <p className="mt-1 text-sm">{error}</p>
          </div>
        </div>
      )}

      {/* Notification List */}
      <div className="overflow-hidden rounded-2xl border border-[#E9D8CC] bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-3 border-b border-gray-100 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-bold text-[#641E32]">
              Notification Activity
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              {filteredNotifications.length} notification(s)
            </p>
          </div>

          {notifications.length > 0 && (
            <button
              onClick={deleteAllNotifications}
              className="flex items-center justify-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
            >
              <Trash2 size={16} />
              Delete All
            </button>
          )}
        </div>

        {loading ? (
          <div className="py-16 text-center text-gray-500">
            Loading notifications...
          </div>
        ) : filteredNotifications.length === 0 ? (
          <div className="py-16 text-center">
            <Bell size={45} className="mx-auto text-gray-300" />

            <h3 className="mt-4 font-semibold text-gray-700">
              No notifications found
            </h3>

            <p className="mt-2 text-sm text-gray-400">
              Your notification activity will appear here.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {filteredNotifications.map((notification) => {
              const Icon = getNotificationIcon(notification.type);

              return (
                <div
                  key={notification.id}
                  className={`flex flex-col gap-4 p-5 transition sm:flex-row sm:items-start ${
                    notification.is_read
                      ? "bg-white"
                      : "bg-[#FFF9F4]/70"
                  }`}
                >
                  {/* Icon */}
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${getNotificationColor(
                      notification.type
                    )}`}
                  >
                    <Icon size={22} />
                  </div>

                  {/* Content */}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-gray-800">
                        {notification.title || "Notification"}
                      </h3>

                      {!notification.is_read && (
                        <span className="rounded-full bg-[#641E32] px-2.5 py-1 text-xs font-medium text-white">
                          New
                        </span>
                      )}
                    </div>

                    <p className="mt-2 text-sm leading-6 text-gray-600">
                      {notification.message}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-gray-400">
                      <span className="flex items-center gap-1.5">
                        <Clock size={13} />
                        {formatDate(notification.created_at)}
                      </span>

                      {notification.type && (
                        <span className="rounded-full bg-gray-100 px-2.5 py-1 capitalize text-gray-600">
                          {notification.type}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex shrink-0 gap-2 sm:flex-col">
                    {!notification.is_read && (
                      <button
                        onClick={() => markAsRead(notification)}
                        title="Mark as read"
                        className="rounded-lg border border-green-200 p-2 text-green-600 transition hover:bg-green-50"
                      >
                        <CheckCheck size={18} />
                      </button>
                    )}

                    <button
                      onClick={() => deleteNotification(notification)}
                      title="Delete notification"
                      className="rounded-lg border border-red-200 p-2 text-red-600 transition hover:bg-red-50"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Footer Note */}
      <div className="mt-6 rounded-xl border border-[#D4A373]/30 bg-[#D4A373]/10 p-4">
        <div className="flex items-start gap-3">
          <Info size={18} className="mt-0.5 text-[#641E32]" />

          <p className="text-sm leading-6 text-[#641E32]">
            <strong>Admin Notice:</strong> This dashboard displays notifications
            stored in your Supabase database. Notifications are shared with the
            existing notification system according to your database permissions.
          </p>
        </div>
      </div>
    </div>
  );
}