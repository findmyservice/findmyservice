import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import {
  Bell,
  Check,
  CheckCheck,
  Trash2,
  Loader2,
  Inbox,
} from "lucide-react";

import { supabase } from "../../services/supabase";

export default function ProviderNotifications() {
  const { user } = useOutletContext();

  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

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
      console.error("Notification loading error:", error.message);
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
      console.error("Failed to mark notification as read:", error.message);
    }
  };

  const markAllAsRead = async () => {
    try {
      setUpdating(true);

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
      console.error("Failed to mark all as read:", error.message);
    } finally {
      setUpdating(false);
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
      console.error("Failed to delete notification:", error.message);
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

  const getNotificationStyle = (type) => {
    switch (type?.toLowerCase()) {
      case "success":
        return "bg-green-100 text-green-700";
      case "warning":
        return "bg-yellow-100 text-yellow-700";
      case "error":
        return "bg-red-100 text-red-700";
      default:
        return "bg-[#641E32]/10 text-[#641E32]";
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[300px]">
        <Loader2 size={32} className="animate-spin text-[#641E32]" />
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#292329]">
            Notifications
          </h1>

          <p className="text-gray-500 mt-1">
            Stay updated with your requests and service activities.
          </p>
        </div>

        {unreadCount > 0 && (
          <button
            onClick={markAllAsRead}
            disabled={updating}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#641E32] text-white rounded-xl hover:bg-[#4E1727] disabled:opacity-50 transition"
          >
            {updating ? (
              <Loader2 size={18} className="animate-spin" />
            ) : (
              <CheckCheck size={18} />
            )}
            Mark All as Read
          </button>
        )}
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

        <div className="bg-white border rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Total Notifications</p>
            <Bell className="text-[#641E32]" size={22} />
          </div>

          <h2 className="text-3xl font-bold mt-3">
            {notifications.length}
          </h2>
        </div>

        <div className="bg-white border rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Unread</p>
            <Inbox className="text-orange-500" size={22} />
          </div>

          <h2 className="text-3xl font-bold text-orange-500 mt-3">
            {unreadCount}
          </h2>
        </div>

      </div>

      {/* Notification List */}
      <div className="bg-white border rounded-2xl overflow-hidden">

        <div className="p-5 border-b">
          <h2 className="font-bold text-gray-800">
            Recent Activity
          </h2>
        </div>

        {notifications.length === 0 ? (
          <div className="py-14 px-6 text-center">

            <div className="w-16 h-16 rounded-full bg-[#641E32]/10 flex items-center justify-center mx-auto mb-4">
              <Bell size={28} className="text-[#641E32]" />
            </div>

            <h3 className="font-semibold text-gray-800">
              No notifications yet
            </h3>

            <p className="text-sm text-gray-500 mt-2">
              Updates about your services will appear here.
            </p>

          </div>
        ) : (
          <div className="divide-y divide-gray-100">

            {notifications.map((notification) => (
              <div
                key={notification.id}
                className={`p-5 transition ${
                  notification.is_read
                    ? "bg-white"
                    : "bg-[#FFF9F4]"
                }`}
              >

                <div className="flex items-start gap-4">

                  {/* Icon */}
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${getNotificationStyle(
                      notification.type
                    )}`}
                  >
                    <Bell size={20} />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">

                      <h3 className="font-semibold text-gray-800">
                        {notification.title}
                      </h3>

                      {!notification.is_read && (
                        <span className="w-2 h-2 bg-[#641E32] rounded-full flex-shrink-0" />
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
                          className="flex items-center gap-1.5 text-sm text-[#641E32] font-medium hover:underline"
                        >
                          <Check size={16} />
                          Mark as read
                        </button>
                      )}

                      <button
                        onClick={() => deleteNotification(notification.id)}
                        className="flex items-center gap-1.5 text-sm text-red-500 hover:underline"
                      >
                        <Trash2 size={16} />
                        Delete
                      </button>

                    </div>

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