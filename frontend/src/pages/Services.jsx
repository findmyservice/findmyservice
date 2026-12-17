import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Zap,
  Droplets,
  Sparkles,
  Truck,
  Search,
  ArrowRight,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    id: 1,
    name: "Electrician",
    description:
      "Professional electrical repairs, wiring, installations and maintenance.",
    icon: Zap,
    color: "bg-amber-100/70 text-amber-700",
  },
  {
    id: 2,
    name: "Plumber",
    description:
      "Reliable plumbing services for leaks, pipes, taps and water systems.",
    icon: Droplets,
    color: "bg-blue-100/70 text-blue-700",
  },
  {
    id: 3,
    name: "Home Cleaning",
    description:
      "Keep your home clean, fresh and comfortable with local professionals.",
    icon: Sparkles,
    color: "bg-purple-100/70 text-purple-700",
  },
  {
    id: 4,
    name: "Transport",
    description:
      "Local transportation and goods movement services.",
    icon: Truck,
    color: "bg-green-100/70 text-green-700",
  },
];

export default function Services() {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const filteredServices = services.filter((service) =>
    service.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleFindService = (serviceName) => {
    navigate(`/search?service=${encodeURIComponent(serviceName)}`);
  };

  return (
    <div className="min-h-screen bg-[#FFF9F4] text-[#292329] overflow-hidden">

      {/* HERO */}
      <section className="relative px-6 py-20 md:py-28">
        <div className="absolute top-10 left-10 h-72 w-72 rounded-full bg-[#D4A373]/10 blur-[100px]" />
        <div className="absolute bottom-0 right-10 h-72 w-72 rounded-full bg-[#641E32]/5 blur-[100px]" />

        <div className="relative max-w-7xl mx-auto text-center">

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-xl border border-white shadow-sm mb-8"
          >
            <MapPin size={16} className="text-[#D4A373]" />
            <span className="text-sm text-gray-700">
              Serving Jeypore, Odisha
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight leading-tight max-w-5xl mx-auto"
          >
            Discover Services
            <span className="block text-[#641E32]">
              Made for Your Needs.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto mt-7 text-gray-600 text-base md:text-lg leading-8"
          >
            Explore local services, discover skilled professionals, and
            find the help you need — all in one place.
          </motion.p>

          {/* SEARCH */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="max-w-2xl mx-auto mt-10"
          >
            <div className="relative bg-white/50 backdrop-blur-2xl border border-white rounded-2xl shadow-lg shadow-black/5">

              <Search
                size={20}
                className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                placeholder="Search electrician, plumber, cleaning..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-transparent pl-14 pr-5 py-5 rounded-2xl outline-none text-gray-800 placeholder:text-gray-400 focus:ring-2 focus:ring-[#D4A373]/30"
              />

            </div>
          </motion.div>

        </div>
      </section>

      {/* SERVICES */}
      <section className="px-6 py-16 md:py-20">
        <div className="max-w-7xl mx-auto">

          {/* SECTION HEADER */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-5 mb-12">

            <div>
              <span className="text-sm uppercase tracking-[3px] font-semibold text-[#D4A373]">
                Explore Categories
              </span>

              <h2 className="text-3xl md:text-4xl font-bold mt-4">
                Find the service you need
              </h2>

              <p className="text-gray-500 mt-3">
                Browse our available service categories.
              </p>
            </div>

            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 backdrop-blur-xl border border-white text-sm text-gray-600">
              <MapPin size={16} className="text-[#D4A373]" />
              Jeypore, Odisha
            </div>

          </div>

          {/* SERVICE CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

            {filteredServices.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ y: -6 }}
                  className="group bg-white/60 backdrop-blur-xl border border-white rounded-3xl p-7 shadow-sm hover:shadow-xl hover:shadow-black/5 transition-all duration-300"
                >

                  {/* ICON */}
                  <div
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-7 ${service.color} transition-transform duration-300 group-hover:scale-105`}
                  >
                    <Icon size={28} />
                  </div>

                  {/* TITLE */}
                  <h3 className="text-xl font-bold mb-3">
                    {service.name}
                  </h3>

                  {/* DESCRIPTION */}
                  <p className="text-gray-500 text-sm leading-7 min-h-[84px]">
                    {service.description}
                  </p>

                  {/* BUTTON */}
                  <button
                    onClick={() => handleFindService(service.name)}
                    className="mt-7 w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/50 backdrop-blur-xl border border-black/10 text-black font-medium hover:bg-white/90 hover:shadow-md transition-all duration-300"
                  >
                    Find Professionals
                    <ArrowRight
                      size={17}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </button>

                </motion.div>
              );
            })}

          </div>

          {/* NO RESULTS */}
          {filteredServices.length === 0 && (
            <div className="text-center py-20 rounded-3xl bg-white/40 backdrop-blur-xl border border-white mt-6">

              <Search size={40} className="mx-auto text-gray-300 mb-4" />

              <h3 className="text-xl font-semibold text-gray-700">
                No services found
              </h3>

              <p className="text-gray-500 mt-2">
                Try searching for another service.
              </p>

              <button
                onClick={() => setSearchTerm("")}
                className="mt-5 px-5 py-2 rounded-full bg-white/60 border border-black/10 text-black hover:bg-white transition-all"
              >
                Clear Search
              </button>

            </div>
          )}

        </div>
      </section>

      {/* TRUST SECTION */}
      <section className="px-6 py-16 md:py-20">
        <div className="max-w-7xl mx-auto">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-[32px] bg-white/60 backdrop-blur-2xl border border-white shadow-sm p-8 md:p-12"
          >

            <div className="flex flex-col md:flex-row items-center gap-8">

              <div className="h-16 w-16 shrink-0 rounded-2xl bg-[#D4A373]/15 flex items-center justify-center">
                <ShieldCheck size={30} className="text-[#641E32]" />
              </div>

              <div className="flex-1 text-center md:text-left">
                <h2 className="text-2xl font-bold mb-3">
                  Local Services. Convenient Connections.
                </h2>

                <p className="text-gray-600 leading-7 max-w-2xl">
                  Find My Service makes discovering local professionals
                  easier by bringing service categories and professionals
                  together in one convenient place.
                </p>
              </div>

              <button
                onClick={() => navigate("/search")}
                className="px-7 py-3.5 rounded-full bg-white/50 backdrop-blur-xl border border-black/10 text-black font-medium hover:bg-white/90 hover:shadow-md transition-all whitespace-nowrap"
              >
                Explore Professionals
                <ArrowRight size={17} className="inline ml-2" />
              </button>

            </div>

          </motion.div>

        </div>
      </section>

    </div>
  );
}