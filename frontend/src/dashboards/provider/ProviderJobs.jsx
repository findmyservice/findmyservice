import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import {
  BriefcaseBusiness,
  CheckCircle,
  Clock,
  Search,
  MapPin,
  CalendarDays,
  Phone,
  Loader2,
  RefreshCw,
  User,
} from "lucide-react";

import { supabase } from "../../services/supabase";

export default function ProviderJobs() {
  const { user } = useOutletContext();

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (user?.id) fetchJobs();
  }, [user?.id]);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      setErrorMessage("");

      const { data, error } = await supabase
        .from("service_requests")
        .select("*")
        .eq("provider_id", user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;

      setJobs(data || []);
    } catch (error) {
      console.error("Error fetching jobs:", error);
      setErrorMessage(error.message || "Unable to load jobs.");
    } finally {
      setLoading(false);
    }
  };

  const markCompleted = async (jobId) => {
    if (!window.confirm("Mark this job as completed?")) return;

    try {
      setUpdatingId(jobId);
      setMessage("");
      setErrorMessage("");

      const { data, error } = await supabase
        .from("service_requests")
        .update({ status: "completed" })
        .eq("id", jobId)
        .eq("provider_id", user.id)
        .eq("status", "accepted")
        .select()
        .maybeSingle();

      if (error) throw error;

      if (!data) {
        throw new Error("Job could not be updated. Please refresh and try again.");
      }

      setJobs((previous) =>
        previous.map((job) =>
          job.id === jobId ? { ...job, status: "completed" } : job
        )
      );

      setMessage("Job marked as completed successfully.");
    } catch (error) {
      console.error("Job completion error:", error);
      setErrorMessage(error.message || "Unable to update job.");
    } finally {
      setUpdatingId(null);
    }
  };

  const formatDate = (date) => {
    if (!date) return "Date not specified";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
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
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  const filteredJobs = jobs.filter((job) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      job.service?.toLowerCase().includes(searchText) ||
      job.customer_name?.toLowerCase().includes(searchText) ||
      job.address?.toLowerCase().includes(searchText) ||
      job.phone?.toLowerCase().includes(searchText);

    const matchesFilter =
      filter === "all" || job.status?.toLowerCase() === filter;

    return matchesSearch && matchesFilter;
  });

  const acceptedJobs = jobs.filter(
    (job) => job.status?.toLowerCase() === "accepted"
  );

  const completedJobs = jobs.filter(
    (job) => job.status?.toLowerCase() === "completed"
  );

  const jobTabs = [
    { label: "All Jobs", value: "all" },
    { label: "In Progress", value: "accepted" },
    { label: "Completed", value: "completed" },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[300px]">
        <Loader2 size={32} className="animate-spin text-[#641E32]" />
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* Heading */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#292329]">My Jobs</h1>
          <p className="text-gray-500 mt-1">
            Manage your accepted jobs and completed services.
          </p>
        </div>

        <button
          onClick={fetchJobs}
          className="flex items-center justify-center gap-2 px-5 py-3 border rounded-xl text-gray-700 hover:bg-gray-50"
        >
          <RefreshCw size={17} />
          Refresh Jobs
        </button>
      </div>

      {/* Notifications */}
      {message && (
        <div className="flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 p-4 rounded-xl">
          <CheckCircle size={18} />
          {message}
        </div>
      )}

      {errorMessage && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-sm">
          {errorMessage}
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

        <div className="bg-white rounded-2xl border p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Total Jobs</p>
            <BriefcaseBusiness className="text-[#641E32]" size={22} />
          </div>
          <h2 className="text-3xl font-bold mt-3">{jobs.length}</h2>
        </div>

        <div className="bg-white rounded-2xl border p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">In Progress</p>
            <Clock className="text-blue-600" size={22} />
          </div>
          <h2 className="text-3xl font-bold text-blue-600 mt-3">
            {acceptedJobs.length}
          </h2>
        </div>

        <div className="bg-white rounded-2xl border p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Completed</p>
            <CheckCircle className="text-green-600" size={22} />
          </div>
          <h2 className="text-3xl font-bold text-green-600 mt-3">
            {completedJobs.length}
          </h2>
        </div>

      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-2xl border p-4 space-y-4">

        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search jobs, customers, phone, or locations..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border rounded-xl outline-none focus:ring-2 focus:ring-[#641E32]/20"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {jobTabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setFilter(tab.value)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                filter === tab.value
                  ? "bg-[#641E32] text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Jobs List */}
      <div className="space-y-4">

        {filteredJobs.length === 0 ? (
          <div className="bg-white rounded-2xl border p-12 text-center">
            <div className="w-16 h-16 bg-[#641E32]/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <BriefcaseBusiness size={28} className="text-[#641E32]" />
            </div>

            <h3 className="text-lg font-semibold text-gray-800">
              No jobs found
            </h3>

            <p className="text-gray-500 mt-2">
              {search
                ? "Try changing your search."
                : "Your accepted and completed jobs will appear here."}
            </p>
          </div>
        ) : (
          filteredJobs.map((job) => (
            <div
              key={job.id}
              className="bg-white rounded-2xl border p-5 sm:p-6 hover:shadow-md transition"
            >

              {/* Job Header */}
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3">

                <div>
                  <h3 className="text-lg font-bold text-gray-800">
                    {job.service || "Service"}
                  </h3>

                  <p className="text-sm text-gray-500 mt-1">
                    Job ID: {job.id.slice(0, 8).toUpperCase()}
                  </p>
                </div>

                <span
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold capitalize self-start ${getStatusStyle(job.status)}`}
                >
                  {job.status || "Unknown"}
                </span>

              </div>

              {/* Job Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-5">

                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <User size={17} className="text-[#641E32]" />
                  {job.customer_name || "Customer"}
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Phone size={17} className="text-[#641E32]" />

                  {job.phone ? (
                    <a href={`tel:${job.phone}`} className="hover:text-[#641E32]">
                      {job.phone}
                    </a>
                  ) : (
                    "Phone not available"
                  )}
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <CalendarDays size={17} className="text-[#641E32]" />
                  {formatDate(job.service_date)}
                </div>

                <div className="flex items-start gap-2 text-sm text-gray-600 sm:col-span-2">
                  <MapPin size={17} className="text-[#641E32] mt-0.5 shrink-0" />
                  <span>{job.address || "Address not available"}</span>
                </div>

              </div>

              {/* Description */}
              {job.description && (
                <div className="mt-4 bg-[#FFF9F4] p-4 rounded-xl">
                  <p className="text-xs font-semibold text-[#641E32] mb-2">
                    CUSTOMER REQUIREMENTS
                  </p>
                  <p className="text-sm text-gray-600 leading-6">
                    {job.description}
                  </p>
                </div>
              )}

              {/* Footer */}
              <div className="mt-5 pt-4 border-t flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                <p className="text-xs text-gray-400">
                  Requested on {formatDate(job.created_at)}
                </p>

                {job.status?.toLowerCase() === "accepted" && (
                  <button
                    onClick={() => markCompleted(job.id)}
                    disabled={updatingId === job.id}
                    className="flex items-center justify-center gap-2 px-5 py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 disabled:opacity-50 transition"
                  >
                    {updatingId === job.id ? (
                      <Loader2 size={18} className="animate-spin" />
                    ) : (
                      <CheckCircle size={18} />
                    )}
                    Mark as Completed
                  </button>
                )}

                {job.status?.toLowerCase() === "completed" && (
                  <div className="flex items-center gap-2 text-green-700 bg-green-50 rounded-xl px-4 py-3">
                    <CheckCircle size={18} />
                    <span className="text-sm font-semibold">
                      Job successfully completed
                    </span>
                  </div>
                )}

              </div>
            </div>
          ))
        )}

      </div>
    </div>
  );
}