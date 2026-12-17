import { useState } from "react";
import {
  Lock,
  Eye,
  EyeOff,
  Save,
  Loader2,
  ShieldCheck,
  CheckCircle,
} from "lucide-react";

import { supabase } from "../../services/supabase";

export default function CustomerChangePassword() {
  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const togglePassword = (field) => {
    setShowPassword((previous) => ({
      ...previous,
      [field]: !previous[field],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setSuccess(false);

    if (form.newPassword.length < 8) {
      setMessage("New password must contain at least 8 characters.");
      return;
    }

    if (form.newPassword !== form.confirmPassword) {
      setMessage("New passwords do not match.");
      return;
    }

    if (form.currentPassword === form.newPassword) {
      setMessage("New password must be different from your current password.");
      return;
    }

    try {
      setLoading(true);

      // Verify current password
      const { data: userData, error: userError } =
        await supabase.auth.getUser();

      if (userError) throw userError;

      const email = userData.user?.email;

      if (!email) {
        throw new Error("Unable to verify your account.");
      }

      const { error: verifyError } = await supabase.auth.signInWithPassword({
        email,
        password: form.currentPassword,
      });

      if (verifyError) {
        throw new Error("Your current password is incorrect.");
      }

      // Update password
      const { error: updateError } = await supabase.auth.updateUser({
        password: form.newPassword,
      });

      if (updateError) throw updateError;

      setSuccess(true);
      setMessage("Your password has been changed successfully.");

      setForm({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (error) {
      setSuccess(false);
      setMessage(error.message || "Unable to change password.");
    } finally {
      setLoading(false);
    }
  };

  const passwordFields = [
    {
      name: "currentPassword",
      label: "Current Password",
      key: "current",
      placeholder: "Enter your current password",
    },
    {
      name: "newPassword",
      label: "New Password",
      key: "new",
      placeholder: "Enter your new password",
    },
    {
      name: "confirmPassword",
      label: "Confirm New Password",
      key: "confirm",
      placeholder: "Re-enter your new password",
    },
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-6">

      {/* Security Banner */}
      <div className="bg-gradient-to-r from-[#641E32] to-[#4E1727] rounded-2xl p-6 sm:p-8 text-white">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-[#D4A373] rounded-2xl flex items-center justify-center text-[#4E1727]">
            <ShieldCheck size={28} />
          </div>

          <div>
            <h2 className="text-xl font-bold">
              Account Security
            </h2>

            <p className="text-sm text-white/70 mt-1">
              Keep your account safe with a strong password.
            </p>
          </div>
        </div>
      </div>

      {/* Password Form */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-8">

        <div className="mb-6">
          <h3 className="text-xl font-bold text-gray-800">
            Change Password
          </h3>

          <p className="text-sm text-gray-500 mt-1">
            Enter your current password and choose a new one.
          </p>
        </div>

        {/* Message */}
        {message && (
          <div
            className={`mb-5 p-4 rounded-xl text-sm flex items-start gap-2 ${
              success
                ? "bg-green-50 border border-green-200 text-green-700"
                : "bg-red-50 border border-red-200 text-red-700"
            }`}
          >
            {success && <CheckCircle size={18} />}
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">

          {passwordFields.map((field) => (
            <div key={field.name}>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {field.label}
              </label>

              <div className="relative">

                <Lock
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type={showPassword[field.key] ? "text" : "password"}
                  name={field.name}
                  value={form[field.name]}
                  onChange={handleChange}
                  required
                  placeholder={field.placeholder}
                  className="w-full pl-11 pr-12 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#641E32]/20 focus:border-[#641E32] outline-none"
                />

                <button
                  type="button"
                  onClick={() => togglePassword(field.key)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                >
                  {showPassword[field.key] ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>

              </div>
            </div>
          ))}

          {/* Password Requirements */}
          <div className="bg-[#FFF9F4] rounded-xl p-4">
            <p className="text-sm font-semibold text-gray-700 mb-2">
              Password requirements
            </p>

            <ul className="text-xs text-gray-500 space-y-1">
              <li>• At least 8 characters long</li>
              <li>• Avoid using easily guessed passwords</li>
              <li>• Use a combination of letters, numbers and symbols</li>
            </ul>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end pt-2">

            <button
              type="submit"
              disabled={loading}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-[#641E32] text-white rounded-xl font-semibold hover:bg-[#4E1727] transition disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Updating...
                </>
              ) : (
                <>
                  <Save size={18} />
                  Update Password
                </>
              )}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}