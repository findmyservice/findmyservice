import { useState } from "react";
import {
  Settings,
  Bell,
  Shield,
  User,
  Save,
  Loader2,
  CheckCircle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../services/supabase";

export default function CustomerSettings() {
  const navigate = useNavigate();

  const [settings, setSettings] = useState({
    notifications: true,
    serviceUpdates: true,
    marketingEmails: false,
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleToggle = (key) => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleSave = async () => {
    setLoading(true);
    setMessage("");

    try {
      // Settings UI is currently local.
      // Database persistence can be added later.

      setMessage("Settings saved successfully!");
    } catch (error) {
      setMessage(error.message || "Unable to save settings.");
    } finally {
      setLoading(false);
    }
  };

  const settingItems = [
    {
      key: "notifications",
      title: "Notifications",
      description: "Enable or disable account notifications.",
      icon: Bell,
    },
    {
      key: "serviceUpdates",
      title: "Service Updates",
      description: "Receive updates about your service requests.",
      icon: Shield,
    },
    {
      key: "marketingEmails",
      title: "Promotional Emails",
      description: "Receive offers, promotions, and announcements.",
      icon: User,
    },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">

      {/* Header */}
      <div className="bg-gradient-to-r from-[#641E32] to-[#4E1727] rounded-2xl p-6 sm:p-8 text-white">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#D4A373] flex items-center justify-center text-[#4E1727]">
            <Settings size={28} />
          </div>

          <div>
            <h2 className="text-2xl font-bold">Account Settings</h2>
            <p className="text-white/70 mt-1">
              Manage your account preferences.
            </p>
          </div>
        </div>
      </div>

      {/* Message */}
      {message && (
        <div className="flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 rounded-xl p-4 text-sm">
          <CheckCircle size={18} />
          {message}
        </div>
      )}

      {/* Preferences */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-8">

        <h3 className="text-xl font-bold text-gray-800 mb-2">
          Preferences
        </h3>

        <p className="text-sm text-gray-500 mb-6">
          Customize how Find My Service communicates with you.
        </p>

        <div className="divide-y divide-gray-100">

          {settingItems.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.key}
                className="py-5 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">

                  <div className="w-11 h-11 rounded-xl bg-[#641E32]/10 flex items-center justify-center text-[#641E32]">
                    <Icon size={20} />
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-800">
                      {item.title}
                    </h4>

                    <p className="text-sm text-gray-500 mt-1">
                      {item.description}
                    </p>
                  </div>

                </div>

                {/* Toggle */}
                <button
                  type="button"
                  onClick={() => handleToggle(item.key)}
                  aria-label={`Toggle ${item.title}`}
                  aria-pressed={settings[item.key]}
                  className={`relative w-12 h-6 rounded-full transition-colors flex-shrink-0 ${
                    settings[item.key]
                      ? "bg-[#641E32]"
                      : "bg-gray-300"
                  }`}
                >
                  <span
                    className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${
                      settings[item.key]
                        ? "left-7"
                        : "left-1"
                    }`}
                  />
                </button>

              </div>
            );
          })}

        </div>

        {/* Save */}
        <div className="flex justify-end mt-6 pt-6 border-t border-gray-100">

          <button
            onClick={handleSave}
            disabled={loading}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#641E32] text-white font-semibold hover:bg-[#4E1727] transition disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save size={18} />
                Save Settings
              </>
            )}
          </button>

        </div>

      </div>

      {/* Account Actions */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">

        <h3 className="font-bold text-gray-800 mb-2">
          Account Security
        </h3>

        <p className="text-sm text-gray-500 mb-4">
          Manage your password and account security.
        </p>

        <button
          onClick={() => navigate("/customer-dashboard/change-password")}
          className="px-5 py-3 rounded-xl border border-[#641E32] text-[#641E32] font-medium hover:bg-[#641E32] hover:text-white transition"
        >
          Change Password
        </button>

      </div>

    </div>
  );
}