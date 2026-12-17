import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import {
  Bell,
  CheckCircle,
  Clock,
  AlertCircle,
  Trash2,
  RefreshCw,
} from "lucide-react";

import { supabase } from "../../services/supabase";
import DashboardLoading from "../shared/DashboardLoading";

export default function CustomerNotifications() {
  const { user } = useOutletContext();

  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotifications();
  }, [user]);

  const fetchNotifications = async () => {
    try {
      setLoading(true);

      const { data, error } = await supabase
        .from("notifications")
        .select("*")
        .eq("user_id", user.id)
      .order("created_at", { ascending: false });

      if (error) throw error;

      setNotifications(data || []);
    } catch (error) {
      console.error("Notification error:", error.message);
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (notificationId) => {
    try {
      const { error } = await supabase
        .from("notifications")
      .update({ is_read: true })
      .eq("id", notificationId)
      .eq("user_id", user.id);

      if (error) throw error;

      setNotifications((previous) =>
        previous.map((notification) =>
          notification.id === notificationId
            ? { ...notification, is_read: true }
            : notification
        )
      );
    } catch (error) {
      console.error("Unable to mark notification as read:", error.message);
    }
  };

  const markAllAsRead = async () => {
    try {
      const { error } = await supabase
        .from("notifications")
        .update({ is_read: true })
        .eq("user_id", user.id)
        .eq("is_read", false);

      if (error) throw error;

      setNotifications((previous) =>
        previous.map((notification) => ({
          ...notification,
          is_read: true,
        }))
      );
    } catch (error) {
      console.error("Unable to mark all notifications as read:", error.message);
    }
  };

  const deleteNotification = async (notificationId) => {
    try {
      const { error } = await supabase
        .from("notifications")
        .delete()
        .eq("id", notificationId)
        .eq("user_id", user.id);

      if (error) throw error;

      setNotifications((previous) =>
        previous.filter((notification) => notification.id !== notificationId)
      );
    } catch (error) {
      console.error("Unable to delete notification:", error.message);
    }
  };

  const unreadCount = notifications.filter(
    (notification) => !notification.is_read
  ).length;

  const formatDate = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getNotificationIcon = (notification) => {
    const type = notification.type?.toLowerCase();

    if (type?.includes("success") || type?.includes("complete")) {
      return <CheckCircle size={20} className="text-green-600" />;
    }

    if (type?.includes("warning")) {
      return <AlertCircle size={20} className="text-orange-500" />;
    }

    if (type?.includes("request")) {
      return <Clock size={20} className="text-blue-600" />;
    }

    return <Bell size={20} className="text-[#641E32]" />;
  };

  if (loading) {
    return <DashboardLoading message="Loading notifications..." />;
  }

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#641E32]/10 flex items-center justify-center">
              <Bell size={28} className="text-[#641E32]" />
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#292329">
                Notifications
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Stay updated with your service activities.
              </p>
            </div>
          </div>

          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="px-4 py-2 rounded-xl bg-[#641E32] text-white text-sm font-medium hover:bg-[#4E1727] transition"
            >
              Mark All as Read
            </button>
          )}

        </div>
      </div>

      {/* Notification Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

        <div className="bg-white p-5 rounded-2xl border border-gray-100">
          <p className="text-sm text-gray-500">Total Notifications</p>
          <p className="text-3xl font-bold text-[#641E32] mt-2">
            {notifications.length}
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-100">
          <p className="text-sm text-gray-500">Unread</p>
          <p className="text-3xl font-bold text-orange-600 mt-2">
            {unreadCount}
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-100">
          <p className="text-sm text-gray-500">Read</p>
          <p className="text-3xl font-bold text-green-600 mt-2">
            {notifications.length - unreadCount}
          </p>
        </div>

      </div>

      {/* Notifications List */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">

        <div className="p-5 border-b border-gray-100 flex items-center justify-between">
          <h3 className="font-bold text-gray-800">
            Recent Notifications
          </h3>

          <button
            onClick={fetchNotifications}
            className="flex items-center gap-2 text-sm text-[#641E32] hover:text-[#4E1727]"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        {notifications.length === 0 ? (
          <div className="py-16 px-6 text-center">

            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Bell size={28} className="text-gray-400" />
            </div>

            <h3 className="font-semibold text-gray-800">
              No notifications yet
            </h3>

            <p className="text-sm text-gray-500 mt-2">
              We'll notify you when there are updates to your services.
            </p>

          </div>
        ) : (
          <div className="divide-y divide-gray-100">

            {notifications.map((notification) => (
              <div
                key={notification.id}
                className={`p-5 sm:p-6 flex gap-4 transition ${
                  !notification.is_read
                    ? "bg-[#FFF9F4]"
                    : "bg-white hover:bg-gray-50"
                }`}
              >

                {/* Icon */}
                <div className="w-11 h-11 rounded-xl bg-white border border-gray-100 flex items-center justify-center flex-shrink-0">
                  {getNotificationIcon(notification)}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">

                    <h4 className="font-semibold text-gray-800">
                      {notification.title || "Notification"}
                    </h4>

                    {!notification.is_read && (
                      <span className="flex items-center gap-1 text-xs text-[#641E32] font-medium">
                        <span className="w-2 h-2 rounded-full bg-[#641E32]" />
                        Unread
                      </span>
                    )}

                  </div>

                  <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                    {notification.message}
                  </p>

                  <p className="text-xs text-gray-400 mt-3">
                    {formatDate(notification.created_at)}
                  </p>

                  {/* Actions */}
                  <div className="flex items-center gap-4 mt-4">

                    {!notification.is_read && (
                      <button
                        onClick={() => markAsRead(notification.id)}
                        className="text-xs font-medium text-[#641E32] hover:underline"
                      >
                        Mark as read
                      </button>
                    )}

                    <button
                      onClick={() => deleteNotification(notification.id)}
                      className="flex items-center gap-1 text-xs text-red-500 hover:text-red-700"
                    >
                      <Trash2 size={14} />
                      Delete
                    </button>

                  </div>

                </div>

              </div>
            ))}

          </div>
        )}

      </div>

    </div>
  );
}