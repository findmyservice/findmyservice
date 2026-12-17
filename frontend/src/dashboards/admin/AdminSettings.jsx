import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Settings,
  Save,
  RefreshCw,
  Store,
  MapPin,
  Mail,
  Phone,
  FileText,
  CheckCircle,
  LogOut,
  ShieldCheck,
  User,
} from "lucide-react";

import { supabase } from "../../services/supabase";

const DEFAULT_SETTINGS = {
  platformName: "Find My Service",
  location: "Jeypore, Odisha",
  supportEmail: "",
  supportPhone: "",
  description:
    "Find trusted local service professionals in Jeypore, Odisha.",
};

const STORAGE_KEY = "find-my-service-admin-settings";

export default function AdminSettings() {
  const navigate = useNavigate();

  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [saved, setSaved] = useState(false);
  const [adminEmail, setAdminEmail] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    const savedSettings = localStorage.getItem(STORAGE_KEY);

    if (savedSettings) {
      try {
        setSettings({
          ...DEFAULT_SETTINGS,
          ...JSON.parse(savedSettings),
        });
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }

    const fetchAdmin = async () => {
      const { data, error } = await supabase.auth.getUser();

      if (!error && data?.user) {
        setAdminEmail(data.user.email || "");
      }
    };

    fetchAdmin();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setSettings((prev) => ({
      ...prev,
      [name]: value,
    }));

    setSaved(false);
  };

  const handleSave = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    setSaved(true);
  };

  const handleReset = () => {
    const confirmed = window.confirm(
      "Are you sure you want to reset all platform settings?"
    );

    if (!confirmed) return;

    setSettings(DEFAULT_SETTINGS);
    localStorage.removeItem(STORAGE_KEY);
    setSaved(false);
  };

  const handleLogout = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to logout from the Admin Dashboard?"
    );

    if (!confirmed) return;

    setLoggingOut(true);

    try {
      const { error } = await supabase.auth.signOut();

      if (error) {
        throw error;
      }

      navigate("/login", { replace: true });
    } catch (error) {
      alert(error.message || "Unable to logout. Please try again.");
      setLoggingOut(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#641E32] focus:ring-2 focus:ring-[#641E32]/10";

  return (
    <div className="min-h-screen bg-[#FFF9F4] p-4 sm:p-6 lg:p-8">

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-[#641E32]">
          <Settings size={18} />
          <span className="text-sm font-semibold">
            Administration
          </span>
        </div>

        <h1 className="mt-2 text-2xl font-bold text-[#292329] sm:text-3xl">
          Platform Settings
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Manage basic information about your marketplace.
        </p>
      </div>

      {/* Success Message */}
      {saved && (
        <div className="mb-6 flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 p-4 text-green-700">
          <CheckCircle size={20} />
          <span className="text-sm font-medium">
            Settings saved successfully!
          </span>
        </div>
      )}

      {/* General Settings */}
      <div className="max-w-4xl overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">

        <div className="border-b border-gray-100 p-6">
          <h2 className="font-bold text-[#292329]">
            General Settings
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Update your platform details and support information.
          </p>
        </div>

        <div className="space-y-6 p-6">

          {/* Platform Name */}
          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700">
              <Store size={16} />
              Platform Name
            </label>

            <input
              type="text"
              name="platformName"
              value={settings.platformName}
              onChange={handleChange}
              className={inputClass}
              placeholder="Find My Service"
            />
          </div>

          {/* Location */}
          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700">
              <MapPin size={16} />
              Service Location
            </label>

            <input
              type="text"
              name="location"
              value={settings.location}
              onChange={handleChange}
              className={inputClass}
              placeholder="Jeypore, Odisha"
            />
          </div>

          {/* Support Email */}
          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700">
              <Mail size={16} />
              Support Email
            </label>

            <input
              type="email"
              name="supportEmail"
              value={settings.supportEmail}
              onChange={handleChange}
              className={inputClass}
              placeholder="support@example.com"
            />
          </div>

          {/* Support Phone */}
          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700">
              <Phone size={16} />
              Support Phone
            </label>

            <input
              type="tel"
              name="supportPhone"
              value={settings.supportPhone}
              onChange={handleChange}
              className={inputClass}
              placeholder="Enter support phone number"
            />
          </div>

          {/* Description */}
          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700">
              <FileText size={16} />
              Platform Description
            </label>

            <textarea
              name="description"
              value={settings.description}
              onChange={handleChange}
              rows={4}
              className={inputClass}
              placeholder="Describe your marketplace..."
            />
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-3 border-t border-gray-100 pt-6 sm:flex-row sm:justify-between">

            <button
              onClick={handleReset}
              className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
            >
              <RefreshCw size={17} />
              Reset Settings
            </button>

            <button
              onClick={handleSave}
              className="flex items-center justify-center gap-2 rounded-xl bg-[#641E32] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#4E1727]"
            >
              <Save size={17} />
              Save Settings
            </button>
          </div>
        </div>
      </div>

      {/* Account & Security */}
      <div className="mt-6 max-w-4xl overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">

        <div className="border-b border-gray-100 p-6">
          <div className="flex items-center gap-2">
            <ShieldCheck className="text-[#641E32]" size={21} />

            <h2 className="font-bold text-[#292329]">
              Account & Security
            </h2>
          </div>

          <p className="mt-1 text-sm text-gray-500">
            Manage your administrator account and session.
          </p>
        </div>

        <div className="space-y-5 p-6">

          {/* Admin Account */}
          <div className="flex items-center gap-4 rounded-xl bg-[#FFF9F4] p-4">
            <div className="rounded-xl bg-[#641E32]/10 p-3">
              <User className="text-[#641E32]" size={24} />
            </div>

            <div className="min-w-0">
              <p className="text-sm font-semibold text-gray-800">
                Administrator Account
              </p>

              <p className="mt-1 break-all text-sm text-gray-500">
                {adminEmail || "Loading account..."}
              </p>
            </div>
          </div>

          {/* Logout */}
          <div className="flex flex-col gap-4 rounded-xl border border-red-100 p-5 sm:flex-row sm:items-center sm:justify-between">

            <div>
              <h3 className="font-semibold text-gray-800">
                Logout from Admin Panel
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Securely end your current administrator session.
              </p>
            </div>

            <button
              onClick={handleLogout}
              disabled={loggingOut}
              className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-red-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <LogOut size={18} />
              {loggingOut ? "Logging out..." : "Logout"}
            </button>
          </div>
        </div>
      </div>

      {/* Information */}
      <div className="mt-6 max-w-4xl rounded-2xl border border-[#D4A373]/30 bg-[#D4A373]/10 p-5">
        <h3 className="font-semibold text-[#641E32]">
          Important
        </h3>

        <p className="mt-2 text-sm leading-6 text-gray-600">
          Platform settings are currently stored in this browser only.
          They are not yet saved to Supabase and will not automatically
          synchronize across other devices or administrators.
        </p>
      </div>

    </div>
  );
}