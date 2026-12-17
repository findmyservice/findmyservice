import { motion } from "framer-motion";
import {
  Zap,
  Droplets,
  Hammer,
  Paintbrush,
  Wrench,
  Snowflake,
  Sparkles,
  Settings,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    name: "Electrician",
    description: "Reliable electrical repairs, installations, and maintenance.",
    icon: Zap,
    color: "#D4A373",
  },
  {
    name: "Plumber",
    description: "Solutions for leaks, pipes, fittings, and water systems.",
    icon: Droplets,
    color: "#641E32",
  },
  {
    name: "Carpenter",
    description: "Furniture repairs, woodwork, and custom craftsmanship.",
    icon: Hammer,
    color: "#D4A373",
  },
  {
    name: "Painter",
    description: "Refresh your space with professional painting services.",
    icon: Paintbrush,
    color: "#641E32",
  },
  {
    name: "Mechanic",
    description: "Vehicle maintenance, repairs, and mechanical assistance.",
    icon: Wrench,
    color: "#D4A373",
  },
  {
    name: "AC Technician",
    description: "AC installation, servicing, and cooling solutions.",
    icon: Snowflake,
    color: "#641E32",
  },
  {
    name: "Home Cleaning",
    description: "Make your home cleaner, fresher, and more comfortable.",
    icon: Sparkles,
    color: "#D4A373",
  },
  {
    name: "Appliance Repair",
    description: "Repair and maintenance for your household appliances.",
    icon: Settings,
    color: "#641E32",
  },
  {
    name: "More Services",
    description: "Explore more professionals for your everyday needs.",
    icon: ArrowUpRight,
    color: "#D4A373",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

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

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-white py-16 sm:py-20"
    >
      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -right-40 top-0 h-[400px] w-[400px] rounded-full bg-[#D4A373]/5 blur-[100px]" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D4A373]/25 bg-[#FFF9F4] px-4 py-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D4A373]" />

            <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#641E32] sm:text-xs">
              Explore Our Services
            </span>
          </div>

          <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-[#641E32] sm:text-3xl lg:text-4xl">
            Everything You Need.
            <br className="hidden sm:block" />
            <span className="text-[#D4A373]">One Place.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#746B70] sm:text-base">
            From quick fixes to everyday essentials, connect with skilled
            professionals who are ready to help make life easier.
          </p>
        </motion.div>

        {/* SERVICES GRID */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.name}
                variants={cardVariants}
                whileHover={{
                  y: -8,
                  transition: { duration: 0.25 },
                }}
                className="group relative overflow-hidden rounded-[28px] border border-[#641E32]/[0.07] bg-white p-7 transition-all duration-300 hover:border-[#D4A373]/40 hover:shadow-[0_25px_70px_rgba(100,30,50,0.09)] sm:p-8"
              >
                {/* HOVER BACKGROUND */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#FFF9F4] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="relative z-10">

                  {/* ICON */}
                  <motion.div
                    whileHover={{ rotate: -5, scale: 1.08 }}
                    transition={{ duration: 0.3 }}
                    className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl"
                    style={{
                      backgroundColor: `${service.color}12`,
                      color: service.color,
                    }}
                  >
                    <Icon size={25} strokeWidth={1.8} />
                  </motion.div>

                  {/* CATEGORY NUMBER */}
                  <div className="mb-3 text-[10px] font-bold tracking-[1.5px] text-[#D4A373]/80">
                    SERVICE {String(index + 1).padStart(2, "0")}
                  </div>

                  {/* TITLE */}
                  <h3 className="text-lg font-bold tracking-tight text-[#641E32] transition-colors duration-300 group-hover:text-[#4E1727] sm:text-xl">
                    {service.name}
                  </h3>

                  {/* DESCRIPTION */}
                  <p className="mt-3 min-h-[52px] text-sm leading-7 text-[#746B70]">
                    {service.description}
                  </p>

                  {/* BOTTOM ARROW */}
                  <div className="mt-7 flex items-center justify-between border-t border-[#641E32]/5 pt-5">
                    <span className="text-xs font-semibold text-[#641E32]">
                      Explore service
                    </span>

                    <motion.div
                      whileHover={{ rotate: 45 }}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#641E32]/10 bg-white text-[#641E32] transition-colors duration-300 group-hover:border-[#641E32] group-hover:bg-[#641E32] group-hover:text-white"
                    >
                      <ArrowUpRight size={17} />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* BOTTOM CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-14 text-center"
        >
          <p className="mb-4 text-sm text-[#746B70]">
            Looking for something else?
          </p>

          <a
            href="/services"
            className="group inline-flex items-center gap-2 rounded-full border border-[#641E32]/10 bg-[#FFF9F4] px-6 py-3.5 text-sm font-bold text-[#641E32] transition-all duration-300 hover:border-[#641E32] hover:bg-[#641E32] hover:text-white"
          >
            Explore All Services

            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}