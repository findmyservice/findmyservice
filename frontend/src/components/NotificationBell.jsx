import { useState, useEffect } from "react";
import {
  Bell,
  Check,
  CheckCheck,
  Trash2,
  X,
  Loader2,
} from "lucide-react";
import { supabase } from "../services/supabase";

export default function NotificationBell() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  // =====================================
  // FETCH NOTIFICATIONS
  // =====================================
  const fetchNotifications = async () => {
    setLoading(true);

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) return;

      const { data, error } = await supabase
        .from("notifications")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(50);

      if (error) throw error;

      setNotifications(data || []);
    } catch (error) {
      console.error("Notification fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  // =====================================
  // INITIAL LOAD + REALTIME
  // =====================================
  useEffect(() => {
    let channel;
    let mounted = true;

    const setup = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user || !mounted) return;

      await fetchNotifications();

      channel = supabase
        .channel(`notifications-${user.id}`)
        .on(
          "postgres_changes",
          {
            event: "*",
            schema: "public",
            table: "notifications",
            filter: `user_id=eq.${user.id}`,
          },
          () => {
            fetchNotifications();
          }
        )
        .subscribe();
    };

    setup();

    return () => {
      mounted = false;
      if (channel) {
        supabase.removeChannel(channel);
      }
    };
  }, []);

  // =====================================
  // MARK AS READ
  // =====================================
  const markAsRead = async (notificationId) => {
    const { error } = await supabase
      .from("notifications")
      .update({ is_read: true })
      .eq("id", notificationId);

    if (error) {
      console.error("Mark as read error:", error);
      return;
    }

    setNotifications((prev) =>
      prev.map((notification) =>
        notification.id === notificationId
          ? { ...notification, is_read: true }
          : notification
      )
    );
  };

  // =====================================
  // MARK ALL AS READ
  // =====================================
  const markAllAsRead = async () => {
    const unreadIds = notifications
      .filter((notification) => !notification.is_read)
      .map((notification) => notification.id);

    if (unreadIds.length === 0) return;

    const { error } = await supabase
      .from("notifications")
      .update({ is_read: true })
      .in("id", unreadIds);

    if (error) {
      console.error("Mark all as read error:", error);
      return;
    }

    setNotifications((prev) =>
      prev.map((notification) => ({
        ...notification,
        is_read: true,
      }))
    );
  };

  // =====================================
  // DELETE NOTIFICATION
  // =====================================
  const deleteNotification = async (notificationId) => {
    const { error } = await supabase
      .from("notifications")
      .delete()
      .eq("id", notificationId);

    if (error) {
      console.error("Delete notification error:", error);
      return;
    }

    setNotifications((prev) =>
      prev.filter((notification) => notification.id !== notificationId)
    );
  };

  // =====================================
  // DELETE ALL NOTIFICATIONS
  // =====================================
  const clearAll = async () => {
    if (!notifications.length) return;

    const confirmed = window.confirm(
      "Delete all your notifications?"
    );

    if (!confirmed) return;

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const { error } = await supabase
      .from("notifications")
      .delete()
      .eq("user_id", user.id);

    if (error) {
      console.error("Clear notifications error:", error);
      return;
    }

    setNotifications([]);
  };

  // =====================================
  // UNREAD COUNT
  // =====================================
  const unreadCount = notifications.filter(
    (notification) => !notification.is_read
  ).length;

  // =====================================
  // TIME AGO
  // =====================================
  const timeAgo = (date) => {
    const seconds = Math.floor(
      (Date.now() - new Date(date).getTime()) / 1000
    );

    if (seconds < 60) return "Just now";

    const minutes = Math.floor(seconds / 60);

    if (minutes < 60) return `${minutes}m ago`;

    const hours = Math.floor(minutes / 60);

    if (hours < 24) return `${hours}h ago`;

    const days = Math.floor(hours / 24);

    if (days < 7) return `${days}d ago`;

    return new Date(date).toLocaleDateString();
  };

  // =====================================
  // NOTIFICATION ICON
  // =====================================
  const getIcon = (type) => {
    switch (type) {
      case "accepted":
        return <Check className="text-green-600" size={18} />;

      case "rejected":
        return <X className="text-red-600" size={18} />;

      case "completed":
        return <CheckCheck className="text-green-600" size={18} />;

      case "new_request":
        return <Bell className="text-[#641E32]" size={18} />;

      default:
        return <Bell className="text-gray-500" size={18} />;
    }
  };

  // =====================================
  // COMPONENT UI
  // =====================================
  return (
    <div className="relative">
      {/* BELL BUTTON */}
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="relative p-2.5 rounded-full hover:bg-gray-100 transition"
        aria-label="Notifications"
      >
        <Bell size={21} className="text-[#641E32]" />

        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 min-w-[20px] h-[20px] px-1 flex items-center justify-center rounded-full bg-red-500 text-white text-[10px] font-bold">
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </button>

      {/* DROPDOWN */}
      {open && (
        <>
          {/* MOBILE OVERLAY */}
          <div
            className="fixed inset-0 z-40 bg-black/20 sm:hidden"
            onClick={() => setOpen(false)}
          />

          <div className="absolute right-0 mt-3 w-[340px] sm:w-[390px] max-w-[calc(100vw-24px)] bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 overflow-hidden">
            {/* HEADER */}
            <div className="px-4 py-4 border-b border-gray-100 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-[#292329] text-lg">
                  Notifications
                </h3>

                <p className="text-xs text-gray-500 mt-1">
                  {unreadCount} unread notification
                  {unreadCount !== 1 ? "s" : ""}
                </p>
              </div>

              <button
                onClick={() => setOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-full"
              >
                <X size={18} />
              </button>
            </div>

            {/* ACTIONS */}
            {notifications.length > 0 && (
              <div className="px-4 py-2 flex items-center justify-between border-b border-gray-100">
                <button
                  onClick={markAllAsRead}
                  className="text-xs font-semibold text-[#641E32] hover:underline"
                >
                  Mark all as read
                </button>

                <button
                  onClick={clearAll}
                  className="text-xs font-semibold text-red-500 hover:underline"
                >
                  Clear all
                </button>
              </div>
            )}

            {/* NOTIFICATION LIST */}
            <div className="max-h-[420px] overflow-y-auto">
              {loading ? (
                <div className="py-10 flex justify-center">
                  <Loader2 className="animate-spin text-[#641E32]" />
                </div>
              ) : notifications.length === 0 ? (
                <div className="py-12 text-center px-6">
                  <Bell
                    size={32}
                    className="mx-auto text-gray-300 mb-3"
                  />

                  <p className="font-medium text-gray-600">
                    No notifications yet
                  </p>

                  <p className="text-sm text-gray-400 mt-1">
                    You're all caught up!
                  </p>
                </div>
              ) : (
                notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`p-4 border-b border-gray-50 transition ${
                      notification.is_read
                        ? "bg-white"
                        : "bg-[#FFF9F4]"
                    }`}
                  >
                    <div className="flex gap-3">
                      <div className="w-10 h-10 shrink-0 rounded-full bg-white border border-gray-100 flex items-center justify-center">
                        {getIcon(notification.type)}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-sm font-semibold text-[#292329]">
                            {notification.title}
                          </h4>

                          {!notification.is_read && (
                            <span className="w-2 h-2 rounded-full bg-[#641E32] mt-1.5 shrink-0" />
                          )}
                        </div>

                        <p className="text-sm text-gray-600 mt-1">
                          {notification.message}
                        </p>

                        <div className="flex items-center justify-between mt-3">
                          <span className="text-xs text-gray-400">
                            {timeAgo(notification.created_at)}
                          </span>

                          <div className="flex items-center gap-2">
                            {!notification.is_read && (
                              <button
                                onClick={() =>
                                  markAsRead(notification.id)
                                }
                                className="text-xs text-[#641E32] font-medium hover:underline"
                              >
                                Mark read
                              </button>
                            )}

                            <button
                              onClick={() =>
                                deleteNotification(notification.id)
                              }
                              className="p-1.5 rounded hover:bg-red-50 text-gray-400 hover:text-red-500 transition"
                              aria-label="Delete notification"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* FOOTER */}
            <div className="px-4 py-3 bg-gray-50 text-center border-t border-gray-100">
              <p className="text-xs text-gray-500">
                Find My Service Notifications
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}