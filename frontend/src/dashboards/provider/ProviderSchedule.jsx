import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import {
  CalendarDays,
  Clock,
  MapPin,
  Phone,
  CheckCircle,
  Loader2,
  CalendarCheck,
} from "lucide-react";

import { supabase } from "../../services/supabase";

export default function ProviderSchedule() {
  const { user } = useOutletContext();

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSchedule();
  }, [user]);

  const fetchSchedule = async () => {
    try {
      setLoading(true);

      const { data, error } = await supabase
        .from("service_requests")
        .select("*")
        .eq("provider_id", user.id)
        .eq("status", "accepted")
      .order("service_date", { ascending: true });

      if (error) throw error;

      setJobs(data || []);
    } catch (error) {
      console.error("Schedule loading error:", error.message);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date) => {
    if (!date) return "Date not specified";

    return new Date(date).toLocaleDateString("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const getDay = (date) => {
    if (!date) return "--";

    return new Date(date).getDate().toString().padStart(2, "0");
  };

  const getMonth = (date) => {
    if (!date) return "---";

    return new Date(date)
      .toLocaleDateString("en-IN", { month: "short" })
      .toUpperCase();
  };

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const upcomingJobs = jobs.filter((job) => {
    if (!job.service_date) return false;

    const jobDate = new Date(job.service_date);
    jobDate.setHours(0, 0, 0, 0);

    return jobDate >= today;
  });

  const pastJobs = jobs.filter((job) => {
    if (!job.service_date) return false;

    const jobDate = new Date(job.service_date);
    jobDate.setHours(0, 0, 0, 0);

    return jobDate < today;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[300px]">
        <Loader2 size={32} className="animate-spin text-[#641E32]" />
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[#292329]">
          My Schedule
        </h1>

        <p className="text-gray-500 mt-1">
          Organize and track your upcoming services.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

        <div className="bg-white border rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Total Scheduled</p>
            <CalendarDays className="text-[#641E32]" size={22} />
          </div>

          <h2 className="text-3xl font-bold mt-3">{jobs.length}</h2>
        </div>

        <div className="bg-white border rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Upcoming</p>
            <Clock className="text-blue-600" size={22} />
          </div>

          <h2 className="text-3xl font-bold text-blue-600 mt-3">
            {upcomingJobs.length}
          </h2>
        </div>

        <div className="bg-white border rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Past Schedule</p>
            <CheckCircle className="text-green-600" size={22} />
          </div>

          <h2 className="text-3xl font-bold text-green-600 mt-3">
            {pastJobs.length}
          </h2>
        </div>

      </div>

      {/* Schedule */}
      <div className="bg-white border rounded-2xl overflow-hidden">

        <div className="p-5 sm:p-6 border-b">
          <h2 className="text-lg font-bold text-gray-800">
            Scheduled Services
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Accepted customer requests sorted by date
          </p>
        </div>

        {jobs.length === 0 ? (
          <div className="py-14 px-6 text-center">

            <div className="w-16 h-16 rounded-full bg-[#641E32]/10 flex items-center justify-center mx-auto mb-4">
              <CalendarCheck size={28} className="text-[#641E32]" />
            </div>

            <h3 className="font-semibold text-gray-800">
              No scheduled services
            </h3>

            <p className="text-sm text-gray-500 mt-2">
              Accepted services will appear in your schedule.
            </p>

          </div>
        ) : (
          <div className="divide-y">

            {jobs.map((job) => (
              <div key={job.id} className="p-5 sm:p-6 hover:bg-gray-50 transition">

                <div className="flex gap-4">

                  {/* Date Box */}
                  <div className="hidden sm:flex flex-col items-center justify-center w-16 h-20 bg-[#641E32]/5 border border-[#641E32]/10 rounded-xl flex-shrink-0">
                    <span className="text-2xl font-bold text-[#641E32]">
                      {getDay(job.service_date)}
                    </span>

                    <span className="text-xs font-semibold text-[#D4A373]">
                      {getMonth(job.service_date)}
                    </span>
                  </div>

                  {/* Job Details */}
                  <div className="flex-1 min-w-0">

                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">

                      <div>
                        <h3 className="font-bold text-gray-800">
                          {job.service || "Service"}
                        </h3>

                        <p className="text-sm text-gray-500 mt-1">
                          {job.customer_name || "Customer"}
                        </p>
                      </div>

                      <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold self-start">
                        Scheduled
                      </span>

                    </div>

                    <p className="text-sm text-[#641E32] font-medium mt-3">
                      {formatDate(job.service_date)}
                    </p>

                    <div className="space-y-2 mt-4">

                      <div className="flex items-start gap-2 text-sm text-gray-600">
                        <MapPin size={16} className="text-[#641E32] mt-0.5" />
                        <span>{job.address || "Address not specified"}</span>
                      </div>

                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Phone size={16} className="text-[#641E32]" />
                        <span>{job.phone || "Phone not provided"}</span>
                      </div>

                    </div>

                    {job.description && (
                      <p className="text-sm text-gray-500 mt-4 bg-gray-50 p-3 rounded-xl">
                        {job.description}
                      </p>
                    )}

                  </div>

                </div>

              </div>
            ))}

          </div>
        )}

      </div>

    </div>
  );
}