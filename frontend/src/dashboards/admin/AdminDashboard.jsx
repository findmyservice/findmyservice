import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../services/supabase";

import {
  Users,
  Wrench,
  ClipboardList,
  Clock,
  CheckCircle,
  XCircle,
  RefreshCw,
  MapPin,
  Activity,
  TrendingUp,
  ArrowUpRight,
  AlertCircle,
  Loader2,
  UserCheck,
  Timer,
} from "lucide-react";

const COLORS = {
  maroon: "#641E32",
  darkMaroon: "#4E1727",
  gold: "#D4A373",
  cream: "#FFF9F4",
  dark: "#292329",
};

const STATUS_COLORS = {
  Pending: "#F59E0B",
  Accepted: "#3B82F6",
  "In Progress": "#8B5CF6",
  Completed: "#16A34A",
  Rejected: "#EF4444",
  Cancelled: "#6B7280",
};

export default function AdminDashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    users: 0,
    providers: 0,
    requests: 0,
    pending: 0,
    accepted: 0,
    inProgress: 0,
    completed: 0,
    rejected: 0,
    cancelled: 0,
  });

  const [recentRequests, setRecentRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch dashboard data
  const fetchDashboardData = async () => {
    setLoading(true);
    setError("");

    try {
      const [
        usersResult,
        providersResult,
        requestsResult,
        pendingResult,
        acceptedResult,
        inProgressResult,
        completedResult,
        rejectedResult,
        cancelledResult,
        recentResult,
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
          .eq("status", "Completed"),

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
          .select("*")
          .order("created_at", { ascending: false })
          .limit(5),
      ]);

      const results = [
        usersResult,
        providersResult,
        requestsResult,
        pendingResult,
        acceptedResult,
        inProgressResult,
        completedResult,
        rejectedResult,
        cancelledResult,
        recentResult,
      ];

      const failedResult = results.find((result) => result.error);

      if (failedResult) {
        throw failedResult.error;
      }

      setStats({
        users: usersResult.count || 0,
        providers: providersResult.count || 0,
        requests: requestsResult.count || 0,
        pending: pendingResult.count || 0,
        accepted: acceptedResult.count || 0,
        inProgress: inProgressResult.count || 0,
        completed: completedResult.count || 0,
        rejected: rejectedResult.count || 0,
        cancelled: cancelledResult.count || 0,
      });

      setRecentRequests(recentResult.data || []);
    } catch (err) {
      console.error("Admin dashboard error:", err);
      setError(err.message || "Unable to load dashboard data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Dashboard statistics cards
  const statCards = [
    {
      title: "Total Users",
      value: stats.users,
      icon: Users,
      color: "#641E32",
      description: "Registered platform users",
    },
    {
      title: "Service Providers",
      value: stats.providers,
      icon: Wrench,
      color: "#D4A373",
      description: "Listed service providers",
    },
    {
      title: "Total Requests",
      value: stats.requests,
      icon: ClipboardList,
      color: "#3B82F6",
      description: "All service requests",
    },
    {
      title: "Pending",
      value: stats.pending,
      icon: Clock,
      color: "#F59E0B",
      description: "Awaiting response",
    },
    {
      title: "Accepted",
      value: stats.accepted,
      icon: UserCheck,
      color: "#0EA5E9",
      description: "Accepted requests",
    },
    {
      title: "In Progress",
      value: stats.inProgress,
      icon: Timer,
      color: "#8B5CF6",
      description: "Currently ongoing",
    },
    {
      title: "Completed",
      value: stats.completed,
      icon: CheckCircle,
      color: "#16A34A",
      description: "Successfully completed",
    },
    {
      title: "Rejected",
      value: stats.rejected,
      icon: XCircle,
      color: "#EF4444",
      description: "Rejected requests",
    },
  ];

  // Request status information
  const statusOverview = [
    { name: "Pending", value: stats.pending },
    { name: "Accepted", value: stats.accepted },
    { name: "In Progress", value: stats.inProgress },
    { name: "Completed", value: stats.completed },
    { name: "Rejected", value: stats.rejected },
    { name: "Cancelled", value: stats.cancelled },
  ];

  // Status badge styles
  const getStatusStyle = (status) => {
    const styles = {
      Pending: "bg-amber-100 text-amber-700",
      Accepted: "bg-blue-100 text-blue-700",
      "In Progress": "bg-purple-100 text-purple-700",
      Completed: "bg-green-100 text-green-700",
      Rejected: "bg-red-100 text-red-700",
      Cancelled: "bg-gray-100 text-gray-700",
    };

    return styles[status] || "bg-gray-100 text-gray-700";
  };

  // Format date
  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // Quick actions - corrected routes
  const quickActions = [
    {
      title: "Manage Users",
      description: "View and manage registered users",
      icon: Users,
      color: "#641E32",
      path: "/admin-dashboard/users",
    },
    {
      title: "Manage Providers",
      description: "Manage service providers",
      icon: Wrench,
      color: "#D4A373",
      path: "/admin-dashboard/providers",
    },
    {
      title: "Manage Requests",
      description: "Track all service requests",
      icon: ClipboardList,
      color: "#3B82F6",
      path: "/admin-dashboard/requests",
    },
    {
      title: "Manage Categories",
      description: "Organize service categories",
      icon: Activity,
      color: "#16A34A",
      path: "/admin-dashboard/categories",
    },
  ];

  return (
    <div className="min-h-screen bg-[#FFF9F4] text-[#292329">

      {/* Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-[#641E32]">
            <Activity size={18} />
            <span className="text-sm font-semibold">
              Admin Control Center
            </span>
          </div>

          <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
            Dashboard Overview
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Monitor and manage your Find My Service platform.
          </p>
        </div>

        <button
          onClick={fetchDashboardData}
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#641E32] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#4E1727] disabled:opacity-60"
        >
          <RefreshCw
            size={17}
            className={loading ? "animate-spin" : ""}
          />
          Refresh Dashboard
        </button>
      </div>

      {/* Welcome Banner */}
      <div className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-[#4E1727] to-[#641E32] p-6 text-white sm:p-8">
        <div className="relative z-10">
          <div className="flex items-center gap-2 text-[#D4A373]">
            <Activity size={18} />
            <span className="text-sm font-medium">
              Platform Administration
            </span>
          </div>

          <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
            Welcome to Find My Service 👋
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-white/75 sm:text-base">
            Your central control panel to monitor users, service providers,
            service requests, and the overall activity of your marketplace.
          </p>

          <div className="mt-5 flex flex-wrap gap-4">
            <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm">
              <MapPin size={16} className="text-[#D4A373]" />
              Jeypore, Odisha
            </div>

            <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm">
              <Activity size={16} className="text-green-400" />
              Platform Active
            </div>
          </div>
        </div>

        <div className="absolute -right-10 -top-10 h-56 w-56 rounded-full border border-white/10" />
        <div className="absolute -right-20 -bottom-20 h-72 w-72 rounded-full border border-white/10" />
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-6 flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
          <AlertCircle className="mt-0.5 shrink-0" size={20} />

          <div>
            <p className="font-semibold">Unable to load dashboard</p>
            <p className="mt-1 text-sm">{error}</p>

            <button
              onClick={fetchDashboardData}
              className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white"
            >
              Try Again
            </button>
          </div>
        </div>
      )}

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">
                    {card.title}
                  </p>

                  <h3 className="mt-3 text-3xl font-bold">
                    {loading ? (
                      <span className="animate-pulse text-gray-300">
                        ---
                      </span>
                    ) : (
                      card.value
                    )}
                  </h3>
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

              <p className="mt-3 text-xs text-gray-400">
                {card.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Request Status Overview */}
      <div className="mt-8 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <div className="mb-6">
          <h2 className="text-lg font-bold">
            Request Status Overview
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Distribution of service requests by status
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center py-10">
            <Loader2 className="animate-spin text-[#641E32]" size={30} />
          </div>
        ) : (
          <>
            {/* Status Bar */}
            <div className="mb-6 flex h-4 w-full overflow-hidden rounded-full bg-gray-100">
              {statusOverview.map((status) => {
                const percentage =
                  stats.requests > 0
                    ? (status.value / stats.requests) * 100
                    : 0;

                return (
                  percentage > 0 && (
                    <div
                      key={status.name}
                      title={`${status.name}: ${status.value}`}
                      style={{
                        width: `${percentage}%`,
                        backgroundColor: STATUS_COLORS[status.name],
                      }}
                    />
                  )
                );
              })}
            </div>

            {/* Status Statistics */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {statusOverview.map((status) => (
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

      {/* Quick Actions */}
      <div className="mt-8">
        <div className="mb-5">
          <h2 className="text-lg font-bold">Quick Actions</h2>

          <p className="mt-1 text-sm text-gray-500">
            Quickly access important management sections
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {quickActions.map((action) => {
            const Icon = action.icon;

            return (
              <button
                key={action.title}
                onClick={() => navigate(action.path)}
                className="group rounded-2xl border border-gray-100 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-start justify-between">
                  <div
                    className="rounded-xl p-3"
                    style={{
                      backgroundColor: `${action.color}15`,
                      color: action.color,
                    }}
                  >
                    <Icon size={22} />
                  </div>

                  <ArrowUpRight
                    size={18}
                    className="text-gray-300 transition group-hover:text-[#641E32]"
                  />
                </div>

                <h3 className="mt-4 font-bold">
                  {action.title}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  {action.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Recent Requests */}
      <div className="mt-8 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-bold">
              Recent Service Requests
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Latest customer requests submitted to the platform
            </p>
          </div>

          <div className="rounded-full bg-[#FFF9F4] px-3 py-1.5 text-xs font-semibold text-[#641E32]">
            Latest 5 Requests
          </div>
        </div>

        {loading ? (
          <div className="p-10 text-center text-gray-500">
            <Loader2 className="mx-auto mb-3 animate-spin text-[#641E32]" />
            Loading requests...
          </div>
        ) : recentRequests.length === 0 ? (
          <div className="p-10 text-center">
            <ClipboardList size={42} className="mx-auto text-gray-300" />

            <h3 className="mt-3 font-semibold text-gray-600">
              No service requests yet
            </h3>

            <p className="mt-1 text-sm text-gray-400">
              Customer requests will appear here when submitted.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px]">
              <thead className="bg-gray-50 text-left text-xs uppercase tracking-wide text-gray-500">
                <tr>
                  <th className="px-5 py-4">Customer</th>
                  <th className="px-5 py-4">Service</th>
                  <th className="px-5 py-4">Provider</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Date</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {recentRequests.map((request) => (
                  <tr
                    key={request.id}
                    className="transition hover:bg-gray-50"
                  >
                    <td className="px-5 py-4">
                      <span className="font-semibold">
                        {request.customer_name || "Unknown Customer"}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      {request.service || "N/A"}
                    </td>

                    <td className="px-5 py-4">
                      {request.provider_name || "Not Assigned"}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                          request.status
                        )}`}
                      >
                        {request.status || "Unknown"}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-500">
                      {formatDate(request.created_at)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Platform Information */}
      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">

        {/* Platform Details */}
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2">
            <MapPin className="text-[#641E32]" size={20} />
            <h3 className="font-bold">Platform Information</h3>
          </div>

          <div className="mt-5 space-y-4 text-sm">
            <div className="flex justify-between gap-4">
              <span className="text-gray-500">Platform</span>
              <span className="font-semibold">Find My Service</span>
            </div>

            <div className="flex justify-between gap-4">
              <span className="text-gray-500">Launch Location</span>
              <span className="font-semibold">Jeypore, Odisha</span>
            </div>

            <div className="flex justify-between gap-4">
              <span className="text-gray-500">Service Area</span>
              <span className="font-semibold">Local Marketplace</span>
            </div>

            <div className="flex justify-between gap-4">
              <span className="text-gray-500">Platform Status</span>
              <span className="flex items-center gap-1 font-semibold text-green-600">
                <span className="h-2 w-2 rounded-full bg-green-500" />
                Active
              </span>
            </div>
          </div>
        </div>

        {/* Request Overview */}
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2">
            <TrendingUp className="text-[#641E32]" size={20} />
            <h3 className="font-bold">Request Overview</h3>
          </div>

          <div className="mt-5 space-y-4">
            {[
              {
                label: "Pending Requests",
                value: stats.pending,
                color: "bg-amber-100 text-amber-700",
              },
              {
                label: "Accepted Requests",
                value: stats.accepted,
                color: "bg-blue-100 text-blue-700",
              },
              {
                label: "Completed Requests",
                value: stats.completed,
                color: "bg-green-100 text-green-700",
              },
              {
                label: "Cancelled Requests",
                value: stats.cancelled,
                color: "bg-gray-100 text-gray-700",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between"
              >
                <span className="text-sm text-gray-500">
                  {item.label}
                </span>

                <span
                  className={`rounded-lg px-3 py-1 font-semibold ${item.color}`}
                >
                  {loading ? "..." : item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-8 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Find My Service · Admin Dashboard
      </footer>
    </div>
  );
}