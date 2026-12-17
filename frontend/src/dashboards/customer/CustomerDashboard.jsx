import { useEffect, useState } from "react";
import { useOutletContext, useNavigate } from "react-router-dom";

import {
  ClipboardList,
  Clock,
  CheckCircle2,
  Search,
  ArrowRight,
  MapPin,
  Calendar,
  Wrench,
  Sparkles,
  ArrowUpRight,
  BriefcaseBusiness,
} from "lucide-react";

import { supabase } from "../../services/supabase";
import DashboardLoading from "../shared/DashboardLoading";

export default function CustomerDashboard() {
  const { user } = useOutletContext();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);

  const [stats, setStats] = useState({
    totalRequests: 0,
    pendingRequests: 0,
    completedRequests: 0,
  });

  const [recentRequests, setRecentRequests] = useState([]);

  useEffect(() => {
    if (user?.id) {
      fetchDashboardData();
    } else {
      setLoading(false);
    }
  }, [user?.id]);

  // ==========================================
  // FETCH DASHBOARD DATA
  // ==========================================

  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      const { data, error } = await supabase
        .from("service_requests")
        .select("*")
        .eq("customer_id", user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;

      const requests = data || [];

      setStats({
        totalRequests: requests.length,

        pendingRequests: requests.filter(
          (request) =>
            request.status?.toLowerCase() === "pending"
        ).length,

        completedRequests: requests.filter(
          (request) =>
            request.status?.toLowerCase() === "completed"
        ).length,
      });

      setRecentRequests(requests.slice(0, 5));
    } catch (error) {
      console.error("Dashboard error:", error.message);
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // CUSTOMER NAME
  // ==========================================

  const customerName =
    user?.full_name?.trim()?.split(" ")[0] || "Customer";

  // ==========================================
  // DATE FORMAT
  // ==========================================

  const formatDate = (date) => {
    if (!date) return "Not specified";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // ==========================================
  // STATUS STYLING
  // ==========================================

  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "completed":
        return "bg-green-50 text-green-700 border-green-200";

      case "pending":
        return "bg-amber-50 text-amber-700 border-amber-200";

      case "accepted":
        return "bg-blue-50 text-blue-700 border-blue-200";

      case "rejected":
        return "bg-red-50 text-red-700 border-red-200";

      default:
        return "bg-gray-50 text-gray-600 border-gray-200";
    }
  };

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return <DashboardLoading message="Loading your dashboard..." />;
  }

  // ==========================================
  // DASHBOARD
  // ==========================================

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-7">

      {/* ======================================
          WELCOME BANNER
      ====================================== */}

      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#641E32] via-[#581A2D] to-[#4E1727] p-6 sm:p-8 lg:p-10 text-white shadow-xl">

        {/* Decorative circles */}

        <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/5" />

        <div className="absolute -right-5 -bottom-28 h-64 w-64 rounded-full bg-[#D4A373]/10" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-7">

          <div className="max-w-2xl">

            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4A373]/30 bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-wider text-[#E8BB8D] mb-5">
              <Sparkles size={14} />
              CUSTOMER DASHBOARD
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
              Welcome back, {customerName} 👋
            </h1>

            <p className="mt-3 max-w-xl text-sm sm:text-base leading-relaxed text-white/75">
              Find trusted professionals in Jeypore for all your
              service needs. Book services, manage requests and
              track everything from one place.
            </p>

            <div className="mt-5 flex items-center gap-2 text-sm text-white/70">
              <MapPin size={16} className="text-[#D4A373]" />
              Jeypore, Odisha
            </div>

          </div>

          <div className="relative shrink-0">

            <button
              onClick={() => navigate("/search")}
              className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#D4A373] px-6 py-3.5 font-semibold text-[#4E1727] shadow-lg transition-all hover:-translate-y-1 hover:bg-[#E2B789] hover:shadow-xl"
            >
              <Search size={19} />
              Find a Service
              <ArrowRight size={17} />
            </button>

          </div>

        </div>
      </section>

      {/* ======================================
          STATISTICS
      ====================================== */}

      <section>

        <div className="mb-4 flex items-center justify-between">

          <div>
            <h2 className="text-lg font-bold text-[#292329]">
              Your Activity
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Overview of your service requests
            </p>
          </div>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">

          {/* TOTAL REQUESTS */}

          <div className="group rounded-2xl border border-[#641E32]/10 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">

            <div className="flex items-center justify-between">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#641E32]/10 text-[#641E32]">
                <ClipboardList size={21} />
              </div>

              <span className="text-xs font-medium text-gray-400">
                ALL TIME
              </span>

            </div>

            <div className="mt-5">

              <p className="text-sm font-medium text-gray-500">
                Total Requests
              </p>

              <h3 className="mt-1 text-3xl font-bold text-[#292329]">
                {stats.totalRequests}
              </h3>

              <p className="mt-2 text-xs text-gray-400">
                All your service bookings
              </p>

            </div>

          </div>

          {/* PENDING REQUESTS */}

          <div className="group rounded-2xl border border-orange-100 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">

            <div className="flex items-center justify-between">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                <Clock size={21} />
              </div>

              <span className="text-xs font-medium text-gray-400">
                IN PROGRESS
              </span>

            </div>

            <div className="mt-5">

              <p className="text-sm font-medium text-gray-500">
                Pending Requests
              </p>

              <h3 className="mt-1 text-3xl font-bold text-[#292329]">
                {stats.pendingRequests}
              </h3>

              <p className="mt-2 text-xs text-gray-400">
                Awaiting action
              </p>

            </div>

          </div>

          {/* COMPLETED REQUESTS */}

          <div className="group rounded-2xl border border-green-100 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">

            <div className="flex items-center justify-between">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-green-600">
                <CheckCircle2 size={21} />
              </div>

              <span className="text-xs font-medium text-gray-400">
                SUCCESSFUL
              </span>

            </div>

            <div className="mt-5">

              <p className="text-sm font-medium text-gray-500">
                Completed Services
              </p>

              <h3 className="mt-1 text-3xl font-bold text-[#292329]">
                {stats.completedRequests}
              </h3>

              <p className="mt-2 text-xs text-gray-400">
                Successfully completed
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* ======================================
          QUICK ACTIONS
      ====================================== */}

      <section>

        <div className="mb-4">

          <h2 className="text-lg font-bold text-[#292329]">
            Quick Actions
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Everything you need, just one click away
          </p>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">

          {/* FIND SERVICES */}

          <button
            onClick={() => navigate("/search")}
            className="group flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5 text-left shadow-sm transition-all hover:-translate-y-1 hover:border-[#D4A373] hover:shadow-lg"
          >

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#641E32]/10 text-[#641E32] transition group-hover:bg-[#641E32] group-hover:text-white">
              <Search size={23} />
            </div>

            <div className="min-w-0 flex-1">

              <h3 className="font-semibold text-[#292329]">
                Find Services
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Explore professionals near you
              </p>

            </div>

            <ArrowUpRight
              size={19}
              className="shrink-0 text-gray-400 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#641E32]"
            />

          </button>

          {/* MY REQUESTS */}

          <button
            onClick={() => navigate("/customer-dashboard/requests")}
            className="group flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5 text-left shadow-sm transition-all hover:-translate-y-1 hover:border-[#D4A373] hover:shadow-lg"
          >

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#D4A373]/20 text-[#8B5E34] transition group-hover:bg-[#D4A373] group-hover:text-[#4E1727]">
              <ClipboardList size={23} />
            </div>

            <div className="min-w-0 flex-1">

              <h3 className="font-semibold text-[#292329]">
                My Requests
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Track your service bookings
              </p>

            </div>

            <ArrowUpRight
              size={19}
              className="shrink-0 text-gray-400 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#641E32]"
            />

          </button>

          {/* MY PROFILE */}

          <button
            onClick={() => navigate("/customer-dashboard/profile")}
            className="group flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5 text-left shadow-sm transition-all hover:-translate-y-1 hover:border-[#D4A373] hover:shadow-lg"
          >

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
              <Wrench size={23} />
            </div>

            <div className="min-w-0 flex-1">

              <h3 className="font-semibold text-[#292329]">
                My Profile
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Update your personal information
              </p>

            </div>

            <ArrowUpRight
              size={19}
              className="shrink-0 text-gray-400 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#641E32]"
            />

          </button>

        </div>

      </section>

      {/* ======================================
          RECENT SERVICE REQUESTS
      ====================================== */}

      <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">

        {/* HEADER */}

        <div className="flex flex-col gap-3 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">

          <div>

            <h2 className="text-lg font-bold text-[#292329]">
              Recent Service Requests
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Keep track of your latest bookings
            </p>

          </div>

          <button
            onClick={() => navigate("/customer-dashboard/requests")}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#641E32] transition hover:gap-3"
          >
            View All
            <ArrowRight size={17} />
          </button>

        </div>

        {/* EMPTY STATE */}

        {recentRequests.length === 0 ? (

          <div className="px-5 py-14 text-center sm:px-8">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#641E32]/10 text-[#641E32]">
              <BriefcaseBusiness size={29} />
            </div>

            <h3 className="mt-5 text-lg font-semibold text-[#292329]">
              No service requests yet
            </h3>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-gray-500">
              You haven't booked any services yet. Discover trusted
              professionals and get started today.
            </p>

            <button
              onClick={() => navigate("/search")}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#641E32] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#4E1727]"
            >
              <Search size={17} />
              Find Your First Service
            </button>

          </div>

        ) : (

          /* REQUEST LIST */

          <div className="divide-y divide-gray-100">

            {recentRequests.map((request) => (

              <div
                key={request.id}
                className="flex flex-col gap-4 p-5 transition hover:bg-[#FFF9F4]/60 sm:flex-row sm:items-center sm:justify-between sm:px-6"
              >

                <div className="flex min-w-0 items-start gap-4">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#641E32]/10 text-[#641E32]">
                    <Wrench size={21} />
                  </div>

                  <div className="min-w-0">

                    <h3 className="font-semibold text-[#292329]">
                      {request.service || "Service Request"}
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      Provider: {request.provider_name || "Not assigned"}
                    </p>

                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-gray-500">

                      <span className="flex items-center gap-1.5">
                        <Calendar size={14} />
                        {formatDate(request.created_at)}
                      </span>

                      {request.address && (
                        <span className="flex items-center gap-1.5">
                          <MapPin size={14} />
                          {request.address}
                        </span>
                      )}

                    </div>

                  </div>

                </div>

                <div className="flex items-center justify-between gap-3 sm:justify-end">

                  <span
                    className={`inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-semibold capitalize ${getStatusStyle(request.status)}`}
                  >
                    {request.status || "Unknown"}
                  </span>

                </div>

              </div>

            ))}

          </div>

        )}

      </section>

      {/* ======================================
          BOTTOM DISCOVERY BANNER
      ====================================== */}

      <section className="flex flex-col gap-4 rounded-2xl border border-[#D4A373]/30 bg-gradient-to-r from-[#FFF9F4] to-[#F9EBDD] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">

        <div className="flex items-start gap-4">

          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#641E32] shadow-sm">
            <Sparkles size={21} />
          </div>

          <div>

            <h3 className="font-bold text-[#4E1727]">
              Need a service today?
            </h3>

            <p className="mt-1 text-sm text-[#746B70]">
              Discover trusted local professionals in Jeypore.
            </p>

          </div>

        </div>

        <button
          onClick={() => navigate("/search")}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#641E32] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#4E1727]"
        >
          Explore Services
          <ArrowRight size={17} />
        </button>

      </section>

    </div>
  );
}