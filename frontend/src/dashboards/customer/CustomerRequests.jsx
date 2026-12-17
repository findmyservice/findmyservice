import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import {
  ClipboardList,
  Search,
  Calendar,
  MapPin,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
} from "lucide-react";

import { supabase } from "../../services/supabase";
import DashboardLoading from "../shared/DashboardLoading";

export default function CustomerRequests() {
  const { user } = useOutletContext();

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchRequests();
  }, [user]);

  const fetchRequests = async () => {
    try {
      setLoading(true);

      const { data, error } = await supabase
        .from("service_requests")
        .select("*")
        .eq("customer_id", user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;

      setRequests(data || []);
    } catch (error) {
      console.error("Error fetching requests:", error.message);
    } finally {
      setLoading(false);
    }
  };

  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "pending":
        return {
          color: "bg-yellow-100 text-yellow-700",
          icon: Clock,
        };
      case "accepted":
        return {
          color: "bg-blue-100 text-blue-700",
          icon: CheckCircle,
        };
      case "completed":
        return {
          color: "bg-green-100 text-green-700",
          icon: CheckCircle,
        };
      case "rejected":
        return {
          color: "bg-red-100 text-red-700",
          icon: XCircle,
        };
      case "cancelled":
        return {
          color: "bg-gray-100 text-gray-700",
          icon: XCircle,
        };
      default:
        return {
          color: "bg-gray-100 text-gray-700",
          icon: AlertCircle,
        };
    }
  };

  const formatDate = (date) => {
    if (!date) return "Not specified";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const filteredRequests = requests.filter((request) => {
    const matchesFilter =
      filter === "all" ||
      request.status?.toLowerCase() === filter.toLowerCase();

    const matchesSearch =
      request.service?.toLowerCase().includes(search.toLowerCase()) ||
      request.provider_name?.toLowerCase().includes(search.toLowerCase()) ||
      request.address?.toLowerCase().includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const filterOptions = [
    { label: "All Requests", value: "all" },
    { label: "Pending", value: "pending" },
    { label: "Accepted", value: "accepted" },
    { label: "Completed", value: "completed" },
    { label: "Rejected", value: "rejected" },
  ];

  if (loading) {
    return <DashboardLoading message="Loading your service requests..." />;
  }

  return (
    <div className="space-y-6">

      {/* Page Introduction */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#641E32]/10 text-[#641E32] flex items-center justify-center">
            <ClipboardList size={28} />
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#292329]">
              My Service Requests
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Track all your service requests in one place.
            </p>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">

        {[
          {
            title: "Total",
            value: requests.length,
            color: "text-[#641E32]",
          },
          {
            title: "Pending",
            value: requests.filter((r) => r.status?.toLowerCase() === "pending").length,
            color: "text-yellow-600",
          },
          {
            title: "Accepted",
            value: requests.filter((r) => r.status?.toLowerCase() === "accepted").length,
            color: "text-blue-600",
          },
          {
            title: "Completed",
            value: requests.filter((r) => r.status?.toLowerCase() === "completed").length,
            color: "text-green-600",
          },
        ].map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm"
          >
            <p className="text-sm text-gray-500">{item.title}</p>
            <p className={`text-3xl font-bold mt-2 ${item.color}`}>
              {item.value}
            </p>
          </div>
        ))}

      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-2xl p-5 border border-gray-100 space-y-4">

        <div className="relative">
          <Search
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search service, provider or address..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-[#641E32]/20 focus:border-[#641E32]"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1">
          {filterOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => setFilter(option.value)}
              className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition ${
                filter === option.value
                  ? "bg-[#641E32] text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>

      </div>

      {/* Requests List */}
      <div className="space-y-4">

        {filteredRequests.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-gray-100">

            <div className="w-16 h-16 rounded-full bg-[#641E32]/10 flex items-center justify-center mx-auto mb-4">
              <ClipboardList size={28} className="text-[#641E32]" />
            </div>

            <h3 className="text-lg font-semibold text-[#292329]">
              No requests found
            </h3>

            <p className="text-gray-500 text-sm mt-2">
              {search || filter !== "all"
                ? "Try changing your search or filter."
                : "You haven't submitted any service requests yet."}
            </p>

          </div>
        ) : (
          filteredRequests.map((request) => {
            const statusStyle = getStatusStyle(request.status);
            const StatusIcon = statusStyle.icon;

            return (
              <div
                key={request.id}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-6 hover:shadow-md transition"
              >

                <div className="flex flex-col sm:flex-row sm:justify-between gap-4">

                  {/* Request Information */}
                  <div className="flex gap-4">

                    <div className="w-12 h-12 rounded-xl bg-[#641E32]/10 flex items-center justify-center text-[#641E32] flex-shrink-0">
                      <ClipboardList size={22} />
                    </div>

                    <div>
                      <h3 className="font-bold text-lg text-[#292329]">
                        {request.service || "Service Request"}
                      </h3>

                      <p className="text-sm text-gray-500 mt-1">
                        Provider: {request.provider_name || "Not assigned"}
                      </p>

                      <p className="text-xs text-gray-400 mt-1">
                        Request ID: {String(request.id).slice(0, 8)}
                      </p>
                    </div>

                  </div>

                  {/* Status */}
                  <div>
                    <span
                      className={`inline-flex items-center gap-2 px-3 py-2 rounded-full text-sm font-semibold capitalize ${statusStyle.color}`}
                    >
                      <StatusIcon size={16} />
                      {request.status || "Unknown"}
                    </span>
                  </div>

                </div>

                {/* Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5 pt-5 border-t border-gray-100">

                  <div className="flex items-start gap-3 text-sm text-gray-600">
                    <Calendar size={18} className="text-[#641E32] mt-0.5" />
                    <div>
                      <p className="text-gray-400 text-xs">Requested On</p>
                      <p className="font-medium mt-1">
                        {formatDate(request.created_at)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 text-sm text-gray-600">
                    <MapPin size={18} className="text-[#641E32] mt-0.5" />
                    <div>
                      <p className="text-gray-400 text-xs">Service Address</p>
                      <p className="font-medium mt-1">
                        {request.address || "Not specified"}
                      </p>
                    </div>
                  </div>

                </div>

                {/* Description */}
                {request.description && (
                  <div className="mt-4 bg-[#FFF9F4] rounded-xl p-4">
                    <p className="text-xs text-gray-400 mb-1">
                      Description
                    </p>
                    <p className="text-sm text-gray-700">
                      {request.description}
                    </p>
                  </div>
                )}

              </div>
            );
          })
        )}

      </div>

    </div>
  );
}