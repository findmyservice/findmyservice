import { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Search,
  MapPin,
  SlidersHorizontal,
  ArrowRight,
  Briefcase,
  Loader2,
  User,
} from "lucide-react";

import { supabase } from "../services/supabase";

export default function SearchPage() {
  const [searchParams] = useSearchParams();

  const initialService = searchParams.get("service") || "";
  const location = "Jeypore";

  const [service, setService] = useState(initialService);
  const [selectedFilter, setSelectedFilter] = useState("All");

  const [professionals, setProfessionals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const filters = ["All", "Available"];

  // Fetch providers from Supabase
  useEffect(() => {
    const fetchProfessionals = async () => {
      setLoading(true);
      setError("");

      const { data, error } = await supabase
        .from("providers")
        .select(
          "id, full_name, service, phone, address, city, is_active, created_at",
        )
        .eq("is_active", true)
        .ilike("city", "%Jeypore%")
        .order("full_name", { ascending: true });

      if (error) {
        console.error("Provider loading error:", error);
        setError("Unable to load professionals. Please try again.");
        setProfessionals([]);
      } else {
        setProfessionals(data || []);
      }

      setLoading(false);
    };

    fetchProfessionals();
  }, []);

  // Search providers by name or service
  const filteredProfessionals = professionals.filter((professional) => {
    const searchText = service.trim().toLowerCase();

    const matchesSearch =
      searchText === "" ||
      professional.full_name?.toLowerCase().includes(searchText) ||
      professional.service?.toLowerCase().includes(searchText);

    const matchesFilter =
      selectedFilter === "All" ||
      (selectedFilter === "Available" && professional.is_active === true);

    return matchesSearch && matchesFilter;
  });

  // Handle search form
  const handleSearch = (e) => {
    e.preventDefault();

    const params = new URLSearchParams();

    if (service.trim()) {
      params.set("service", service.trim());
    }

    params.set("location", "Jeypore");

    window.history.replaceState(null, "", `/search?${params.toString()}`);
  };

  return (
    <div className="min-h-screen bg-[#FFF9F4]">
      {/* Search Header */}
      <section className="bg-[#641E32] px-5 py-12 text-white">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="mb-3 text-sm font-medium tracking-widest text-[#D4A373]">
              FIND THE RIGHT PROFESSIONAL
            </p>

            <h1 className="text-3xl font-bold sm:text-4xl">
              Find trusted professionals
              <br />
              <span className="text-[#D4A373]">near you.</span>
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-7 text-white/70">
              Discover reliable service professionals in Jeypore for your
              everyday needs.
            </p>
          </motion.div>

          {/* Search Form */}
          <form
            onSubmit={handleSearch}
            className="mt-8 flex flex-col gap-3 rounded-2xl bg-white p-3 shadow-xl md:flex-row"
          >
            <div className="flex flex-1 items-center gap-3 rounded-xl px-4 py-3">
              <Search className="text-[#D4A373]" size={22} />

              <input
                type="text"
                placeholder="Search service or professional..."
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full bg-transparent text-[#292329] outline-none placeholder:text-gray-400"
              />
            </div>

            <div className="flex items-center gap-3 rounded-xl border-t border-gray-100 px-4 py-3 md:border-t-0 md:border-l">
              <MapPin className="text-[#D4A373]" size={22} />

              <input
                type="text"
                value={location}
                className="w-full bg-transparent text-[#292329] outline-none"
                disabled
              />
            </div>

            <button
              type="submit"
              className="rounded-xl bg-[#641E32] px-8 py-3 font-semibold text-white transition-all hover:bg-[#4E1727]"
            >
              Search
            </button>
          </form>
        </div>
      </section>

      {/* Search Results */}
      <section className="mx-auto max-w-7xl px-5 py-12">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm text-gray-500">Search results for</p>

            <h2 className="mt-1 text-2xl font-bold text-[#641E32]">
              {service || "All Professionals"}
            </h2>

            <p className="mt-2 flex items-center gap-1.5 text-sm text-gray-500">
              <MapPin size={15} />
              Professionals in Jeypore
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-500">
            <SlidersHorizontal size={18} />
            Filter professionals
          </div>
        </div>

        {/* Filters */}
        <div className="mt-7 flex flex-wrap gap-3">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`rounded-full border px-5 py-2 text-sm font-medium transition-all ${
                selectedFilter === filter
                  ? "border-[#641E32] bg-[#641E32] text-white"
                  : "border-[#641E32]/15 bg-white text-[#641E32] hover:border-[#641E32]"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="animate-spin text-[#641E32]" size={36} />

            <p className="mt-4 text-sm text-gray-500">
              Loading professionals...
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="mt-8 rounded-xl border border-red-200 bg-red-50 p-5 text-red-600">
            <h3 className="font-semibold">Unable to load professionals</h3>
            <p className="mt-2 text-sm">{error}</p>
          </div>
        )}

        {/* Provider Cards */}
        {!loading && !error && filteredProfessionals.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filteredProfessionals.map((professional, index) => (
              <motion.div
                key={professional.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="group overflow-hidden rounded-2xl border border-[#641E32]/5 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                {/* Provider Image / Avatar */}
                <div className="relative flex h-56 items-center justify-center bg-[#641E32]/5">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#641E32] text-white">
                    <User size={42} />
                  </div>

                  {/* Availability */}
                  <div className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-xs font-semibold shadow-sm">
                    <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-green-500" />
                    <span className="text-[#641E32]">Active Provider</span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5">
                  <h3 className="text-lg font-bold text-[#292329]">
                    {professional.full_name || "Service Professional"}
                  </h3>

                  <p className="mt-1 text-sm font-medium text-[#641E32]">
                    {professional.service || "Service Provider"}
                  </p>

                  <div className="mt-4 space-y-2.5 border-t border-gray-100 pt-4">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Briefcase size={16} className="text-[#D4A373]" />
                      Professional Service Provider
                    </div>

                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <MapPin size={16} className="text-[#D4A373]" />
                      {professional.address || "Jeypore, Odisha"}
                    </div>
                  </div>

                  {/* View Profile */}
                  <div className="mt-5">
                    <Link
                      to={`/provider/${professional.id}`}
                      className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#641E32]/15 py-3 text-sm font-semibold text-[#641E32] transition hover:bg-[#FFF9F4]"
                    >
                      View Profile
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredProfessionals.length === 0 && (
          <div className="mt-16 rounded-2xl bg-white px-6 py-16 text-center shadow-sm">
            <Search size={40} className="mx-auto text-[#D4A373]" />

            <h3 className="mt-4 text-xl font-bold text-[#641E32]">
              No professionals found
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              No registered providers currently match your search.
            </p>

            <button
              onClick={() => {
                setService("");
                setSelectedFilter("All");
              }}
              className="mt-5 rounded-lg bg-[#641E32] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#4E1727]"
            >
              Show All Professionals
            </button>
          </div>
        )}

        {/* Notice */}
        <p className="mt-10 text-center text-xs text-gray-400">
          Service providers displayed here are registered in Find My Service.
        </p>
      </section>
    </div>
  );
}
