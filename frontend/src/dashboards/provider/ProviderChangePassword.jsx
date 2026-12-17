import { useState } from "react";
import {
  Lock,
  Eye,
  EyeOff,
  Save,
  Loader2,
  CheckCircle,
  ShieldCheck,
} from "lucide-react";

import { supabase } from "../../services/supabase";

export default function ProviderChangePassword() {
  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showPasswords, setShowPasswords] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.newPassword.length < 8) {
      alert("New password must be at least 8 characters long.");
      return;
    }

    if (form.newPassword !== form.confirmPassword) {
      alert("New password and confirmation password do not match.");
      return;
    }

    if (form.currentPassword === form.newPassword) {
      alert("Your new password must be different from your current password.");
      return;
    }

    try {
      setLoading(true);
      setSuccess("");

      const { data: sessionData } = await supabase.auth.getSession();
      const currentUser = sessionData.session?.user;

      if (!currentUser?.email) {
        throw new Error("Unable to verify your account.");
      }

      // Verify current password
      const { error: verifyError } = await supabase.auth.signInWithPassword({
        email: currentUser.email,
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

      setForm({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

      setSuccess("Your password has been changed successfully.");
    } catch (error) {
      alert(error.message || "Unable to change password.");
    } finally {
      setLoading(false);
    }
  };

  const PasswordField = ({
    name,
    label,
    placeholder,
  }) => (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-2">
        {label}
      </label>

      <div className="relative">
        <Lock
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type={showPasswords ? "text" : "password"}
          name={name}
          value={form[name]}
          onChange={handleChange}
          required
          autoComplete="current-password"
          placeholder={placeholder}
          className="w-full pl-10 pr-12 py-3 border border-gray-200 rounded-xl outline-none focus:border-[#641E32] focus:ring-2 focus:ring-[#641E32]/10 transition"
        />

        <button
          type="button"
          onClick={() => setShowPasswords(!showPasswords)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
        >
          {showPasswords ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    </div>
  );

  return (
    <div className="max-w-3xl space-y-6">

      {/* Heading */}
      <div>
        <h1 className="text-2xl font-bold text-[#292329]">
          Change Password
        </h1>

        <p className="text-gray-500 mt-1">
          Protect your provider account by regularly updating your password.
        </p>
      </div>

      {/* Security Banner */}
      <div className="bg-[#641E32]/5 border border-[#641E32]/10 rounded-2xl p-5">
        <div className="flex items-start gap-3">
          <ShieldCheck className="text-[#641E32] mt-1" size={24} />

          <div>
            <h3 className="font-semibold text-[#641E32]">
              Account Security
            </h3>

            <p className="text-sm text-gray-600 mt-1 leading-relaxed">
              Use a strong password containing a combination of letters,
              numbers, and symbols. Never share your password with anyone.
            </p>
          </div>
        </div>
      </div>

      {/* Password Form */}
      <div className="bg-white border rounded-2xl p-5 sm:p-8">

        {success && (
          <div className="flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 p-4 rounded-xl mb-6">
            <CheckCircle size={18} />
            <span className="text-sm">{success}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">

          <PasswordField
            name="currentPassword"
            label="Current Password"
            placeholder="Enter your current password"
          />

          <PasswordField
            name="newPassword"
            label="New Password"
            placeholder="Enter your new password"
          />

          <PasswordField
            name="confirmPassword"
            label="Confirm New Password"
            placeholder="Re-enter your new password"
          />

          {/* Password Tips */}
          <div className="bg-gray-50 rounded-xl p-4">
            <h4 className="text-sm font-semibold text-gray-700 mb-2">
              Password Requirements
            </h4>

            <ul className="text-sm text-gray-500 space-y-1">
              <li>• Minimum 8 characters</li>
              <li>• Use uppercase and lowercase letters</li>
              <li>• Include numbers</li>
              <li>• Include special characters if possible</li>
              <li>• Avoid easily guessed passwords</li>
            </ul>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 bg-[#641E32] text-white rounded-xl font-semibold hover:bg-[#4E1727] disabled:opacity-50 transition"
          >
            {loading ? (
              <Loader2 size={18} className="animate-spin" />
            ) : (
              <Save size={18} />
            )}

            {loading ? "Updating Password..." : "Update Password"}
          </button>

        </form>

      </div>

    </div>
  );
}