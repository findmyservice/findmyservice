import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  User,
  Mail,
  Phone,
  Lock,
  BriefcaseBusiness,
  MapPin,
} from "lucide-react";

import { motion } from "framer-motion";
import { supabase } from "../services/supabase.js";

const SERVICE_CATEGORIES = [
  "Electrician",
  "Plumber",
  "Carpenter",
  "Painter",
  "Mechanic",
  "AC Technician",
  "Cleaning Professional",
  "Appliance Repair Technician",
  "Computer Technician",
  "Mobile Repair Technician",
  "Welder",
  "Tailor",
  "Pest Control",
  "Other",
];

export default function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    role: "customer",
    service: "",
    address: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      formData.role === "provider" &&
      (!formData.service || !formData.address.trim())
    ) {
      alert("Please select your service category and enter your address.");
      return;
    }

    setLoading(true);

    try {
      // STEP 1: Create Supabase authentication account

      const { data, error } = await supabase.auth.signUp({
        email: formData.email.trim(),
        password: formData.password,

        options: {
          data: {
            full_name: formData.fullName.trim(),
            phone: formData.phone.trim(),
            role: formData.role,

            // Store provider details in authentication metadata.
            service: formData.role === "provider"
              ? formData.service
              : null,

            address: formData.role === "provider"
              ? formData.address.trim()
              : null,

            city: "Jeypore",
          },
        },
      });

      if (error) throw error;

      if (!data.user) {
        throw new Error("Account registration failed.");
      }

      // STEP 2: Save provider details in providers table

      if (formData.role === "provider") {
        // Direct insertion requires an authenticated session.
        // This version assumes email confirmation is disabled.

        if (!data.session) {
          alert(
            "Your authentication account was created, but your provider profile could not be saved yet because email confirmation is enabled. Please confirm your email and contact us to complete provider registration."
          );

          navigate("/login");
          return;
        }

        const { error: providerError } = await supabase
          .from("providers")
          .insert({
            id: data.user.id,
            full_name: formData.fullName.trim(),
            service: formData.service,
            phone: formData.phone.trim(),
            address: formData.address.trim(),
            city: "Jeypore",
            is_active: true,
            verification_status: "Pending",
          });

        if (providerError) {
          console.error("Provider insertion error:", providerError);

          throw new Error(
            `Account created, but provider profile could not be saved: ${providerError.message}`
          );
        }

        alert(
          "Provider registration successful! Your profile is awaiting admin verification."
        );
      } else {
        alert(
          "Registration successful! Please check your email if verification is enabled."
        );
      }

      navigate("/login");
    } catch (error) {
      console.error("Registration error:", error);

      alert(error.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 outline-none transition focus:border-[#641E32] focus:ring-2 focus:ring-[#641E32]/10";

  return (
    <div className="min-h-screen bg-[#FFF9F4] px-4 py-12">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl bg-white shadow-xl md:grid-cols-2">

        {/* LEFT SECTION */}

        <div className="hidden flex-col justify-center bg-[#641E32] p-12 text-white md:flex">

          <div className="mb-8 flex justify-center">
            <img
              src="/logo.png"
              alt="Find My Service"
              className="h-24 w-auto object-contain"
            />
          </div>

          <h1 className="text-4xl font-bold leading-tight">
            Find the right professional.
            <br />
            Get things done.
          </h1>

          <p className="mt-6 leading-7 text-white/75">
            Join Find My Service and connect with trusted local service
            professionals in Jeypore.
          </p>

          <div className="mt-10 rounded-2xl bg-white/10 p-6">
            <p className="font-semibold text-[#D4A373]">
              Find It. Connect. Get It Done.
            </p>

            <p className="mt-2 text-sm text-white/70">
              Your local services, all in one place.
            </p>
          </div>
        </div>

        {/* REGISTRATION FORM */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 sm:p-10"
        >

          <div className="mb-8">

            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#641E32] text-white">
              <User size={26} />
            </div>

            <h2 className="text-3xl font-bold text-[#641E32]">
              Create Account
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Join our community today.
            </p>

          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* FULL NAME */}

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Full Name
              </label>

              <div className="relative">
                <User
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  className={inputClass}
                />
              </div>
            </div>

            {/* EMAIL */}

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className={inputClass}
                />
              </div>
            </div>

            {/* PHONE */}

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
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
                  pattern="[0-9]{10}"
                  maxLength={10}
                  required
                  className={inputClass}
                />
              </div>
            </div>

            {/* PASSWORD */}

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Password
              </label>

              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  minLength={6}
                  required
                  className={inputClass}
                />
              </div>
            </div>

            {/* ACCOUNT TYPE */}

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                I want to join as
              </label>

              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none transition focus:border-[#641E32] focus:ring-2 focus:ring-[#641E32]/10"
              >
                <option value="customer">Customer</option>
                <option value="provider">Service Provider</option>
              </select>
            </div>

            {/* PROVIDER FIELDS */}

            {formData.role === "provider" && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="space-y-5 overflow-hidden"
              >

                {/* SERVICE CATEGORY */}

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Select Your Job Role / Service
                  </label>

                  <div className="relative">
                    <BriefcaseBusiness
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required={formData.role === "provider"}
                      className="w-full appearance-none rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 outline-none transition focus:border-[#641E32] focus:ring-2 focus:ring-[#641E32]/10"
                    >
                      <option value="">
                        Select your profession
                      </option>

                      {SERVICE_CATEGORIES.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* ADDRESS */}

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Business / Work Address
                  </label>

                  <div className="relative">
                    <MapPin
                      size={18}
                      className="absolute left-3 top-3 text-gray-400"
                    />

                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="Enter your work address in Jeypore"
                      required={formData.role === "provider"}
                      rows={3}
                      className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 outline-none transition focus:border-[#641E32] focus:ring-2 focus:ring-[#641E32]/10"
                    />
                  </div>

                  <p className="mt-2 text-xs text-gray-500">
                    Initial service location: Jeypore, Odisha.
                  </p>
                </div>

              </motion.div>
            )}

            {/* SUBMIT */}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[#641E32] py-3.5 font-semibold text-white transition hover:bg-[#4E1727] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? "Creating Account..."
                : "Create Account"}
            </button>

          </form>

          {/* LOGIN */}

          <p className="mt-6 text-center text-sm text-gray-500">
            Already have an account?{" "}

            <Link
              to="/login"
              className="font-semibold text-[#641E32] hover:underline"
            >
              Login
            </Link>
          </p>

        </motion.div>
      </div>
    </div>
  );
}