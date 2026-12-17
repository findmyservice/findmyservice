import { useEffect, useState } from "react";
import { supabase } from "../../supabaseClient";
import {
  Search,
  RefreshCw,
  ClipboardList,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Eye,
  Calendar,
  Phone,
  User,
  MapPin,
  Wrench,
  PlayCircle,
  Ban,
  Filter,
} from "lucide-react";

const STATUS_OPTIONS = [
  "Pending",
  "Accepted",
  "In Progress",
  "Completed",
  "Rejected",
  "Cancelled",
];

const statusColors = {
  Pending: "bg-yellow-100 text-yellow-700",
  Accepted: "bg-blue-100 text-blue-700",
  "In Progress": "bg-purple-100 text-purple-700",
  Completed: "bg-green-100 text-green-700",
  Rejected: "bg-red-100 text-red-700",
  Cancelled: "bg-gray-100 text-gray-700",
};

const normalizeStatus = (status) => {
  const found = STATUS_OPTIONS.find(
    (item) => item.toLowerCase() === String(status || "").toLowerCase()
  );

  return found || "Pending";
};

const getActions = (status) => {
  switch (normalizeStatus(status)) {
    case "Pending":
      return [
        { label: "Accept", status: "Accepted", color: "bg-blue-600" },
        { label: "Reject", status: "Rejected", color: "bg-red-600" },
      ];

    case "Accepted":
      return [
        {
          label: "Start Service",
          status: "In Progress",
          color: "bg-purple-600",
        },
        { label: "Cancel", status: "Cancelled", color: "bg-gray-600" },
      ];

    case "In Progress":
      return [
        {
          label: "Complete",
          status: "Completed",
          color: "bg-green-600",
        },
        { label: "Cancel", status: "Cancelled", color: "bg-gray-600" },
      ];

    default:
      return [];
  }
};

const StatCard = ({ title, value, icon: Icon, color }) => (
  <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <h3 className="text-2xl font-bold text-gray-800 mt-1">{value}</h3>
      </div>

      <div className={`p-3 rounded-lg ${color}`}>
        <Icon size={21} />
      </div>
    </div>
  </div>
);

