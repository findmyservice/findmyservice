import { useState } from "react";
import {
  Settings,
  Bell,
  Mail,
  Briefcase,
  Save,
  Loader2,
  CheckCircle,
} from "lucide-react";

export default function ProviderSettings() {
  const [settings, setSettings] = useState({
    notifications: true,
    emailNotifications: true,
    newJobAlerts: true,
    marketingEmails: false,
  });

  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleToggle = (key) => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));

    setSaved(false);
  };

  const handleSave = () => {
    setSaving(true);

    // Save settings locally for now
    localStorage.setItem(
      "provider_settings",
      JSON.stringify(settings)
    );

    setTimeout(() => {
      setSaving(false);
      setSaved(true);
    }, 500);
  };

  const SettingItem = ({
    icon: Icon,
    title,
    description,
    settingKey,
  }) => (
    <div className="flex items-center justify-between gap-4 py-5 border-b border-gray-100 last:border-0">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-[#641E32]/5 flex items-center justify-center shrink-0">
          <Icon size={20} className="text-[#641E32]" />
        </div>

        <div>
          <h3 className="font-semibold text-gray-800">{title}</h3>
          <p className="text-sm text-gray-500 mt-1">{description}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => handleToggle(settingKey)}
        className={`relative w-12 h-6 rounded-full transition-colors shrink-0 ${
          settings[settingKey]
            ? "bg-[#641E32]"
            : "bg-gray-300"
        }`}
      >
        <span
          className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${
            settings[settingKey]
              ? "left-7"
              : "left-1"
          }`}
        />
      </button>
    </div>
  );

  return (
    <div className="max-w-3xl space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[#292329]">
          Settings
        </h1>

        <p className="text-gray-500 mt-1">
          Manage your account preferences and notifications.
        </p>
      </div>

      {/* Settings Card */}
      <div className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-8">

        <div className="flex items-center gap-3 mb-6">
          <Settings className="text-[#641E32]" size={22} />

          <h2 className="text-lg font-bold text-gray-800">
            Notification Preferences
          </h2>
        </div>

        <SettingItem
          icon={Bell}
          title="Push Notifications"
          description="Receive notifications about your provider account."
          settingKey="notifications"
        />

        <SettingItem
          icon={Mail}
          title="Email Notifications"
          description="Receive important updates through email."
          settingKey="emailNotifications"
        />

        <SettingItem
          icon={Briefcase}
          title="New Job Alerts"
          description="Get notified when new service requests arrive."
          settingKey="newJobAlerts"
        />

        <SettingItem
          icon={Mail}
          title="Promotional Emails"
          description="Receive platform announcements and promotional emails."
          settingKey="marketingEmails"
        />

      </div>

      {/* Save Button */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">

        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center justify-center gap-2 px-6 py-3 bg-[#641E32] text-white rounded-xl font-semibold hover:bg-[#4E1727] disabled:opacity-50 transition"
        >
          {saving ? (
            <Loader2 size={18} className="animate-spin" />
          ) : (
            <Save size={18} />
          )}

          {saving ? "Saving..." : "Save Settings"}
        </button>

        {saved && (
          <div className="flex items-center gap-2 text-green-600 text-sm">
            <CheckCircle size={18} />
            Settings saved successfully!
          </div>
        )}

      </div>

    </div>
  );
}