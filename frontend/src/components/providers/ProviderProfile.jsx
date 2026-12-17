import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";

import {
  MapPin,
  Briefcase,
  ArrowLeft,
  Phone,
  IndianRupee,
  Loader2,
  Wrench,
  User,
  Clock,
} from "lucide-react";

import { supabase } from "../../services/supabase";

export default function ProviderProfile() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [provider, setProvider] = useState(null);
  const [providerServices, setProviderServices] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchProvider();
  }, [id]);

  // Fetch provider and services
  const fetchProvider = async () => {
    try {
      setLoading(true);
      setError("");

      // Fetch provider information
      const { data: providerData, error: providerError } =
        await supabase
          .from("providers")
          .select(
            "id, full_name, service, phone, address, city, is_active, verification_status, profile_image, experience_years, description, is_available"
          )
          .eq("id", id)
          .maybeSingle();

      if (providerError) throw providerError;

      if (!providerData) {
        setProvider(null);
        setProviderServices([]);
        return;
      }

      setProvider(providerData);

      // Fetch provider services
      const { data: servicesData, error: servicesError } =
        await supabase
          .from("provider_services")
          .select(
            "id, provider_id, service_name, price, price_type, description, is_active"
          )
          .eq("provider_id", id)
          .eq("is_active", true)
          .order("created_at", { ascending: false });

      if (servicesError) throw servicesError;

      setProviderServices(servicesData || []);
    } catch (err) {
      console.error("Provider profile error:", err);
      setError(err.message || "Unable to load provider profile.");
    } finally {
      setLoading(false);
    }
  };

  // Request service
  const handleRequestService = (serviceName = "") => {
    if (!provider) return;

    const providerName = provider.full_name || "Service Provider";

    navigate(
      `/request-service?providerId=${provider.id}&providerName=${encodeURIComponent(
        providerName
      )}&service=${encodeURIComponent(serviceName)}`
    );
  };

  const providerName = provider?.full_name || "Service Provider";

  const providerLocation =
    provider?.address ||
    provider?.city ||
    "Jeypore, Odisha";

  // Loading
  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-[#FFF9F4]">
        <Loader2
          size={36}
          className="animate-spin text-[#641E32]"
        />
      </div>
    );
  }

  // Error
  if (error) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-[#FFF9F4] px-5 text-center">
        <h1 className="text-2xl font-bold text-[#641E32]">
          Something went wrong
        </h1>

        <p className="mt-3 text-gray-500">{error}</p>

        <button
          onClick={fetchProvider}
          className="mt-6 px-6 py-3 bg-[#641E32] text-white rounded-xl"
        >
          Try Again
        </button>
      </div>
    );
  }

  // Provider not found
  if (!provider) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-[#FFF9F4] px-5 text-center">
        <h1 className="text-3xl font-bold text-[#641E32]">
          Provider Not Found
        </h1>

        <p className="mt-3 text-gray-500">
          We couldn't find the provider you're looking for.
        </p>

        <Link
          to="/search"
          className="mt-6 rounded-xl bg-[#641E32] px-6 py-3 text-white"
        >
          Back to Search
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFF9F4]">

      {/* Provider Header */}
      <section className="bg-gradient-to-r from-[#641E32] to-[#4E1727] px-5 py-10 text-white">
        <div className="mx-auto max-w-7xl">

          <Link
            to="/search"
            className="mb-6 inline-flex items-center gap-2 text-white/70 hover:text-white"
          >
            <ArrowLeft size={18} />
            Back to Search
          </Link>

          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">

            {/* Profile Image */}
            {provider.profile_image ? (
              <img
                src={provider.profile_image}
                alt={providerName}
                className="h-28 w-28 rounded-2xl object-cover border-2 border-white/20"
              />
            ) : (
              <div className="flex h-28 w-28 items-center justify-center rounded-2xl bg-[#D4A373] text-4xl font-bold text-[#4E1727]">
                {providerName.charAt(0).toUpperCase()}
              </div>
            )}

            {/* Provider Information */}
            <div>
              <h1 className="text-3xl font-bold sm:text-4xl">
                {providerName}
              </h1>

              <p className="mt-2 text-lg text-[#D4A373]">
                {provider.service || "Service Professional"}
              </p>

              <div className="mt-4 flex flex-wrap gap-4 text-sm text-white/80">

                <span className="flex items-center gap-2">
                  <MapPin size={17} />
                  {providerLocation}
                </span>

                {provider.experience_years > 0 && (
                  <span className="flex items-center gap-2">
                    <Briefcase size={17} />
                    {provider.experience_years} Years Experience
                  </span>
                )}

                <span className="flex items-center gap-2">
                  <Clock size={17} />
                  {provider.is_available
                    ? "Available"
                    : "Currently Unavailable"}
                </span>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Profile Content */}
      <section className="mx-auto max-w-7xl px-5 py-12">

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">

          {/* Left Side */}
          <div className="space-y-6 lg:col-span-2">

            {/* About */}
            <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-2xl font-bold text-[#641E32]">
                About the Professional
              </h2>

              <p className="mt-4 leading-8 text-gray-600">
                {provider.description ||
                  "This professional provides services to customers in Jeypore, Odisha."}
              </p>
            </div>

            {/* Services */}
            <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">

              <div className="flex items-center justify-between gap-3">
                <h2 className="text-2xl font-bold text-[#641E32]">
                  Services Offered
                </h2>

                <span className="rounded-full bg-[#D4A373]/15 px-3 py-1 text-sm font-semibold text-[#8B623D]">
                  {providerServices.length} Services
                </span>
              </div>

              {providerServices.length === 0 ? (
                <div className="mt-6 rounded-xl bg-[#FFF9F4] p-6 text-center">
                  <Wrench
                    size={30}
                    className="mx-auto text-[#D4A373]"
                  />

                  <p className="mt-3 text-gray-500">
                    This provider hasn't added any services yet.
                  </p>
                </div>
              ) : (
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">

                  {providerServices.map((service) => (
                    <div
                      key={service.id}
                      className="rounded-xl border border-gray-100 p-5 transition hover:shadow-md"
                    >

                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#641E32]/5">
                          <Wrench
                            className="text-[#641E32]"
                            size={20}
                          />
                        </div>

                        <h3 className="font-semibold text-gray-800">
                          {service.service_name}
                        </h3>
                      </div>

                      {/* Price */}
                      <div className="mt-4 flex items-center gap-1">
                        <IndianRupee
                          size={18}
                          className="text-[#641E32]"
                        />

                        <span className="text-xl font-bold text-[#641E32]">
                          {Number(service.price).toLocaleString("en-IN")}
                        </span>
                      </div>

                      {/* Price Type */}
                      <span className="mt-2 inline-block rounded-full bg-[#D4A373]/15 px-3 py-1 text-xs text-[#8B623D]">
                        {service.price_type || "Starting at"}
                      </span>

                      {/* Description */}
                      {service.description && (
                        <p className="mt-3 text-sm leading-6 text-gray-500">
                          {service.description}
                        </p>
                      )}

                      {/* Request Service */}
                      <button
                        onClick={() =>
                          handleRequestService(service.service_name)
                        }
                        disabled={provider.is_available === false}
                        className="mt-5 w-full rounded-xl bg-[#641E32] py-3 text-sm font-semibold text-white transition hover:bg-[#4E1727] disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        Request This Service
                      </button>

                    </div>
                  ))}

                </div>
              )}
            </div>

            {/* Location */}
            <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-2xl font-bold text-[#641E32]">
                Service Location
              </h2>

              <div className="mt-5 flex items-start gap-3 rounded-xl bg-[#FFF9F4] p-4">
                <MapPin className="mt-1 text-[#D4A373]" />

                <div>
                  <p className="font-semibold text-[#641E32]">
                    {providerLocation}
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    Serving customers in Jeypore, Odisha.
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Side - Contact Card */}
          <div>
            <div className="sticky top-28 rounded-2xl bg-white p-6 shadow-lg">

              <h2 className="text-xl font-bold text-[#641E32]">
                Contact Professional
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Request a service and share your requirements to get in touch
                with this professional.
              </p>

              {/* Request Service */}
              <button
                onClick={() => handleRequestService()}
                disabled={provider.is_available === false}
                className="mt-6 w-full rounded-xl bg-[#641E32] py-4 font-semibold text-white transition hover:bg-[#4E1727] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {provider.is_available === false
                  ? "Currently Unavailable"
                  : "Request a Service"}
              </button>

              {/* Phone */}
              {provider.phone && (
                <a
                  href={`tel:${provider.phone}`}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-[#641E32] py-4 font-semibold text-[#641E32] transition hover:bg-[#FFF9F4]"
                >
                  <Phone size={18} />
                  Call Professional
                </a>
              )}

              {/* Contact Information */}
              <div className="mt-5 rounded-xl bg-[#FFF9F4] p-4">
                <p className="text-sm leading-6 text-gray-500">
                  <MapPin size={16} className="inline mr-1" />
                  {providerLocation}
                </p>
              </div>

            </div>
          </div>

        </div>

        <p className="mt-10 text-center text-xs text-gray-400">
          Provider information is supplied by the service professional.
        </p>

      </section>
    </div>
  );
}