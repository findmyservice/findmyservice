import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Search,
  MapPin,
  ArrowRight,
  ShieldCheck,
  Zap,
  Headset,
  CheckCircle2,
  Wrench,
  Paintbrush,
  Hammer,
} from "lucide-react";

const popularServices = [
  { name: "Electrician", icon: Zap },
  { name: "Plumber", icon: Wrench },
  { name: "Carpenter", icon: Hammer },
  { name: "Painter", icon: Paintbrush },
];

export default function Hero() {
  const [service, setService] = useState("");
  const navigate = useNavigate();

  // Service Search
  const handleSearch = (selectedService = service) => {
    if (!selectedService.trim()) {
      return;
    }

    const params = new URLSearchParams({
      service: selectedService.trim(),
      location: "Jeypore",
    });

    navigate(`/search?${params.toString()}`);
  };

  return (
    <section className="relative overflow-hidden bg-[#FFF9F4]">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-20 h-[400px] w-[400px] rounded-full bg-[#D4A373]/15 blur-[120px]" />

        <div className="absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-[#641E32]/5 blur-[130px]" />

        <div className="absolute bottom-0 left-0 h-40 w-40 rounded-full bg-[#D4A373]/10 blur-[80px]" />
      </div>

      <div className="relative mx-auto grid max-w-[1440px] items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:min-h-[570px] lg:grid-cols-[1.05fr_0.95fr] lg:gap-6 lg:px-12 lg:py-12">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10"
        >

          {/* Location Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D4A373]/30 bg-[#FFF1DF] px-4 py-2">
            <MapPin size={15} className="fill-[#641E32] text-[#641E32]" />

            <span className="text-xs font-bold text-[#641E32] sm:text-sm">
              Serving Jeypore, Odisha
            </span>
          </div>

          {/* Heading */}
          <h1 className="max-w-[650px] text-[36px] font-extrabold leading-[1.12] tracking-tight text-[#292329] sm:text-5xl lg:text-[54px] xl:text-[62px]">

            Find the Right

            <span className="block text-[#641E32]">
              Service Professional
            </span>

            Near You.

          </h1>

          {/* Description */}
          <p className="mt-5 max-w-lg text-sm leading-7 text-[#746B70] sm:text-base">
            From home repairs to everyday needs, discover local
            professionals in Jeypore you can connect with and trust.
          </p>

          {/* Search Box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-7 max-w-[650px] rounded-2xl border border-[#641E32]/10 bg-white p-2 shadow-[0_12px_40px_rgba(100,30,50,0.10)] sm:rounded-xl"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">

              {/* Input */}
              <div className="flex min-w-0 flex-1 items-center gap-3 px-3 py-2">

                <Search
                  size={21}
                  className="shrink-0 text-[#641E32]"
                />

                <input
                  id="hero-service-search"
                  type="text"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleSearch();
                    }
                  }}
                  placeholder="Search for a service (e.g. Electrician, Plumber...)"
                  className="w-full min-w-0 border-none bg-transparent py-2 text-sm text-[#292329] outline-none placeholder:text-[#746B70]/70"
                />

              </div>

              {/* Search Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleSearch()}
                className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#641E32] px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#4E1727]"
              >
                Find Services
                <ArrowRight size={17} />
              </motion.button>

            </div>
          </motion.div>

          {/* Popular Searches */}
          <div className="mt-6">

            <p className="mb-3 text-xs font-semibold text-[#746B70]">
              Popular searches
            </p>

            <div className="flex flex-wrap gap-2">

              {popularServices.map(({ name, icon: Icon }) => (
                <motion.button
                  key={name}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => handleSearch(name)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#641E32]/10 bg-white px-3.5 py-2 text-xs font-semibold text-[#641E32] shadow-sm transition hover:border-[#D4A373] hover:bg-[#FFF1DF]"
                >
                  <Icon size={14} className="text-[#D4A373]" />
                  {name}
                </motion.button>
              ))}

            </div>
          </div>

          {/* Trust Indicators */}
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">

            <div className="flex items-center gap-2">
              <ShieldCheck size={23} className="text-[#9A602A]" />

              <span className="text-xs font-bold text-[#292329]">
                Trusted Professionals
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Zap size={22} className="fill-[#D4A373] text-[#D4A373]" />

              <span className="text-xs font-bold text-[#292329]">
                Quick & Easy
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Headset size={22} className="text-[#9A602A]" />

              <span className="text-xs font-bold text-[#292329]">
                Local Support
              </span>
            </div>

          </div>

        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto w-full max-w-[580px] lg:ml-auto"
        >

          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[35px] sm:aspect-[5/4] lg:aspect-[4/4.2] lg:rounded-[45%_8%_8%_45%]">

            {/* Decorative Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#D4A373]/30 to-[#641E32]/20" />

            {/* Professional Image */}
            <img
              src="/hero-professional.png"
              alt="Local service professional in Jeypore"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />

            {/* Image Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#29121B]/35 via-transparent to-transparent" />

            {/* Floating Trust Card */}
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute bottom-5 right-4 flex items-center gap-3 rounded-2xl border border-white/70 bg-white/95 p-3 shadow-xl backdrop-blur-md sm:bottom-8 sm:right-5 sm:p-4"
            >

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#641E32] text-white">
                <CheckCircle2 size={22} />
              </div>

              <div>
                <p className="text-xs font-extrabold text-[#292329] sm:text-sm">
                  Find Local Experts
                </p>

                <p className="mt-1 text-[10px] font-medium text-[#746B70] sm:text-xs">
                  Services available in Jeypore
                </p>
              </div>

            </motion.div>

          </div>

          {/* Decorative Shape */}
          <div className="pointer-events-none absolute -bottom-6 -left-5 -z-10 h-32 w-32 rounded-full bg-[#D4A373]/20 blur-2xl" />

          <div className="pointer-events-none absolute -right-5 -top-5 -z-10 h-32 w-32 rounded-full bg-[#641E32]/10 blur-2xl" />

        </motion.div>

      </div>

    </section>
  );
}