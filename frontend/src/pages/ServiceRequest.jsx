import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  Calendar,
  MapPin,
  Phone,
  User,
  FileText,
  Loader2,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { motion } from "framer-motion";
import { supabase } from "../services/supabase.js";

export default function ServiceRequest() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const providerId = searchParams.get("providerId");
  const providerName = searchParams.get("providerName");
  const serviceName = searchParams.get("service");

  const [formData, setFormData] = useState({
    customerName: "",
    phone: "",
    address: "",
    serviceDate: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      // Verify customer session
      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession();

      if (sessionError) throw sessionError;

      if (!session?.user) {
        setError("Please log in to submit a service request.");
        navigate("/login");
        return;
      }

      if (!providerId) {
        throw new Error("Please select a service provider.");
      }

      // Save request first
      const { data: savedRequest, error: insertError } = await supabase
        .from("service_requests")
        .insert({
          customer_id: session.user.id,
          provider_id: providerId,
          customer_name: formData.customerName.trim(),
          provider_name: providerName || null,
          service: serviceName || "General Service",
          phone: formData.phone.trim(),
          address: formData.address.trim(),
          service_date: formData.serviceDate,
          description: formData.description.trim(),
          status: "pending",
        })
        .select("id")
        .single();

      if (insertError) throw insertError;

      // Send provider email notification
      const { data: notification, error: notificationError } =
        await supabase.functions.invoke("notify-provider", {
          body: {
            requestId: savedRequest.id,
          },
        });

      if (notificationError) {
        console.error("Notification invocation error:", notificationError);
      } else if (!notification?.success) {
        console.error("Notification failed:", notification?.error);
      }

      // Request is saved even if email delivery fails
      setSuccess(true);

      setFormData({
        customerName: "",
        phone: "",
        address: "",
        serviceDate: "",
        description: "",
      });
    } catch (err) {
      console.error("Service request error:", err);
      setError(err.message || "Failed to submit your service request.");
    } finally {
      setLoading(false);
    }
  };

  // Minimum booking date: today
  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="min-h-screen bg-[#FFF9F4] px-4 py-10">
      <div className="mx-auto max-w-3xl">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center gap-2 text-sm font-semibold text-[#641E32] transition hover:text-[#4E1727]"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-lg"
        >
          {/* Header */}
          <div className="bg-[#641E32] px-6 py-8 text-white sm:px-8">
            <h1 className="text-2xl font-bold sm:text-3xl">Book a Service</h1>

            <p className="mt-2 text-sm text-white/80">
              Fill in your details to request a service from a professional.
            </p>

            {providerName && (
              <div className="mt-5 rounded-xl bg-white/10 p-4">
                <p className="text-xs text-white/70">Selected Professional</p>
                <p className="mt-1 font-semibold">{providerName}</p>

                {serviceName && (
                  <p className="mt-1 text-sm text-white/80">
                    Service: {serviceName}
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="p-6 sm:p-8">
            {/* Success Message */}
            {success && (
              <div className="mb-6 flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-green-700">
                <CheckCircle size={22} className="mt-0.5 shrink-0" />

                <div>
                  <p className="font-semibold">
                    Service request submitted successfully!
                  </p>

                  <p className="mt-1 text-sm">
                    Your request has been saved. You can track its status from
                    your Customer Dashboard.
                  </p>

                  <button
                    onClick={() => navigate("/customer-dashboard")}
                    className="mt-3 rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-green-700"
                  >
                    Go to Dashboard
                  </button>
                </div>
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
                <AlertCircle size={20} className="mt-0.5 shrink-0" />

                <div>
                  <p className="font-semibold">Request Failed</p>
                  <p className="mt-1 text-sm">{error}</p>
                </div>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Customer Name */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Full Name
                </label>

                <div className="relative">
                  <User
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="text"
                    name="customerName"
                    value={formData.customerName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 outline-none transition focus:border-[#641E32] focus:ring-2 focus:ring-[#641E32]/10"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Phone Number
                </label>

                <div className="relative">
                  <Phone
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    required
                    pattern="[0-9]{10}"
                    maxLength={10}
                    className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 outline-none transition focus:border-[#641E32] focus:ring-2 focus:ring-[#641E32]/10"
                  />
                </div>

                <p className="mt-1 text-xs text-gray-400">
                  Enter a valid 10-digit mobile number.
                </p>
              </div>

              {/* Address */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Service Address
                </label>

                <div className="relative">
                  <MapPin
                    size={18}
                    className="absolute left-3 top-4 text-gray-400"
                  />

                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Enter your complete service address"
                    required
                    rows={3}
                    className="w-full resize-none rounded-xl border border-gray-200 py-3 pl-10 pr-4 outline-none transition focus:border-[#641E32] focus:ring-2 focus:ring-[#641E32]/10"
                  />
                </div>
              </div>

              {/* Service Date */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Preferred Service Date
                </label>

                <div className="relative">
                  <Calendar
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="date"
                    name="serviceDate"
                    value={formData.serviceDate}
                    onChange={handleChange}
                    min={today}
                    required
                    className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 outline-none transition focus:border-[#641E32] focus:ring-2 focus:ring-[#641E32]/10"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Describe Your Requirement
                </label>

                <div className="relative">
                  <FileText
                    size={18}
                    className="absolute left-3 top-4 text-gray-400"
                  />

                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Explain what service you need..."
                    rows={4}
                    className="w-full resize-none rounded-xl border border-gray-200 py-3 pl-10 pr-4 outline-none transition focus:border-[#641E32] focus:ring-2 focus:ring-[#641E32]/10"
                  />
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#641E32] px-6 py-3.5 font-semibold text-white transition hover:bg-[#4E1727] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Submitting Request...
                  </>
                ) : (
                  "Submit Service Request"
                )}
              </button>
            </form>

            {/* Footer Note */}
            <p className="mt-5 text-center text-xs text-gray-500">
              By submitting, you agree to be contacted regarding your service
              request.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