export default function ManageRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [serviceFilter, setServiceFilter] = useState("All");

  const [selectedRequest, setSelectedRequest] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Fetch service requests
  const fetchRequests = async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    setError("");

    try {
      const { data, error } = await supabase
        .from("service_requests")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;

      setRequests(data || []);
    } catch (err) {
      console.error("Fetch requests error:", err);
      setError("Failed to load service requests.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  // Update request status
  const updateStatus = async (requestId, newStatus) => {
    const request = requests.find((item) => item.id === requestId);

    if (!request) return;

    setUpdatingId(requestId);
    setError("");
    setSuccess("");

    try {
      const { error } = await supabase
        .from("service_requests")
        .update({ status: newStatus })
        .eq("id", requestId);

      if (error) throw error;

      setRequests((previous) =>
        previous.map((item) =>
          item.id === requestId
            ? { ...item, status: newStatus }
            : item
        )
      );

      setSelectedRequest((previous) =>
        previous && previous.id === requestId
          ? { ...previous, status: newStatus }
          : previous
      );

      setSuccess(`Request status updated to ${newStatus}.`);
    } catch (err) {
      console.error("Update request error:", err);
      setError("Unable to update request status. Please try again.");
    } finally {
      setUpdatingId(null);
    }
  };

  // Search filtering
  const filteredRequests = requests.filter((request) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      !searchText ||
      request.customer_name?.toLowerCase().includes(searchText) ||
      request.provider_name?.toLowerCase().includes(searchText) ||
      request.service?.toLowerCase().includes(searchText) ||
      request.phone?.toLowerCase().includes(searchText) ||
      request.address?.toLowerCase().includes(searchText);

    const matchesStatus =
      statusFilter === "All" ||
      normalizeStatus(request.status) === statusFilter;

    const matchesService =
      serviceFilter === "All" ||
      request.service === serviceFilter;

    return matchesSearch && matchesStatus && matchesService;
  });

  // Unique service list
  const services = [
    ...new Set(
      requests
        .map((request) => request.service)
        .filter(Boolean)
    ),
  ].sort();

  // Statistics
  const stats = {
    total: requests.length,
    pending: requests.filter(
      (r) => normalizeStatus(r.status) === "Pending"
    ).length,
    accepted: requests.filter(
      (r) => normalizeStatus(r.status) === "Accepted"
    ).length,
    inProgress: requests.filter(
      (r) => normalizeStatus(r.status) === "In Progress"
    ).length,
    completed: requests.filter(
      (r) => normalizeStatus(r.status) === "Completed"
    ).length,
    rejected: requests.filter(
      (r) => normalizeStatus(r.status) === "Rejected"
    ).length,
    cancelled: requests.filter(
      (r) => normalizeStatus(r.status) === "Cancelled"
    ).length,
  };

  const formatDate = (date) => {
    if (!date) return "Not specified";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatDateTime = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Service Requests
          </h1>

          <p className="text-gray-500 mt-1">
            Manage and monitor customer service requests.
          </p>
        </div>

        <button
          onClick={() => fetchRequests(true)}
          disabled={refreshing}
          className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg
          bg-[#641E32] text-white hover:bg-[#4E1727] transition disabled:opacity-60"
        >
          <RefreshCw
            size={17}
            className={refreshing ? "animate-spin" : ""}
          />

          {refreshing ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {/* Error message */}
      {error && (
        <div className="flex items-center gap-2 bg-red-50 border border-red-200
        text-red-700 p-3 rounded-lg">
          <AlertCircle size={18} />
          {error}
        </div>
      )}

      {/* Success message */}
      {success && (
        <div className="flex items-center gap-2 bg-green-50 border border-green-200
        text-green-700 p-3 rounded-lg">
          <CheckCircle size={18} />
          {success}
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

        <StatCard
          title="Total Requests"
          value={stats.total}
          icon={ClipboardList}
          color="bg-[#F5E9EC] text-[#641E32]"
        />

        <StatCard
          title="Pending"
          value={stats.pending}
          icon={Clock}
          color="bg-yellow-100 text-yellow-700"
        />

        <StatCard
          title="Accepted"
          value={stats.accepted}
          icon={CheckCircle}
          color="bg-blue-100 text-blue-700"
        />

        <StatCard
          title="In Progress"
          value={stats.inProgress}
          icon={PlayCircle}
          color="bg-purple-100 text-purple-700"
        />

        <StatCard
          title="Completed"
          value={stats.completed}
          icon={CheckCircle}
          color="bg-green-100 text-green-700"
        />

        <StatCard
          title="Rejected"
          value={stats.rejected}
          icon={XCircle}
          color="bg-red-100 text-red-700"
        />

        <StatCard
          title="Cancelled"
          value={stats.cancelled}
          icon={Ban}
          color="bg-gray-100 text-gray-700"
        />

      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          {/* Search */}
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search customer, provider, service..."
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200
              rounded-lg outline-none focus:ring-2 focus:ring-[#641E32]/20
              focus:border-[#641E32]"
            />
          </div>

          {/* Status filter */}
          <div className="relative">
            <Filter
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200
              rounded-lg outline-none focus:ring-2 focus:ring-[#641E32]/20"
            >
              <option value="All">All Statuses</option>

              {STATUS_OPTIONS.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          {/* Service filter */}
          <div>
            <select
              value={serviceFilter}
              onChange={(e) => setServiceFilter(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg
              outline-none focus:ring-2 focus:ring-[#641E32]/20"
            >
              <option value="All">All Services</option>

              {services.map((service) => (
                <option key={service} value={service}>
                  {service}
                </option>
              ))}
            </select>
          </div>

        </div>
      </div>

      {/* Requests table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">

        {loading ? (
          <div className="flex justify-center items-center py-16">
            <RefreshCw className="animate-spin text-[#641E32]" size={28} />
          </div>
        ) : filteredRequests.length === 0 ? (
          <div className="text-center py-16">
            <ClipboardList size={40} className="mx-auto text-gray-300 mb-3" />

            <h3 className="font-semibold text-gray-700">
              No service requests found
            </h3>

            <p className="text-gray-500 text-sm mt-1">
              Try changing your search or filters.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">

            <table className="w-full min-w-[900px]">

              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="text-left px-5 py-4 text-xs font-semibold text-gray-500 uppercase">
                    Customer
                  </th>

                  <th className="text-left px-5 py-4 text-xs font-semibold text-gray-500 uppercase">
                    Service
                  </th>

                  <th className="text-left px-5 py-4 text-xs font-semibold text-gray-500 uppercase">
                    Provider
                  </th>

                  <th className="text-left px-5 py-4 text-xs font-semibold text-gray-500 uppercase">
                    Service Date
                  </th>

                  <th className="text-left px-5 py-4 text-xs font-semibold text-gray-500 uppercase">
                    Status
                  </th>

                  <th className="text-center px-5 py-4 text-xs font-semibold text-gray-500 uppercase">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">

                {filteredRequests.map((request) => {
                  const status = normalizeStatus(request.status);

                  return (
                    <tr key={request.id} className="hover:bg-gray-50 transition">

                      {/* Customer */}
                      <td className="px-5 py-4">
                        <p className="font-medium text-gray-800">
                          {request.customer_name || "Unknown Customer"}
                        </p>

                        <p className="text-sm text-gray-500">
                          {request.phone || "No phone"}
                        </p>
                      </td>

                      {/* Service */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <Wrench size={16} className="text-gray-400" />

                          <span className="text-gray-700">
                            {request.service || "Unknown Service"}
                          </span>
                        </div>
                      </td>

                      {/* Provider */}
                      <td className="px-5 py-4 text-gray-700">
                        {request.provider_name || "Not assigned"}
                      </td>

                      {/* Service date */}
                      <td className="px-5 py-4 text-gray-600">
                        {formatDate(request.service_date)}
                      </td>

                      {/* Status */}
                      <td className="px-5 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium
                          ${statusColors[status]}`}
                        >
                          {status}
                        </span>
                      </td>

                      {/* View */}
                      <td className="px-5 py-4 text-center">
                        <button
                          onClick={() => setSelectedRequest(request)}
                          className="inline-flex items-center gap-1 px-3 py-2 rounded-lg
                          bg-gray-100 text-gray-700 hover:bg-[#641E32]
                          hover:text-white transition"
                        >
                          <Eye size={16} />
                          View
                        </button>
                      </td>

                    </tr>
                  );
                })}

              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Results count */}
      {!loading && (
        <p className="text-sm text-gray-500">
          Showing {filteredRequests.length} of {requests.length} requests
        </p>
      )}

      {/* Request details modal */}
      {selectedRequest && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={() => setSelectedRequest(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh]
            overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >

            {/* Modal header */}
            <div className="flex items-center justify-between p-5 border-b">
              <div>
                <h2 className="text-xl font-bold text-gray-800">
                  Request Details
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Service request information
                </p>
              </div>

              <button
                onClick={() => setSelectedRequest(null)}
                className="text-gray-400 hover:text-gray-700 text-2xl"
              >
                ×
              </button>
            </div>

            {/* Modal content */}
            <div className="p-5 space-y-5">

              {/* Customer */}
              <div className="flex items-start gap-3">
                <User className="text-[#641E32] mt-1" size={19} />

                <div>
                  <p className="text-sm text-gray-500">Customer</p>

                  <p className="font-medium text-gray-800">
                    {selectedRequest.customer_name || "Not available"}
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3">
                <Phone className="text-[#641E32] mt-1" size={19} />

                <div>
                  <p className="text-sm text-gray-500">Phone</p>

                  <p className="font-medium text-gray-800">
                    {selectedRequest.phone || "Not available"}
                  </p>
                </div>
              </div>

              {/* Service */}
              <div className="flex items-start gap-3">
                <Wrench className="text-[#641E32] mt-1" size={19} />

                <div>
                  <p className="text-sm text-gray-500">Service</p>

                  <p className="font-medium text-gray-800">
                    {selectedRequest.service || "Not available"}
                  </p>
                </div>
              </div>

              {/* Provider */}
              <div className="flex items-start gap-3">
                <User className="text-[#641E32] mt-1" size={19} />

                <div>
                  <p className="text-sm text-gray-500">Provider</p>

                  <p className="font-medium text-gray-800">
                    {selectedRequest.provider_name || "Not assigned"}
                  </p>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-3">
                <MapPin className="text-[#641E32] mt-1" size={19} />

                <div>
                  <p className="text-sm text-gray-500">Address</p>

                  <p className="font-medium text-gray-800">
                    {selectedRequest.address || "Not available"}
                  </p>
                </div>
              </div>

              {/* Service date */}
              <div className="flex items-start gap-3">
                <Calendar className="text-[#641E32] mt-1" size={19} />

                <div>
                  <p className="text-sm text-gray-500">Requested Service Date</p>

                  <p className="font-medium text-gray-800">
                    {formatDate(selectedRequest.service_date)}
                  </p>
                </div>
              </div>

              {/* Created date */}
              <div>
                <p className="text-sm text-gray-500">Request Created</p>

                <p className="font-medium text-gray-800">
                  {formatDateTime(selectedRequest.created_at)}
                </p>
              </div>

              {/* Description */}
              <div className="bg-gray-50 p-4 rounded-xl">
                <p className="text-sm font-medium text-gray-600 mb-2">
                  Description
                </p>

                <p className="text-gray-700 whitespace-pre-wrap">
                  {selectedRequest.description || "No description provided."}
                </p>
              </div>

              {/* Current status */}
              <div>
                <p className="text-sm text-gray-500 mb-2">Current Status</p>

                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium
                  ${statusColors[normalizeStatus(selectedRequest.status)]}`}
                >
                  {normalizeStatus(selectedRequest.status)}
                </span>
              </div>

              {/* Status actions */}
              {getActions(selectedRequest.status).length > 0 && (
                <div className="border-t pt-5">
                  <h3 className="font-semibold text-gray-800 mb-3">
                    Manage Request
                  </h3>

                  <div className="flex flex-wrap gap-3">
                    {getActions(selectedRequest.status).map((action) => (
                      <button
                        key={action.status}
                        disabled={updatingId === selectedRequest.id}
                        onClick={() =>
                          updateStatus(selectedRequest.id, action.status)
                        }
                        className={`${action.color} text-white px-4 py-2 rounded-lg
                        hover:opacity-90 transition disabled:opacity-50`}
                      >
                        {updatingId === selectedRequest.id
                          ? "Updating..."
                          : action.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Terminal status */}
              {getActions(selectedRequest.status).length === 0 && (
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                  <p className="text-sm text-gray-600">
                    This request has reached a final status and no further actions
                    are available.
                  </p>
                </div>
              )}

            </div>

            {/* Modal footer */}
            <div className="p-5 border-t flex justify-end">
              <button
                onClick={() => setSelectedRequest(null)}
                className="px-5 py-2 rounded-lg bg-gray-100 text-gray-700
                hover:bg-gray-200 transition"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}