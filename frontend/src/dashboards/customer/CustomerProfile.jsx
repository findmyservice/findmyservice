import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Save,
  Loader2,
  Camera,
} from "lucide-react";

import { supabase } from "../../services/supabase";

export default function CustomerProfile() {
  const { user } = useOutletContext();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    full_name: "",
    phone: "",
    address: "",
  });

  useEffect(() => {
    fetchProfile();
  }, [user]);

  const fetchProfile = async () => {
    try {
      setLoading(true);

      const { data, error } = await supabase
        .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single();

      if (error) throw error;

      setForm({
        full_name: data.full_name || "",
        phone: data.phone || "",
        address: data.address || "",
      });
    } catch (error) {
      console.error("Profile loading error:", error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setMessage("");

      const { error } = await supabase
        .from("profiles")
        .update({
          full_name: form.full_name.trim(),
          phone: form.phone.trim(),
          address: form.address.trim(),
        })
        .eq("id", user.id);

      if (error) throw error;

      setMessage("Profile updated successfully!");
    } catch (error) {
      setMessage(error.message || "Unable to update profile.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <Loader2 className="animate-spin text-[#641E32]" size={32} />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">

      {/* Profile Header */}
      <div className="bg-gradient-to-r from-[#641E32] to-[#4E1727] rounded-2xl p-6 sm:p-8 text-white">

        <div className="flex flex-col sm:flex-row items-center gap-5">

          <div className="w-24 h-24 rounded-full bg-[#D4A373] flex items-center justify-center text-[#4E1727] text-3xl font-bold shadow-lg">
            {form.full_name
              ? form.full_name.charAt(0).toUpperCase()
              : "U"}
          </div>

          <div className="text-center sm:text-left">
            <h2 className="text-2xl font-bold">
              {form.full_name || "Customer"}
            </h2>

            <p className="text-white/70 mt-1">
              Customer Account
            </p>

            <p className="text-sm text-[#D4A373] mt-2">
              Manage your personal information
            </p>
          </div>

        </div>
      </div>

      {/* Profile Form */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-8">

        <div className="mb-6">
          <h3 className="text-xl font-bold text-[#292329]">
            Personal Information
          </h3>

          <p className="text-sm text-gray-500 mt-1">
            Update your profile details below.
          </p>
        </div>

        {message && (
          <div className={`mb-5 p-4 rounded-xl text-sm ${
            message.includes("successfully")
              ? "bg-green-50 text-green-700 border border-green-200"
              : "bg-red-50 text-red-700 border border-red-200"
          }`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-5">

          {/* Full Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Full Name
            </label>

            <div className="relative">
              <User
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                name="full_name"
                value={form.full_name}
                onChange={handleChange}
                required
                placeholder="Enter your full name"
                className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#641E32]/20 focus:border-[#641E32] outline-none"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>

            <div className="relative">
              <Mail
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="email"
                value={user.email || ""}
                disabled
                className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl bg-gray-50 text-gray-500 cursor-not-allowed"
              />
            </div>

            <p className="text-xs text-gray-400 mt-2">
              Email address cannot be changed here.
            </p>
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Phone Number
            </label>

            <div className="relative">
              <Phone
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
                className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#641E32]/20 focus:border-[#641E32] outline-none"
              />
            </div>
          </div>

          {/* Address */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Address
            </label>

            <div className="relative">
              <MapPin
                size={18}
                className="absolute left-4 top-4 text-gray-400"
              />

              <textarea
                name="address"
                value={form.address}
                onChange={handleChange}
                rows={4}
                placeholder="Enter your address"
                className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#641E32]/20 focus:border-[#641E32] outline-none resize-none"
              />
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end pt-3">

            <button
              type="submit"
              disabled={saving}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-[#641E32] text-white rounded-xl font-semibold hover:bg-[#4E1727] transition disabled:opacity-60"
            >
              {saving ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save size={18} />
                  Save Changes
                </>
              )}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}