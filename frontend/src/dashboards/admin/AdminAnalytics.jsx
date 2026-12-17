import { useEffect, useState } from "react";
import { supabase } from "../../services/supabase";

import {
  BarChart3,
  Users,
  Wrench,
  ClipboardList,
  CheckCircle,
  Clock,
  Activity,
  TrendingUp,
  RefreshCw,
  Loader2,
  MapPin,
  PieChart,
} from "lucide-react";

const STATUS_COLORS = {
  Pending: "#F59E0B",
  Accepted: "#3B82F6",
  "In Progress": "#8B5CF6",
  Completed: "#16A34A",
  Rejected: "#EF4444",
  Cancelled: "#6B7280",
};

export default function AdminAnalytics() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [analytics, setAnalytics] = useState({
    users: 0,
    providers: 0,
    requests: 0,
    completed: 0,
    pending: 0,
    accepted: 0,
    inProgress: 0,
    rejected: 0,
    cancelled: 0,
    services: [],
    recentRequests: [],
  });

  const fetchAnalytics = async () => {
    setLoading(true);
    setError("");

    try {
      const [
        usersResult,
        providersResult,
        requestsResult,
        completedResult,
        pendingResult,
        acceptedResult,
        inProgressResult,
        rejectedResult,
        cancelledResult,
        allRequestsResult,
      ] = await Promise.all([
        supabase
          .from("profiles")
          .select("*", { count: "exact", head: true }),

        supabase
          .from("providers")
          .select("*", { count: "exact", head: true }),

        supabase
          .from("service_requests")
          .select("*", { count: "exact", head: true }),

        supabase
          .from("service_requests")
          .select("*", { count: "exact", head: true })
          .eq("status", "Completed"),

        supabase
          .from("service_requests")
          .select("*", { count: "exact", head: true })
          .eq("status", "Pending"),

        supabase
          .from("service_requests")
          .select("*", { count: "exact", head: true })
          .eq("status", "Accepted"),

        supabase
          .from("service_requests")
          .select("*", { count: "exact", head: true })
          .eq("status", "In Progress"),

        supabase
          .from("service_requests")
          .select("*", { count: "exact", head: true })
          .eq("status", "Rejected"),

        supabase
          .from("service_requests")
          .select("*", { count: "exact", head: true })
          .eq("status", "Cancelled"),

        supabase
          .from("service_requests")
          .select("service, status, customer_name, provider_name, created_at")
          .order("created_at", { ascending: false }),
      ]);

      const results = [
        usersResult,
        providersResult,
        requestsResult,
        completedResult,
        pendingResult,
        acceptedResult,
        inProgressResult,
        rejectedResult,
        cancelledResult,
        allRequestsResult,
      ];

      const failed = results.find((result) => result.error);

      if (failed) {
        throw failed.error;
      }

      const requests = allRequestsResult.data || [];

      // Calculate popular services
      const serviceCounts = {};

      requests.forEach((request) => {
        const serviceName = request.service || "Other";

        serviceCounts[serviceName] =
          (serviceCounts[serviceName] || 0) + 1;
      });

      const popularServices = Object.entries(serviceCounts)
        .map(([name, count]) => ({
          name,
          count,
        }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 5);

      setAnalytics({
        users: usersResult.count || 0,
        providers: providersResult.count || 0,
        requests: requestsResult.count || 0,
        completed: completedResult.count || 0,
        pending: pendingResult.count || 0,
        accepted: acceptedResult.count || 0,
        inProgress: inProgressResult.count || 0,
        rejected: rejectedResult.count || 0,
        cancelled: cancelledResult.count || 0,
        services: popularServices,
        recentRequests: requests.slice(0, 5),
      });
    } catch (err) {
      console.error("Analytics error:", err);
      setError(err.message || "Failed to load analytics.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const completionRate =
    analytics.requests > 0
      ? Math.round((analytics.completed / analytics.requests) * 100)
      : 0;

  const statCards = [
    {
      label: "Total Users",
      value: analytics.users,
      icon: Users,
      color: "#641E32",
    },
    {
      label: "Providers",
      value: analytics.providers,
      icon: Wrench,
      color: "#D4A373",
    },
    {
      label: "Service Requests",
      value: analytics.requests,
      icon: ClipboardList,
      color: "#3B82F6",
    },
    {
      label: "Completed",
      value: analytics.completed,
      icon: CheckCircle,
      color: "#16A34A",
    },
  ];

  const statusData = [
    { name: "Pending", value: analytics.pending },
    { name: "Accepted", value: analytics.accepted },
    { name: "In Progress", value: analytics.inProgress },
    { name: "Completed", value: analytics.completed },
    { name: "Rejected", value: analytics.rejected },
    { name: "Cancelled", value: analytics.cancelled },
  ];

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const statusStyle = (status) => {
    const styles = {
      Pending: "bg-amber-100 text-amber-700",
      Accepted: "bg-blue-100 text-blue-700",
      "In Progress": "bg-purple-100 text-purple-700",
      Completed: "bg-green-100 text-green-700",
      Rejected: "bg-red-100 text-red-700",
      Cancelled: "bg-gray-100 text-gray-700",
    };

    return styles[status] || "bg-gray-100 text-gray-600";
  };

  return (
    <div className="min-h-screen bg-[#FFF9F4] p-4 sm:p-6 lg:p-8">

      {/* Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-[#641E32]">
            <BarChart3 size={18} />
            <span className="text-sm font-semibold">
              Analytics Center
            </span>
          </div>

          <h1 className="mt-2 text-2xl font-bold text-[#292329] sm:text-3xl">
            Reports & Analytics
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Monitor marketplace performance and service activity.
          </p>
        </div>

        <button
          onClick={fetchAnalytics}
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#641E32] px-5 py-3 text-sm font-semibold text-white hover:bg-[#4E1727] disabled:opacity-60"
        >
          <RefreshCw
            size={17}
            className={loading ? "animate-spin" : ""}
          />
          Refresh Analytics
        </button>
      </div>

      {/* Location Banner */}
      <div className="mb-6 flex items-center justify-between rounded-2xl bg-gradient-to-r from-[#4E1727] to-[#641E32] p-5 text-white">
        <div>
          <h2 className="font-bold">Marketplace Performance</h2>
          <p className="mt-1 text-sm text-white/70">
            Local service marketplace analytics
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm">
          <MapPin size={16} className="text-[#D4A373}" />
          Jeypore, Odisha
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.label}
              className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{card.label}</p>

                  <h3 className="mt-2 text-3xl font-bold text-[#292329]">
                    {loading ? "..." : card.value}
                  </h3>
                </div>

                <div
                  className="rounded-xl p-3"
                  style={{
                    backgroundColor: `${card.color}15`,
                    color: card.color,
                  }}
                >
                  <Icon size={22} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Completion Rate */}
      <div className="mt-6 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-green-100 p-3 text-green-700">
            <TrendingUp size={22} />
          </div>

          <div>
            <h3 className="font-bold">Request Completion Rate</h3>
            <p className="text-sm text-gray-500">
              Percentage of total requests successfully completed
            </p>
          </div>
        </div>

        <div className="mt-6 flex items-center gap-4">
          <div className="h-4 flex-1 overflow-hidden rounded-full bg-gray-100">
            <div
              className="h-full rounded-full bg-green-500 transition-all duration-700"
              style={{
                width: `${completionRate}%`,
              }}
            />
          </div>

          <span className="min-w-[60px] text-xl font-bold text-green-600">
            {loading ? "..." : `${completionRate}%`}
          </span>
        </div>
      </div>

      {/* Status Analytics */}
      <div className="mt-6 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <div className="mb-6 flex items-center gap-2">
          <PieChart size={20} className="text-[#641E32]" />

          <div>
            <h2 className="font-bold">Service Request Status</h2>
            <p className="text-xs text-gray-500">
              Current request distribution
            </p>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-8">
            <Loader2 className="animate-spin text-[#641E32]" />
          </div>
        ) : (
          <>
            {/* Distribution bar */}
            <div className="flex h-5 overflow-hidden rounded-full bg-gray-100">
              {statusData.map((status) => {
                const percentage =
                  analytics.requests > 0
                    ? (status.value / analytics.requests) * 100
                    : 0;

                if (percentage === 0) return null;

                return (
                  <div
                    key={status.name}
                    style={{
                      width: `${percentage}%`,
                      backgroundColor: STATUS_COLORS[status.name],
                    }}
                    title={`${status.name}: ${status.value}`}
                  />
                );
              })}
            </div>

            {/* Status details */}
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {statusData.map((status) => (
                <div key={status.name}>
                  <div className="flex items-center gap-2">
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{
                        backgroundColor: STATUS_COLORS[status.name],
                      }}
                    />
                    <span className="text-sm text-gray-500">
                      {status.name}
                    </span>
                  </div>

                  <p className="mt-2 text-xl font-bold">
                    {status.value}
                  </p>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Popular Services */}
      <div className="mt-6 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <div className="mb-6 flex items-center gap-2">
          <Activity size={20} className="text-[#641E32]" />

          <div>
            <h2 className="font-bold">Popular Services</h2>
            <p className="text-sm text-gray-500">
              Services with the highest number of requests
            </p>
          </div>
        </div>

        {loading ? (
          <div className="py-8 text-center text-gray-400">
            Loading services...
          </div>
        ) : analytics.services.length === 0 ? (
          <div className="py-8 text-center text-gray-400">
            No service data available yet.
          </div>
        ) : (
          <div className="space-y-5">
            {analytics.services.map((service, index) => {
              const maxCount = analytics.services[0]?.count || 1;
              const percentage = (service.count / maxCount) * 100;

              return (
                <div key={service.name}>
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF9F4] text-sm font-bold text-[#641E32]">
                        {index + 1}
                      </span>

                      <span className="font-medium text-gray-700">
                        {service.name}
                      </span>
                    </div>

                    <span className="font-bold text-[#641E32]">
                      {service.count} requests
                    </span>
                  </div>

                  <div className="h-3 overflow-hidden rounded-full bg-gray-100">
                    <div
                      className="h-full rounded-full bg-[#641E32] transition-all duration-700"
                      style={{
                        width: `${percentage}%`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Recent Activity */}
      <div className="mt-6 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="border-b border-gray-100 p-5">
          <div className="flex items-center gap-2">
            <Clock size={20} className="text-[#641E32]" />

            <h2 className="font-bold">Recent Activity</h2>
          </div>

          <p className="mt-1 text-sm text-gray-500">
            Latest service request activity
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center py-10">
            <Loader2 className="animate-spin text-[#641E32]" />
          </div>
        ) : analytics.recentRequests.length === 0 ? (
          <div className="py-10 text-center text-gray-400">
            No activity available yet.
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {analytics.recentRequests.map((request, index) => (
              <div
                key={`${request.created_at}-${index}`}
                className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-semibold text-[#292329]">
                    {request.customer_name || "Customer"} requested{" "}
                    {request.service || "a service"}
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    Provider: {request.provider_name || "Not assigned"}
                  </p>

                  <p className="mt-1 text-xs text-gray-400">
                    {formatDate(request.created_at)}
                  </p>
                </div>

                <span
                  className={`w-fit rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyle(
                    request.status
                  )}`}
                >
                  {request.status || "Unknown"}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="mt-8 flex items-center justify-center gap-2 text-sm text-gray-400">
        <Activity size={15} />
        Find My Service Analytics · Jeypore, Odisha
      </div>
    </div>
  );
}