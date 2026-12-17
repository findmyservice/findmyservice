import { useEffect, useState } from "react";
import { useOutletContext, useNavigate } from "react-router-dom";
import {
  BriefcaseBusiness,
  Clock,
  CheckCircle,
  ClipboardList,
  CalendarDays,
  ArrowRight,
  TrendingUp,
} from "lucide-react";

import { supabase } from "../../services/supabase";
import DashboardStatCard from "../shared/DashboardStatCard";
import DashboardLoading from "../shared/DashboardLoading";

export default function ProviderDashboard() {
  const { user } = useOutletContext();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [requests, setRequests] = useState([]);
  const [providerName, setProviderName] = useState("");

  const [stats, setStats] = useState({
    totalRequests: 0,
    pendingRequests: 0,
    completedRequests: 0,
    acceptedRequests: 0,
  });

  // Fetch provider name
  const fetchProviderName = async () => {
    if (!user?.id) return;

    const { data, error } = await supabase
      .from("profiles")
      .select("full_name")
      .eq("id", user.id)
      .single();

    if (error) {
      console.error("Provider name loading error:", error.message);
      return;
    }

    if (data?.full_name) {
      setProviderName(data.full_name);
    }
  };

  // Fetch dashboard requests
  const fetchDashboardData = async () => {
    if (!user?.id) return;

    try {
      setLoading(true);

      const { data, error } = await supabase
        .from("service_requests")
        .select("*")
        .eq("provider_id", user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;

      const providerRequests = data || [];

      setRequests(providerRequests);

      setStats({
        totalRequests: providerRequests.length,

        pendingRequests: providerRequests.filter(
          (request) => request.status?.toLowerCase() === "pending"
        ).length,

        acceptedRequests: providerRequests.filter(
          (request) => request.status?.toLowerCase() === "accepted"
        ).length,

        completedRequests: providerRequests.filter(
          (request) => request.status?.toLowerCase() === "completed"
        ).length,
      });
    } catch (error) {
      console.error("Provider dashboard error:", error.message);
    } finally {
      setLoading(false);
    }
  };

  // Load dashboard
  useEffect(() => {
    if (user) {
      fetchProviderName();
      fetchDashboardData();
    }
  }, [user]);

  // Status colors
  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "pending":
        return "bg-yellow-100 text-yellow-700";

      case "accepted":
        return "bg-blue-100 text-blue-700";

      case "completed":
        return "bg-green-100 text-green-700";

      case "rejected":
        return "bg-red-100 text-red-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  // Format date
  const formatDate = (date) => {
    if (!date) return "Not specified";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // Loading screen
  if (loading) {
    return <DashboardLoading message="Loading provider dashboard..." />;
  }

  return (
    <div className="space-y-8">

      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-[#641E32] to-[#4E1727] rounded-3xl p-6 sm:p-8 text-white shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

          <div>
            <p className="text-sm font-medium text-[#D4A373] mb-2">
              PROVIDER DASHBOARD
            </p>

            <h2 className="text-2xl sm:text-3xl font-bold">
              Welcome, {providerName ? providerName.split(" ")[0] : "Provider"} 👋
            </h2>

            <p className="text-white/75 mt-3 max-w-xl">
              Manage your service requests, grow your business, and connect
              with customers in Jeypore.
            </p>
          </div>

          <button
            onClick={() => navigate("/provider-dashboard/requests")}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-[#D4A373] text-[#4E1727] rounded-xl font-semibold hover:bg-[#e2b789] transition whitespace-nowrap"
          >
            <ClipboardList size={20} />
            View Requests
          </button>

        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

        <DashboardStatCard
          title="Total Requests"
          value={stats.totalRequests}
          description="All customer requests"
          icon={BriefcaseBusiness}
          color="maroon"
        />

        <DashboardStatCard
          title="Pending Requests"
          value={stats.pendingRequests}
          description="Waiting for your response"
          icon={Clock}
          color="orange"
        />

        <DashboardStatCard
          title="Accepted Jobs"
          value={stats.acceptedRequests}
          description="Jobs in progress"
          icon={TrendingUp}
          color="blue"
        />

        <DashboardStatCard
          title="Completed Jobs"
          value={stats.completedRequests}
          description="Successfully completed"
          icon={CheckCircle}
          color="green"
        />

      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-xl font-bold text-[#292329] mb-4">
          Quick Actions
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          {/* Service Requests */}
          <button
            onClick={() => navigate("/provider-dashboard/requests")}
            className="bg-white rounded-2xl border border-gray-100 p-5 text-left hover:shadow-lg hover:border-[#D4A373] transition group"
          >
            <div className="w-12 h-12 rounded-xl bg-[#641E32]/10 text-[#641E32] flex items-center justify-center mb-4">
              <ClipboardList size={24} />
            </div>

            <h3 className="font-semibold text-gray-800">
              Service Requests
            </h3>

            <p className="text-sm text-gray-500 mt-1">
              Respond to customer requests
            </p>

            <ArrowRight
              size={18}
              className="mt-4 text-[#641E32] group-hover:translate-x-1 transition"
            />
          </button>

          {/* My Jobs */}
          <button
            onClick={() => navigate("/provider-dashboard/jobs")}
            className="bg-white rounded-2xl border border-gray-100 p-5 text-left hover:shadow-lg hover:border-[#D4A373] transition group"
          >
            <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center mb-4">
              <BriefcaseBusiness size={24} />
            </div>

            <h3 className="font-semibold text-gray-800">
              My Jobs
            </h3>

            <p className="text-sm text-gray-500 mt-1">
              Manage accepted and completed jobs
            </p>

            <ArrowRight
              size={18}
              className="mt-4 text-[#641E32] group-hover:translate-x-1 transition"
            />
          </button>

          {/* Schedule */}
          <button
            onClick={() => navigate("/provider-dashboard/schedule")}
            className="bg-white rounded-2xl border border-gray-100 p-5 text-left hover:shadow-lg hover:border-[#D4A373] transition group"
          >
            <div className="w-12 h-12 rounded-xl bg-green-100 text-green-700 flex items-center justify-center mb-4">
              <CalendarDays size={24} />
            </div>

            <h3 className="font-semibold text-gray-800">
              My Schedule
            </h3>

            <p className="text-sm text-gray-500 mt-1">
              View your upcoming service schedule
            </p>

            <ArrowRight
              size={18}
              className="mt-4 text-[#641E32] group-hover:translate-x-1 transition"
            />
          </button>

        </div>
      </div>

      {/* Recent Requests */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">

        <div className="flex items-center justify-between p-5 sm:p-6 border-b border-gray-100">

          <div>
            <h2 className="text-xl font-bold text-gray-800">
              Recent Requests
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Latest customer activity
            </p>
          </div>

          <button
            onClick={() => navigate("/provider-dashboard/requests")}
            className="flex items-center gap-1 text-sm font-semibold text-[#641E32] hover:gap-2 transition-all"
          >
            View All
            <ArrowRight size={16} />
          </button>

        </div>

        {/* Empty State */}
        {requests.length === 0 ? (
          <div className="text-center py-12 px-6">

            <div className="w-16 h-16 rounded-full bg-[#641E32]/10 flex items-center justify-center mx-auto mb-4">
              <BriefcaseBusiness size={28} className="text-[#641E32}" />
            </div>

            <h3 className="font-semibold text-gray-800">
              No requests yet
            </h3>

            <p className="text-sm text-gray-500 mt-2">
              Customer service requests will appear here.
            </p>

          </div>
        ) : (
          <div className="divide-y divide-gray-100">

            {requests.slice(0, 5).map((request) => (
              <div
                key={request.id}
                className="p-5 sm:px-6 hover:bg-gray-50 transition"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                  <div>
                    <h3 className="font-semibold text-gray-800">
                      {request.service || "Service Request"}
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                      Customer: {request.customer_name || "Customer"}
                    </p>

                    <p className="text-xs text-gray-400 mt-2">
                      Requested on {formatDate(request.created_at)}
                    </p>
                  </div>

                  <span
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold capitalize self-start sm:self-center ${getStatusStyle(
                      request.status
                    )}`}
                  >
                    {request.status || "Unknown"}
                  </span>

                </div>
              </div>
            ))}

          </div>
        )}

      </div>

    </div>
  );
}