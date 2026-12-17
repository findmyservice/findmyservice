import { useEffect, useState } from "react";
import { supabase } from "../../services/supabase";
import {
  Wrench,
  Search,
  RefreshCw,
  Users,
  MapPin,
  Phone,
  Filter,
  AlertCircle,
  BriefcaseBusiness,
  ShieldCheck,
  Clock,
  XCircle,
  CheckCircle,
} from "lucide-react";

export default function ManageProviders() {
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [serviceFilter, setServiceFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const fetchProviders = async () => {
    setLoading(true);
    setError("");

    try {
      const { data, error } = await supabase
        .from("providers")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;

      setProviders(data || []);
    } catch (err) {
      console.error("Provider fetch error:", err);
      setError(err.message || "Failed to load providers.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProviders();
  }, []);

  const updateVerification = async (providerId, status) => {
    const action = status === "Verified" ? "approve" : "reject";

    const confirmed = window.confirm(
      `Are you sure you want to ${action} this provider?`
    );

    if (!confirmed) return;

    setUpdatingId(providerId);
    setError("");

    try {
      const { error } = await supabase
        .from("providers")
        .update({ verification_status: status })
        .eq("id", providerId);

      if (error) throw error;

      setProviders((prev) =>
        prev.map((provider) =>
          provider.id === providerId
            ? { ...provider, verification_status: status }
            : provider
        )
      );
    } catch (err) {
      console.error("Verification update error:", err);
      setError(err.message || "Failed to update provider verification.");
    } finally {
      setUpdatingId(null);
    }
  };

  const getProviderName = (provider) =>
    provider.full_name ||
    provider.name ||
    provider.business_name ||
    "Unnamed Provider";

  const getProviderPhone = (provider) =>
    provider.phone || provider.mobile || provider.contact_number || "";

  const getProviderLocation = (provider) =>
    provider.location ||
    provider.address ||
    provider.city ||
    "Jeypore, Odisha";

  const getProviderServices = (provider) => {
    if (Array.isArray(provider.services)) {
      return provider.services;
    }

    if (typeof provider.services === "string") {
      try {
        const parsed = JSON.parse(provider.services);
        return Array.isArray(parsed) ? parsed : [provider.services];
      } catch {
        return provider.services
          .split(",")
          .map((service) => service.trim())
          .filter(Boolean);
      }
    }

    return provider.service ? [provider.service] : [];
  };

  const getStatus = (provider) =>
    provider.verification_status || "Pending";

  const filteredProviders = providers.filter((provider) => {
    const name = getProviderName(provider).toLowerCase();
    const phone = getProviderPhone(provider).toLowerCase();
    const location = getProviderLocation(provider).toLowerCase();
    const services = getProviderServices(provider).join(" ").toLowerCase();

    const searchText = search.toLowerCase();

    const matchesSearch =
      name.includes(searchText) ||
      phone.includes(searchText) ||
      location.includes(searchText) ||
      services.includes(searchText);

    const matchesService =
      serviceFilter === "All" ||
      getProviderServices(provider).some(
        (service) => service.toLowerCase() === serviceFilter.toLowerCase()
      );

    const matchesStatus =
      statusFilter === "All" || getStatus(provider) === statusFilter;

    return matchesSearch && matchesService && matchesStatus;
  });

  const allServices = [
    ...new Set(
      providers.flatMap((provider) => getProviderServices(provider))
    ),
  ].sort();

  const stats = {
    total: providers.length,
    pending: providers.filter((p) => getStatus(p) === "Pending").length,
    verified: providers.filter((p) => getStatus(p) === "Verified").length,
    rejected: providers.filter((p) => getStatus(p) === "Rejected").length,
  };

  const statusStyles = {
    Pending: "bg-amber-100 text-amber-700",
    Verified: "bg-green-100 text-green-700",
    Rejected: "bg-red-100 text-red-700",
  };

  const StatusBadge = ({ status }) => {
    const Icon =
      status === "Verified"
        ? CheckCircle
        : status === "Rejected"
        ? XCircle
        : Clock;

    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
          statusStyles[status] || statusStyles.Pending
        }`}
      >
        <Icon size={14} />
        {status}
      </span>
    );
  };

  const statCards = [
    {
      label: "Total Providers",
      value: stats.total,
      icon: Users,
      color: "#641E32",
    },
    {
      label: "Pending Verification",
      value: stats.pending,
      icon: Clock,
      color: "#D97706",
    },
    {
      label: "Verified Providers",
      value: stats.verified,
      icon: ShieldCheck,
      color: "#16A34A",
    },
    {
      label: "Rejected Providers",
      value: stats.rejected,
      icon: XCircle,
      color: "#DC2626",
    },
  ];

  return (
    <div className="min-h-screen bg-[#FFF9F4] text-[#292329">
      {/* Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">
            Provider Management
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage service providers and review their verification status.
          </p>
        </div>

        <button
          onClick={fetchProviders}
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#641E32] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#4E1727] disabled:opacity-60"
        >
          <RefreshCw size={17} className={loading ? "animate-spin" : ""} />
          Refresh Providers
        </button>
      </div>

      {/* Statistics */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.label}
              className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{card.label}</p>
                  <h2 className="mt-2 text-3xl font-bold">
                    {loading ? "..." : card.value}
                  </h2>
                </div>

                <div
                  className="rounded-xl p-3"
                  style={{
                    backgroundColor: `${card.color}15`,
                    color: card.color,
                  }}
                >
                  <Icon size={23} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Search and Filters */}
      <div className="mb-6 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 xl:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search provider, service, phone or location..."
              className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-[#641E32] focus:ring-2 focus:ring-[#641E32]/10"
            />
          </div>

          <div className="relative xl:w-60">
            <Filter
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <select
              value={serviceFilter}
              onChange={(e) => setServiceFilter(e.target.value)}
              className="w-full appearance-none rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-[#641E32]"
            >
              <option value="All">All Services</option>

              {allServices.map((service) => (
                <option key={service} value={service}>
                  {service}
                </option>
              ))}
            </select>
          </div>

          <div className="relative xl:w-60">
            <ShieldCheck
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full appearance-none rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-[#641E32]"
            >
              <option value="All">All Verification Status</option>
              <option value="Pending">Pending</option>
              <option value="Verified">Verified</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="mb-6 flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
          <AlertCircle size={20} />

          <div>
            <p className="font-semibold">Provider Management Error</p>
            <p className="mt-1 text-sm">{error}</p>
          </div>
        </div>
      )}

      {/* Provider Table */}
      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="border-b border-gray-100 p-5">
          <h2 className="font-bold">Registered Service Providers</h2>

          <p className="mt-1 text-sm text-gray-500">
            {filteredProviders.length} provider(s) found
          </p>
        </div>

        {loading ? (
          <div className="p-12 text-center text-gray-500">
            Loading providers...
          </div>
        ) : filteredProviders.length === 0 ? (
          <div className="p-12 text-center">
            <Wrench size={42} className="mx-auto text-gray-300" />

            <p className="mt-3 font-medium text-gray-600">
              No providers found
            </p>

            <p className="mt-1 text-sm text-gray-400">
              Try changing your search or filter.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1150px]">
              <thead className="bg-gray-50 text-left text-xs uppercase tracking-wide text-gray-500">
                <tr>
                  <th className="px-5 py-4">Provider</th>
                  <th className="px-5 py-4">Services</th>
                  <th className="px-5 py-4">Contact</th>
                  <th className="px-5 py-4">Location</th>
                  <th className="px-5 py-4">Verification</th>
                  <th className="px-5 py-4">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredProviders.map((provider) => {
                  const status = getStatus(provider);
                  const isUpdating = updatingId === provider.id;

                  return (
                    <tr
                      key={provider.id}
                      className="transition hover:bg-gray-50"
                    >
                      {/* Provider */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#641E32]/10 font-bold text-[#641E32]">
                            {getProviderName(provider).charAt(0).toUpperCase()}
                          </div>

                          <div>
                            <p className="font-semibold">
                              {getProviderName(provider)}
                            </p>

                            <p className="text-xs text-gray-400">
                              ID: {provider.id?.slice(0, 8)}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Services */}
                      <td className="px-5 py-4">
                        <div className="flex max-w-xs flex-wrap gap-1.5">
                          {getProviderServices(provider).length > 0 ? (
                            getProviderServices(provider).map(
                              (service, index) => (
                                <span
                                  key={`${service}-${index}`}
                                  className="rounded-full bg-[#D4A373]/15 px-2.5 py-1 text-xs font-medium text-[#641E32]"
                                >
                                  {service}
                                </span>
                              )
                            )
                          ) : (
                            <span className="text-sm text-gray-400">
                              No services listed
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Contact */}
                      <td className="px-5 py-4">
                        {getProviderPhone(provider) ? (
                          <div className="flex items-center gap-2 text-sm">
                            <Phone size={15} className="text-gray-400" />
                            {getProviderPhone(provider)}
                          </div>
                        ) : (
                          <span className="text-sm text-gray-400">
                            Not provided
                          </span>
                        )}
                      </td>

                      {/* Location */}
                      <td className="px-5 py-4">
                        <div className="flex items-start gap-2 text-sm text-gray-500">
                          <MapPin size={15} className="mt-0.5 shrink-0" />
                          <span>{getProviderLocation(provider)}</span>
                        </div>
                      </td>

                      {/* Verification Status */}
                      <td className="px-5 py-4">
                        <StatusBadge status={status} />
                      </td>

                      {/* Actions */}
                      <td className="px-5 py-4">
                        <div className="flex flex-col gap-2">
                          {status !== "Verified" && (
                            <button
                              onClick={() =>
                                updateVerification(provider.id, "Verified")
                              }
                              disabled={isUpdating}
                              className="flex items-center justify-center gap-1.5 rounded-lg bg-green-600 px-3 py-2 text-xs font-semibold text-white hover:bg-green-700 disabled:opacity-50"
                            >
                              <CheckCircle size={14} />
                              {isUpdating ? "Updating..." : "Approve"}
                            </button>
                          )}

                          {status !== "Rejected" && (
                            <button
                              onClick={() =>
                                updateVerification(provider.id, "Rejected")
                              }
                              disabled={isUpdating}
                              className="flex items-center justify-center gap-1.5 rounded-lg bg-red-600 px-3 py-2 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-50"
                            >
                              <XCircle size={14} />
                              Reject
                            </button>
                          )}

                          {status !== "Pending" && (
                            <button
                              onClick={() =>
                                updateVerification(provider.id, "Pending")
                              }
                              disabled={isUpdating}
                              className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 disabled:opacity-50"
                            >
                              Reset to Pending
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Information */}
      <div className="mt-6 rounded-xl border border-[#D4A373]/30 bg-[#D4A373]/10 p-4">
        <p className="text-sm text-[#641E32]">
          <strong>Verification Policy:</strong> Review registered providers before
          approving them. Verified providers are approved by the platform admin.
          Pending providers have not yet been reviewed.
        </p>
      </div>
    </div>
  );
}