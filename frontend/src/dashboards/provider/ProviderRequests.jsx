import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import {
  Search,
  ClipboardList,
  CheckCircle,
  XCircle,
  Clock,
  Phone,
  MapPin,
  CalendarDays,
  Loader2,
} from "lucide-react";

import { supabase } from "../../services/supabase";

export default function ProviderRequests() {
  const { user } = useOutletContext();

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetchRequests();
  }, [user]);

  const fetchRequests = async () => {
    try {
      setLoading(true);

      const { data, error } = await supabase
        .from("service_requests")
        .select("*")
        .eq("provider_id", user.id)
      .order("created_at", { ascending: false });

      if (error) throw error;

      setRequests(data || []);
    } catch (error) {
      console.error("Error fetching requests:", error.message);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (requestId, newStatus) => {
    try {
      setUpdatingId(requestId);

      const { error } = await supabase
        .from("service_requests")
      .update({ status: newStatus })
      .eq("id", requestId)
      .eq("provider_id", user.id);

      if (error) throw error;

      setRequests((previousRequests) =>
        previousRequests.map((request) =>
          request.id === requestId
            ? { ...request, status: newStatus }
            : request
        )
      );
    } catch (error) {
      console.error("Status update failed:", error.message);
      alert("Unable to update request. Please try again.");
    } finally {
      setUpdatingId(null);
    }
  };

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

  const formatDate = (date) => {
    if (!date) return "Not specified";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const filteredRequests = requests.filter((request) => {
    const matchesSearch =
      request.service?.toLowerCase().includes(search.toLowerCase()) ||
      request.customer_name?.toLowerCase().includes(search.toLowerCase()) ||
      request.address?.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "all" ||
      request.status?.toLowerCase() === filter.toLowerCase();

    return matchesSearch && matchesFilter;
  });

  const counts = {
    all: requests.length,
    pending: requests.filter((r) => r.status?.toLowerCase() === "pending").length,
    accepted: requests.filter((r) => r.status?.toLowerCase() === "accepted").length,
    completed: requests.filter((r) => r.status?.toLowerCase() === "completed").length,
    rejected: requests.filter((r) => r.status?.toLowerCase() === "rejected").length,
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[300px]">
        <Loader2 className="animate-spin text-[#641E32]" size={32} />
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-bold text-[#292329]">
          Service Requests
        </h1>

        <p className="text-gray-500 mt-1">
          View, accept, and manage requests from customers in Jeypore.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">

        <div className="bg-white p-5 rounded-2xl border">
          <p className="text-sm text-gray-500">Total Requests</p>
          <h2 className="text-2xl font-bold mt-2">{counts.all}</h2>
        </div>

        <div className="bg-white p-5 rounded-2xl border">
          <p className="text-sm text-gray-500">Pending</p>
          <h2 className="text-2xl font-bold text-yellow-600 mt-2">
            {counts.pending}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-2xl border">
          <p className="text-sm text-gray-500">Accepted</p>
          <h2 className="text-2xl font-bold text-blue-600 mt-2">
            {counts.accepted}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-2xl border">
          <p className="text-sm text-gray-500">Completed</p>
          <h2 className="text-2xl font-bold text-green-600 mt-2">
            {counts.completed}
          </h2>
        </div>

      </div>

      {/* Search & Filters */}
      <div className="bg-white rounded-2xl border p-4 space-y-4">

        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search by customer, service, or address..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border rounded-xl outline-none focus:ring-2 focus:ring-[#641E32]/20"
          />
        </div>

        <div className="flex gap-2 flex-wrap">

          {["all", "pending", "accepted", "completed", "rejected"].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-xl text-sm font-medium capitalize transition ${
                filter === status
                  ? "bg-[#641E32] text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {status} ({counts[status]})
            </button>
          ))}

        </div>

      </div>

      {/* Requests List */}
      <div className="space-y-4">

        {filteredRequests.length === 0 ? (
          <div className="bg-white rounded-2xl border p-12 text-center">

            <div className="w-16 h-16 rounded-full bg-[#641E32]/10 flex items-center justify-center mx-auto mb-4">
              <ClipboardList size={28} className="text-[#641E32]" />
            </div>

            <h3 className="text-lg font-semibold text-gray-800">
              No requests found
            </h3>

            <p className="text-gray-500 mt-2">
              {search
                ? "Try changing your search."
                : "Customer requests will appear here when they book your services."}
            </p>

          </div>
        ) : (
          filteredRequests.map((request) => (
            <div
              key={request.id}
              className="bg-white rounded-2xl border p-5 sm:p-6 shadow-sm hover:shadow-md transition"
            >

              {/* Request Header */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">

                <div>
                  <h3 className="text-lg font-bold text-gray-800">
                    {request.service || "Service Request"}
                  </h3>

                  <p className="text-sm text-gray-500 mt-1">
                    Customer: {request.customer_name || "Unknown"}
                  </p>
                </div>

                <span
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold capitalize self-start ${getStatusStyle(
                    request.status
                  )}`}
                >
                  {request.status || "Unknown"}
                </span>

              </div>

              {/* Request Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">

                <div className="flex items-start gap-2 text-sm text-gray-600">
                  <Phone size={17} className="text-[#641E32] mt-0.5" />
                  <span>{request.phone || "Phone not provided"}</span>
                </div>

                <div className="flex items-start gap-2 text-sm text-gray-600">
                  <CalendarDays size={17} className="text-[#641E32] mt-0.5" />
                  <span>{formatDate(request.service_date)}</span>
                </div>

                <div className="flex items-start gap-2 text-sm text-gray-600 sm:col-span-2">
                  <MapPin size={17} className="text-[#641E32] mt-0.5" />
                  <span>{request.address || "Address not provided"}</span>
                </div>

              </div>

              {request.description && (
                <div className="mt-4 bg-gray-50 rounded-xl p-4">
                  <p className="text-sm text-gray-600">
                    <span className="font-semibold text-gray-700">
                      Customer Description:
                    </span>{" "}
                    {request.description}
                  </p>
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-wrap gap-3 mt-6">

                {request.status?.toLowerCase() === "pending" && (
                  <>
                    <button
                      onClick={() => updateStatus(request.id, "accepted")}
                      disabled={updatingId === request.id}
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-green-600 text-white hover:bg-green-700 disabled:opacity-50 transition"
                    >
                      {updatingId === request.id ? (
                        <Loader2 size={18} className="animate-spin" />
                      ) : (
                        <CheckCircle size={18} />
                      )}
                      Accept Request
                    </button>

                    <button
                      onClick={() => updateStatus(request.id, "rejected")}
                      disabled={updatingId === request.id}
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 disabled:opacity-50 transition"
                    >
                      <XCircle size={18} />
                      Reject
                    </button>
                  </>
                )}

                {request.status?.toLowerCase() === "accepted" && (
                  <button
                    onClick={() => updateStatus(request.id, "completed")}
                    disabled={updatingId === request.id}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#641E32] text-white hover:bg-[#4E1727] disabled:opacity-50 transition"
                  >
                    {updatingId === request.id ? (
                      <Loader2 size={18} className="animate-spin" />
                    ) : (
                      <CheckCircle size={18} />
                    )}
                    Mark as Completed
                  </button>
                )}

              </div>

            </div>
          ))
        )}

      </div>

    </div>
  );
}