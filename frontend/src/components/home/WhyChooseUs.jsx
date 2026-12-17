import { motion } from "framer-motion";
import {
  ShieldCheck,
  Clock,
  MapPin,
  Handshake,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Reviewed Professionals",
    description:
      "Provider profiles are reviewed before approval to help customers discover service professionals with greater confidence.",
    color: "#641E32",
    number: "01",
  },
  {
    icon: Clock,
    title: "Quick & Easy",
    description:
      "Find the service you need without wasting time searching through multiple sources.",
    color: "#D4A373",
    number: "02",
  },
  {
    icon: MapPin,
    title: "Local Services",
    description:
      "Discover service professionals available in your local area, starting with Jeypore.",
    color: "#641E32",
    number: "03",
  },
  {
    icon: Handshake,
    title: "Support Local Talent",
    description:
      "Help local skilled professionals and businesses reach more customers and grow.",
    color: "#D4A373",
    number: "04",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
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

export default function WhyChooseUs() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#FFF9F4] py-24 sm:py-28"
    >
      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-[#D4A373]/10 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-[#641E32]/5 blur-[120px]" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D4A373]/30 bg-white px-4 py-2 shadow-sm">
            <Sparkles size={14} className="text-[#D4A373]" />

            <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#641E32] sm:text-xs">
              Why Find My Service?
            </span>
          </div>

          <h2 className="text-4xl font-extrabold leading-[1.15] tracking-tight text-[#641E32] sm:text-5xl lg:text-6xl">
            Finding the Right
            <br className="hidden sm:block" />

            <span className="relative inline-block text-[#D4A373]">
              Professional Should
            </span>

            <br className="hidden sm:block" />

            Be Simple.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#746B70] sm:text-lg">
            We make discovering and contacting local service professionals
            easier while helping skilled people connect with more customers.
          </p>
        </motion.div>

        {/* BENEFIT CARDS */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <motion.div
                key={benefit.title}
                variants={cardVariants}
                whileHover={{
                  y: -8,
                  transition: { duration: 0.25 },
                }}
                className="group relative overflow-hidden rounded-[28px] border border-[#641E32]/[0.07] bg-white p-7 shadow-sm transition-all duration-300 hover:border-[#D4A373]/40 hover:shadow-[0_25px_60px_rgba(100,30,50,0.08)] sm:p-8"
              >
                {/* HOVER BACKGROUND */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#FFF9F4] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="relative z-10">

                  {/* CARD NUMBER */}
                  <div className="mb-6 flex items-center justify-between">
                    <span className="text-xs font-bold tracking-[1.5px] text-[#D4A373]">
                      {benefit.number}
                    </span>

                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-2xl transition-all duration-300 group-hover:scale-110 group-hover:rotate-3"
                      style={{
                        backgroundColor:
                          benefit.color === "#641E32"
                            ? "#641E32"
                            : "#FFF9F4",
                      }}
                    >
                      <Icon
                        size={23}
                        style={{
                          color:
                            benefit.color === "#641E32"
                              ? "#D4A373"
                              : "#641E32",
                        }}
                      />
                    </div>
                  </div>

                  {/* TITLE */}
                  <h3 className="text-xl font-bold tracking-tight text-[#641E32] sm:text-2xl">
                    {benefit.title}
                  </h3>

                  {/* DESCRIPTION */}
                  <p className="mt-4 text-sm leading-7 text-[#746B70]">
                    {benefit.description}
                  </p>

                  {/* ACCENT LINE */}
                  <div className="mt-7 h-[3px] w-10 rounded-full bg-[#D4A373] transition-all duration-500 group-hover:w-16" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* MISSION SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="relative mt-20 overflow-hidden rounded-[32px] bg-[#641E32] px-7 py-12 shadow-[0_30px_80px_rgba(100,30,50,0.15)] sm:px-12 sm:py-16 lg:px-16"
        >
          {/* MISSION BACKGROUND ELEMENTS */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full border border-white/5" />

          <div className="pointer-events-none absolute -right-10 -top-10 h-60 w-60 rounded-full border border-[#D4A373]/10" />

          <div className="pointer-events-none absolute -bottom-40 -left-20 h-80 w-80 rounded-full bg-[#D4A373]/10 blur-3xl" />

          <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1fr_auto]">

            {/* MISSION CONTENT */}
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D4A373]/20 bg-white/5 px-4 py-2">
                <Sparkles size={14} className="text-[#D4A373]" />

                <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#D4A373]">
                  Our Mission
                </span>
              </div>

              <h3 className="max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                Making everyday services
                <span className="text-[#D4A373]"> easier for everyone.</span>
              </h3>

              <p className="mt-5 max-w-2xl text-sm leading-8 text-white/70 sm:text-base">
                Nobody should struggle to find and contact a local service
                professional. We're bringing local services together in one place
                to make everyday life easier.
              </p>

              {/* BRAND MOTTO */}
              <div className="mt-8 inline-flex items-center gap-3 text-sm font-bold text-[#D4A373] sm:text-base">
                Find It. Connect. Get It Done.

                <ArrowRight size={18} />
              </div>
            </div>

            {/* MISSION DECORATIVE ELEMENT */}
            <motion.div
              animate={{
                y: [0, -8, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="hidden lg:flex"
            >
              <div className="flex h-40 w-40 items-center justify-center rounded-full border border-[#D4A373]/30 bg-white/5 backdrop-blur-xl">
                <div className="flex h-28 w-28 items-center justify-center rounded-full bg-[#D4A373]">
                  <Sparkles size={42} className="text-[#641E32]" />
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}