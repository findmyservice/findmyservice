import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Save,
  Loader2,
  CheckCircle,
} from "lucide-react";

import { supabase } from "../../services/supabase";

export default function ProviderProfile() {
  const { user } = useOutletContext();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    address: "",
  });

  useEffect(() => {
    if (user?.id) {
      fetchProfile();
    }
  }, [user?.id]);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      setErrorMessage("");

      // Fetch personal profile
      const { data: profileData, error: profileError } =
        await supabase
          .from("profiles")
          .select("full_name, email, phone")
          .eq("id", user.id)
          .maybeSingle();

      if (profileError) throw profileError;

      // Fetch provider information
      const { data: providerData, error: providerError } =
        await supabase
          .from("providers")
          .select("full_name, phone, address")
          .eq("id", user.id)
          .maybeSingle();

      if (providerError) throw providerError;

      if (!profileData) {
        throw new Error("Your personal profile was not found.");
      }

      if (!providerData) {
        throw new Error("Your provider profile was not found.");
      }

      setForm({
        full_name:
          profileData.full_name ||
          providerData.full_name ||
          "",
        email: profileData.email || user.email || "",
        phone:
          profileData.phone ||
          providerData.phone ||
          "",
        address: providerData.address || "",
      });
    } catch (error) {
      console.error("Profile loading error:", error);
      setErrorMessage(error.message || "Unable to load profile.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSuccess("");
    setErrorMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setSuccess("");
      setErrorMessage("");

      // Update personal profile
      const { error: profileError } = await supabase
        .from("profiles")
        .update({
          full_name: form.full_name.trim(),
          phone: form.phone.trim(),
        })
        .eq("id", user.id);

      if (profileError) throw profileError;

      // Update public provider information
      const { data: providerData, error: providerError } =
        await supabase
          .from("providers")
          .update({
            full_name: form.full_name.trim(),
            phone: form.phone.trim(),
            address: form.address.trim(),
          })
          .eq("id", user.id)
          .select("id")
          .maybeSingle();

      if (providerError) throw providerError;

      if (!providerData) {
        throw new Error(
          "Provider profile was not updated. Please check your provider account."
        );
      }

      setSuccess("Profile updated successfully!");
    } catch (error) {
      console.error("Profile update error:", error);
      setErrorMessage(
        error.message || "Unable to update profile. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[300px]">
        <Loader2
          size={32}
          className="animate-spin text-[#641E32]"
        />
      </div>
    );
  }

  return (
    <div className="max-w-4xl space-y-6">

      {/* Heading */}
      <div>
        <h1 className="text-2xl font-bold text-[#292329]">
          My Profile
        </h1>

        <p className="text-gray-500 mt-1">
          Manage your personal and contact information.
        </p>
      </div>

      {/* Profile Card */}
      <div className="bg-white border rounded-2xl overflow-hidden">

        {/* Profile Banner */}
        <div className="bg-gradient-to-r from-[#641E32] to-[#4E1727] p-6 sm:p-8">
          <div className="flex items-center gap-4">

            <div className="w-20 h-20 rounded-2xl bg-[#D4A373] flex items-center justify-center text-[#4E1727] text-3xl font-bold">
              {form.full_name?.charAt(0)?.toUpperCase() || "P"}
            </div>

            <div>
              <h2 className="text-xl font-bold text-white">
                {form.full_name || "Service Provider"}
              </h2>

              <p className="text-white/70 text-sm mt-1">
                Service Provider Account
              </p>

              <div className="inline-flex items-center gap-1.5 mt-3 bg-white/10 px-3 py-1 rounded-full text-xs text-white">
                <CheckCircle size={14} />
                Provider
              </div>
            </div>

          </div>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="p-5 sm:p-8 space-y-6"
        >

          {/* Success */}
          {success && (
            <div className="flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 p-4 rounded-xl">
              <CheckCircle size={18} />
              <span className="text-sm">{success}</span>
            </div>
          )}

          {/* Error */}
          {errorMessage && (
            <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-sm">
              {errorMessage}
            </div>
          )}

          {/* Full Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Full Name
            </label>

            <div className="relative">
              <User
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                name="full_name"
                value={form.full_name}
                onChange={handleChange}
                required
                placeholder="Enter your full name"
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-[#641E32] focus:ring-2 focus:ring-[#641E32]/10 transition"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Email Address
            </label>

            <div className="relative">
              <Mail
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="email"
                value={form.email}
                readOnly
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl bg-gray-50 text-gray-500 cursor-not-allowed"
              />
            </div>

            <p className="text-xs text-gray-400 mt-2">
              Email address cannot be changed from this page.
            </p>
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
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
                value={form.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-[#641E32] focus:ring-2 focus:ring-[#641E32]/10 transition"
              />
            </div>
          </div>

          {/* Address */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Address
            </label>

            <div className="relative">
              <MapPin
                size={18}
                className="absolute left-3 top-4 text-gray-400"
              />

              <textarea
                name="address"
                value={form.address}
                onChange={handleChange}
                rows={4}
                placeholder="Enter your address in Jeypore"
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl outline-none resize-none focus:border-[#641E32] focus:ring-2 focus:ring-[#641E32]/10 transition"
              />
            </div>
          </div>

          {/* Save */}
          <div className="pt-4 border-t border-gray-100">
            <button
              type="submit"
              disabled={saving}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-[#641E32] text-white rounded-xl font-semibold hover:bg-[#4E1727] disabled:opacity-50 transition"
            >
              {saving ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                <Save size={18} />
              )}

              {saving ? "Saving..." : "Save Profile"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}