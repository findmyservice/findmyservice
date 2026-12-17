import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  MapPin,
  ArrowRight,
  BriefcaseBusiness,
  Sparkles,
  UserRound,
  Loader2,
  Phone,
  RefreshCw,
} from "lucide-react";

import { supabase } from "../../services/supabase";

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

export default function FeaturedProfessionals() {
  const [professionals, setProfessionals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ==========================================
  // FETCH VERIFIED PROVIDERS
  // ==========================================

  const fetchProfessionals = async () => {
    setLoading(true);
    setError("");

    try {
      const { data, error } = await supabase
        .from("providers")
        .select(`
          id,
          full_name,
          service,
          phone,
          address,
          city,
          is_active,
          verification_status,
          created_at
        `)
        .eq("is_active", true)
        .eq("verification_status", "Verified")
        .ilike("city", "%Jeypore%")
        .order("created_at", { ascending: false })
        .limit(6);

      if (error) {
        throw error;
      }

      setProfessionals(data || []);

      console.log("Featured professionals fetched:", data);
    } catch (err) {
      console.error("Featured professionals error:", err);

      setError(
        err.message ||
          "Unable to load professionals right now. Please try again later."
      );

      setProfessionals([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let mounted = true;

    const loadProfessionals = async () => {
      setLoading(true);
      setError("");

      try {
        const { data, error } = await supabase
          .from("providers")
          .select(`
            id,
            full_name,
            service,
            phone,
            address,
            city,
            is_active,
            verification_status,
            created_at
          `)
          .eq("is_active", true)
          .eq("verification_status", "Verified")
          .ilike("city", "%Jeypore%")
          .order("created_at", { ascending: false })
          .limit(6);

        if (error) throw error;

        if (mounted) {
          setProfessionals(data || []);
        }
      } catch (err) {
        console.error("Featured professionals error:", err);

        if (mounted) {
          setError(
            err.message ||
              "Unable to load professionals right now. Please try again later."
          );

          setProfessionals([]);
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    loadProfessionals();

    return () => {
      mounted = false;
    };
  }, []);

  // ==========================================
  // FORMAT LOCATION
  // ==========================================

  const getLocation = (professional) => {
    return [professional.address, professional.city]
      .filter(Boolean)
      .join(", ");
  };

  // ==========================================
  // FORMAT PHONE
  // ==========================================

  const getPhone = (phone) => {
    return phone?.trim() || null;
  };

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <section
      id="professionals"
      className="relative overflow-hidden bg-[#FFF9F4] py-24 sm:py-28"
    >
      {/* BACKGROUND DECORATION */}

      <div className="pointer-events-none absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-[#D4A373]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

        {/* SECTION HEADER */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D4A373]/30 bg-white px-4 py-2">
              <Sparkles size={14} className="text-[#D4A373]" />

              <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#641E32]">
                Local Professionals
              </span>
            </div>

            <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-[#641E32] sm:text-5xl lg:text-6xl">
              Meet the People
              <br />

              <span className="text-[#D4A373]">
                Behind the Services.
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-base leading-8 text-[#746B70] sm:text-lg">
              Discover skilled local professionals ready to help
              with your everyday needs in Jeypore.
            </p>
          </div>

          <Link
            to="/search"
            className="group inline-flex w-fit items-center gap-2 text-sm font-bold text-[#641E32] transition-colors hover:text-[#D4A373]"
          >
            Explore Services

            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </motion.div>

        {/* LOADING STATE */}

        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2
              size={36}
              className="animate-spin text-[#641E32]"
            />

            <p className="mt-4 text-sm text-[#746B70]">
              Loading local professionals...
            </p>
          </div>
        )}

        {/* ERROR STATE */}

        {!loading && error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
            <p className="font-semibold text-red-700">
              {error}
            </p>

            <button
              type="button"
              onClick={fetchProfessionals}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#641E32] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#4E1727]"
            >
              <RefreshCw size={16} />
              Try Again
            </button>
          </div>
        )}

        {/* PROVIDER CARDS */}

        {!loading && !error && professionals.length > 0 && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {professionals.map((professional, index) => {
              const name = professional.full_name || "Provider";

              const location = getLocation(professional);

              const phone = getPhone(professional.phone);

              return (
                <motion.div
                  key={professional.id}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ delay: index * 0.15 }}
                  whileHover={{ y: -8 }}
                  className="group overflow-hidden rounded-[30px] border border-[#641E32]/[0.07] bg-white shadow-sm transition-all duration-300 hover:border-[#D4A373]/40 hover:shadow-[0_30px_70px_rgba(100,30,50,0.10)]"
                >
                  {/* PROVIDER AVATAR */}

                  <div className="relative flex h-[290px] items-center justify-center overflow-hidden bg-gradient-to-br from-[#641E32] to-[#29121B]">
                    <div className="flex h-32 w-32 items-center justify-center rounded-full border border-white/20 bg-white/10 text-5xl font-bold text-white shadow-xl backdrop-blur">
                      {name.charAt(0).toUpperCase()}
                    </div>

                    {/* ACTIVE STATUS */}

                    {professional.is_active && (
                      <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/90 px-3.5 py-2 shadow-sm">
                        <span className="h-2 w-2 rounded-full bg-green-500" />

                        <span className="text-[11px] font-bold text-green-700">
                          Active
                        </span>
                      </div>
                    )}

                    {/* SERVICE CATEGORY */}

                    {professional.service && (
                      <div className="absolute bottom-5 left-5">
                        <span className="rounded-full bg-[#641E32] px-4 py-2 text-xs font-bold text-white shadow-lg">
                          {professional.service}
                        </span>
                      </div>
                    )}

                    <div className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/15 text-white backdrop-blur-md">
                      <ArrowRight size={17} />
                    </div>
                  </div>

                  {/* PROVIDER DETAILS */}

                  <div className="p-6 sm:p-7">

                    {/* NAME */}

                    <h3 className="break-words text-xl font-extrabold tracking-tight text-[#641E32] transition-colors group-hover:text-[#D4A373] sm:text-2xl">
                      {name}
                    </h3>

                    {/* SERVICE */}

                    {professional.service && (
                      <div className="mt-5 flex items-center gap-2.5 text-sm text-[#746B70]">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFF9F4] text-[#D4A373]">
                          <BriefcaseBusiness size={17} />
                        </div>

                        <span className="font-medium">
                          {professional.service}
                        </span>
                      </div>
                    )}

                    {/* LOCATION */}

                    {location && (
                      <div className="mt-3 flex items-center gap-2.5 text-sm text-[#746B70]">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFF9F4] text-[#D4A373]">
                          <MapPin size={17} />
                        </div>

                        <span className="break-words font-medium">
                          {location}
                        </span>
                      </div>
                    )}

                    {/* PHONE */}

                    {phone && (
                      <div className="mt-3 flex items-center gap-2.5 text-sm text-[#746B70]">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFF9F4] text-[#D4A373]">
                          <Phone size={17} />
                        </div>

                        <a
                          href={`tel:${phone}`}
                          className="font-medium transition hover:text-[#D4A373]"
                        >
                          {phone}
                        </a>
                      </div>
                    )}

                    {/* PROFILE BUTTON */}

                    <div className="mt-6 border-t border-[#641E32]/5 pt-5">
                      <Link
                        to={`/provider/${professional.id}`}
                        className="group/button flex w-full items-center justify-center gap-2 rounded-2xl bg-[#641E32] px-5 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:bg-[#4E1727] hover:shadow-lg"
                      >
                        View Profile

                        <ArrowRight
                          size={17}
                          className="transition-transform duration-300 group-hover/button:translate-x-1"
                        />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* EMPTY STATE */}

        {!loading && !error && professionals.length === 0 && (
          <div className="rounded-3xl bg-white px-6 py-16 text-center shadow-sm">
            <UserRound
              size={42}
              className="mx-auto text-[#D4A373]"
            />

            <h3 className="mt-5 text-xl font-bold text-[#641E32]">
              No verified professionals found
            </h3>

            <p className="mt-2 text-sm text-[#746B70]">
              Approved service professionals will appear here.
            </p>

            <Link
              to="/become-provider"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#641E32] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#4E1727]"
            >
              Join as a Provider
              <ArrowRight size={16} />
            </Link>
          </div>
        )}

        {/* PROVIDER CTA */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 rounded-[30px] border border-[#D4A373]/20 bg-white p-8 text-center shadow-sm sm:p-12"
        >
          <h3 className="text-2xl font-extrabold text-[#641E32] sm:text-3xl">
            Your Skills Deserve More Customers.
          </h3>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#746B70] sm:text-base">
            Are you a skilled professional? Join Find My Service
            and help more people discover your services in your
            local area.
          </p>

          <Link
            to="/become-provider"
            className="group mt-7 inline-flex items-center gap-2 rounded-full bg-[#641E32] px-7 py-4 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#4E1727]"
          >
            Join as a Service Provider

            <ArrowRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}