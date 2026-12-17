import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import {
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  Phone,
  User,
  Clock,
  CheckCircle,
  Loader2,
  RefreshCw,
  ClipboardList,
} from "lucide-react";

import { supabase } from "../../services/supabase";

export default function MyJobs() {
  const { user } = useOutletContext();

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [filter, setFilter] = useState("all");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (user?.id) {
      fetchJobs();
    }
  }, [user?.id]);

  // Fetch accepted and completed jobs
  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError("");

      const { data, error } = await supabase
        .from("service_requests")
        .select("*")
        .eq("provider_id", user.id)
        .in("status", ["accepted", "completed"])
        .order("created_at", { ascending: false });

      if (error) throw error;

      setJobs(data || []);
    } catch (err) {
      console.error("My Jobs error:", err);
      setError(err.message || "Unable to load your jobs.");
    } finally {
      setLoading(false);
    }
  };

  // Mark job as completed
  const markCompleted = async (jobId) => {
    const confirmed = window.confirm(
      "Are you sure you want to mark this job as completed?"
    );

    if (!confirmed) return;

    try {
      setUpdatingId(jobId);
      setMessage("");
      setError("");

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
        throw new Error(
          "Job status was not updated. Please refresh and try again."
        );
      }

      setJobs((previous) =>
        previous.map((job) =>
          job.id === jobId
            ? { ...job, status: "completed" }
            : job
        )
      );

      setMessage("Job marked as completed successfully.");
    } catch (err) {
      console.error("Job update error:", err);
      setError(err.message || "Unable to update job.");
    } finally {
      setUpdatingId(null);
    }
  };

  // Date formatter
  const formatDate = (date) => {
    if (!date) return "Not specified";

    return new Date(`${date}T00:00:00`).toLocaleDateString(
      "en-IN",
      {
        day: "numeric",
        month: "short",
        year: "numeric",
      }
    );
  };

  // Status styles
  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "accepted":
        return "bg-blue-50 text-blue-700";

      case "completed":
        return "bg-green-50 text-green-700";

      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  const filteredJobs = jobs.filter((job) => {
    if (filter === "all") return true;
    return job.status?.toLowerCase() === filter;
  });

  const acceptedCount = jobs.filter(
    (job) => job.status?.toLowerCase() === "accepted"
  ).length;

  const completedCount = jobs.filter(
    (job) => job.status?.toLowerCase() === "completed"
  ).length;

  if (loading) {
    return (
      <div className="min-h-[300px] flex items-center justify-center">
        <Loader2
          size={32}
          className="animate-spin text-[#641E32]"
        />
      </div>
    );
  }

  return (
    <div className="space-y-7">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#292329]">
            My Jobs
          </h1>

          <p className="text-gray-500 mt-1">
            Manage your accepted and completed service jobs.
          </p>
        </div>

        <button
          onClick={fetchJobs}
          className="flex items-center justify-center gap-2 px-5 py-3 border border-gray-200 rounded-xl text-gray-700 hover:bg-gray-50 transition"
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {/* Messages */}
      {message && (
        <div className="flex items-center gap-2 p-4 rounded-xl bg-green-50 border border-green-200 text-green-700">
          <CheckCircle size={18} />
          {message}
        </div>
      )}

      {error && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
          {error}
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">

        <div className="bg-white border rounded-2xl p-5">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500">Total Jobs</p>
              <h2 className="text-3xl font-bold text-[#641E32] mt-2">
                {jobs.length}
              </h2>
            </div>

            <div className="w-12 h-12 rounded-xl bg-[#641E32]/10 flex items-center justify-center">
              <BriefcaseBusiness className="text-[#641E32]" />
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-2xl p-5">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500">Accepted Jobs</p>
              <h2 className="text-3xl font-bold text-blue-700 mt-2">
                {acceptedCount}
              </h2>
            </div>

            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
              <Clock className="text-blue-700" />
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-2xl p-5">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500">Completed Jobs</p>
              <h2 className="text-3xl font-bold text-green-700 mt-2">
                {completedCount}
              </h2>
            </div>

            <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center">
              <CheckCircle className="text-green-700" />
            </div>
          </div>
        </div>

      </div>

      {/* Filters */}
      <div className="bg-white border rounded-2xl p-4">
        <div className="flex flex-wrap gap-3">

          {[
            { label: "All Jobs", value: "all" },
            { label: "Accepted", value: "accepted" },
            { label: "Completed", value: "completed" },
          ].map((item) => (
            <button
              key={item.value}
              onClick={() => setFilter(item.value)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition ${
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

      {/* Jobs List */}
      {filteredJobs.length === 0 ? (
        <div className="bg-white border border-dashed rounded-2xl p-12 text-center">

          <div className="w-16 h-16 rounded-2xl bg-[#641E32]/5 flex items-center justify-center mx-auto mb-4">
            <ClipboardList
              size={30}
              className="text-[#641E32]"
            />
          </div>

          <h3 className="text-lg font-semibold text-gray-800">
            No jobs found
          </h3>

          <p className="text-gray-500 mt-2">
            {filter === "all"
              ? "Your accepted jobs will appear here."
              : `You don't have any ${filter} jobs.`}
          </p>

        </div>
      ) : (
        <div className="space-y-5">

          {filteredJobs.map((job) => (
            <div
              key={job.id}
              className="bg-white border border-gray-100 rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-md transition"
            >

              {/* Job Header */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">

                <div className="flex items-start gap-4">

                  <div className="w-12 h-12 rounded-xl bg-[#641E32]/10 flex items-center justify-center shrink-0">
                    <BriefcaseBusiness
                      size={22}
                      className="text-[#641E32]"
                    />
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-gray-800">
                      {job.service || "Service Request"}
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                      Job ID: {job.id.slice(0, 8).toUpperCase()}
                    </p>
                  </div>

                </div>

                <span
                  className={`px-4 py-2 rounded-full text-xs font-semibold capitalize self-start ${getStatusStyle(
                    job.status
                  )}`}
                >
                  {job.status}
                </span>

              </div>

              {/* Customer Information */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-6 pt-5 border-t border-gray-100">

                <div className="flex items-start gap-3">
                  <User size={18} className="text-[#D4A373] mt-1" />

                  <div>
                    <p className="text-xs text-gray-400">
                      Customer
                    </p>

                    <p className="font-semibold text-gray-800 mt-1">
                      {job.customer_name || "Customer"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone size={18} className="text-[#D4A373] mt-1" />

                  <div>
                    <p className="text-xs text-gray-400">
                      Phone Number
                    </p>

                    {job.phone ? (
                      <a
                        href={`tel:${job.phone}`}
                        className="font-semibold text-[#641E32] mt-1 inline-block hover:underline"
                      >
                        {job.phone}
                      </a>
                    ) : (
                      <p className="font-semibold text-gray-500 mt-1">
                        Not provided
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CalendarDays
                    size={18}
                    className="text-[#D4A373] mt-1"
                  />

                  <div>
                    <p className="text-xs text-gray-400">
                      Service Date
                    </p>

                    <p className="font-semibold text-gray-800 mt-1">
                      {formatDate(job.service_date)}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin size={18} className="text-[#D4A373] mt-1" />

                  <div>
                    <p className="text-xs text-gray-400">
                      Service Address
                    </p>

                    <p className="font-semibold text-gray-800 mt-1">
                      {job.address || "Not provided"}
                    </p>
                  </div>
                </div>

              </div>

              {/* Description */}
              {job.description && (
                <div className="mt-5 p-4 bg-[#FFF9F4] rounded-xl">
                  <p className="text-xs font-semibold text-[#641E32] mb-2">
                    CUSTOMER REQUIREMENTS
                  </p>

                  <p className="text-sm text-gray-600 leading-6">
                    {job.description}
                  </p>
                </div>
              )}

              {/* Footer */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-6 pt-5 border-t border-gray-100">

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
                  <span className="flex items-center gap-2 text-green-700 font-semibold text-sm">
                    <CheckCircle size={18} />
                    Job Completed
                  </span>
                )}

              </div>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}