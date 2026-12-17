import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import {
  CalendarDays,
  MapPin,
  Clock,
  CheckCircle,
  XCircle,
  ClipboardList,
} from "lucide-react";

import { supabase } from "../../services/supabase";
import DashboardLoading from "../shared/DashboardLoading";

export default function CustomerBookings() {
  const { user } = useOutletContext();

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetchBookings();
  }, [user]);

  const fetchBookings = async () => {
    try {
      setLoading(true);

      const { data, error } = await supabase
        .from("service_requests")
        .select("*")
        .eq("customer_id", user.id)
        .order("service_date", { ascending: true });

      if (error) throw error;

      setRequests(data || []);
    } catch (error) {
      console.error("Error fetching bookings:", error.message);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date) => {
    if (!date) return "Date not scheduled";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "accepted":
        return "bg-blue-100 text-blue-700";
      case "completed":
        return "bg-green-100 text-green-700";
      case "pending":
        return "bg-yellow-100 text-yellow-700";
      case "rejected":
      case "cancelled":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const filteredRequests = requests.filter((request) => {
    if (filter === "all") return true;

    return request.status?.toLowerCase() === filter;
  });

  const upcomingBookings = requests.filter((request) => {
    if (!request.service_date) return false;

    const serviceDate = new Date(request.service_date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return (
      serviceDate >= today &&
      ["accepted", "pending"].includes(request.status?.toLowerCase())
    );
  });

  const completedBookings = requests.filter(
    (request) => request.status?.toLowerCase() === "completed"
  );

  if (loading) {
    return <DashboardLoading message="Loading your bookings..." />;
  }

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#641E32]/10 flex items-center justify-center text-[#641E32]">
            <CalendarDays size={28} />
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#292329]">
              My Bookings
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Manage your scheduled and completed services.
            </p>
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

        <div className="bg-white p-5 rounded-2xl border border-gray-100">
          <p className="text-sm text-gray-500">Total Bookings</p>
          <p className="text-3xl font-bold text-[#641E32] mt-2">
            {requests.length}
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-100">
          <p className="text-sm text-gray-500">Upcoming Services</p>
          <p className="text-3xl font-bold text-blue-600 mt-2">
            {upcomingBookings.length}
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-100">
          <p className="text-sm text-gray-500">Completed Services</p>
          <p className="text-3xl font-bold text-green-600 mt-2">
            {completedBookings.length}
          </p>
        </div>

      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl p-5 border border-gray-100">
        <div className="flex flex-wrap gap-2">
          {[
            { label: "All", value: "all" },
            { label: "Pending", value: "pending" },
            { label: "Accepted", value: "accepted" },
            { label: "Completed", value: "completed" },
            { label: "Cancelled", value: "cancelled" },
          ].map((item) => (
            <button
              key={item.value}
              onClick={() => setFilter(item.value)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                filter === item.value
                  ? "bg-[#641E32] text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Booking List */}
      <div className="space-y-4">

        {filteredRequests.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-gray-100">
            <CalendarDays size={42} className="mx-auto text-gray-300 mb-4" />

            <h3 className="text-lg font-semibold text-gray-800">
              No bookings found
            </h3>

            <p className="text-sm text-gray-500 mt-2">
              Your scheduled services will appear here.
            </p>
          </div>
        ) : (
          filteredRequests.map((request) => (
            <div
              key={request.id}
              className="bg-white rounded-2xl border border-gray-100 p-5 sm:p-6 shadow-sm hover:shadow-md transition"
            >

              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#641E32]/10 flex items-center justify-center text-[#641E32] flex-shrink-0">
                    <ClipboardList size={22} />
                  </div>

                  <div>
                    <h3 className="font-bold text-lg text-gray-800">
                      {request.service || "Service"}
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                      Provider: {request.provider_name || "Not assigned"}
                    </p>
                  </div>
                </div>

                <span
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold capitalize self-start ${getStatusStyle(
                    request.status
                  )}`}
                >
                  {request.status || "Unknown"}
                </span>

              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5 pt-5 border-t border-gray-100">

                <div className="flex gap-3">
                  <CalendarDays size={18} className="text-[#641E32]" />
                  <div>
                    <p className="text-xs text-gray-400">Service Date</p>
                    <p className="text-sm font-medium text-gray-700 mt-1">
                      {formatDate(request.service_date)}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <MapPin size={18} className="text-[#641E32]" />
                  <div>
                    <p className="text-xs text-gray-400">Service Location</p>
                    <p className="text-sm font-medium text-gray-700 mt-1">
                      {request.address || "Address not specified"}
                    </p>
                  </div>
                </div>

              </div>

              {request.description && (
                <div className="mt-4 bg-[#FFF9F4] rounded-xl p-4">
                  <p className="text-xs text-gray-400 mb-1">
                    Service Description
                  </p>
                  <p className="text-sm text-gray-700">
                    {request.description}
                  </p>
                </div>
              )}

            </div>
          ))
        )}

      </div>

    </div>
  );
}