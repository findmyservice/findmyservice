import { motion } from "framer-motion";
import {
  Search,
  Users,
  LockKeyhole,
  Phone,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Search for a Service",
    description:
      "Choose the service you need, whether it's an electrician, plumber, mechanic, or any other professional.",
    icon: Search,
  },
  {
    number: "02",
    title: "Find Local Professionals",
    description:
      "Explore service professionals available in your area and find the right person for your work.",
    icon: Users,
  },
  {
    number: "03",
    title: "Login to View Contact",
    description:
      "Create an account or log in securely to access the professional's contact information.",
    icon: LockKeyhole,
  },
  {
    number: "04",
    title: "Call the Professional",
    description:
      "Contact the service provider directly and discuss your requirements, pricing, and timing.",
    icon: Phone,
  },
  {
    number: "05",
    title: "Get Your Work Done",
    description:
      "Connect with the right professional and get your work completed without unnecessary hassle.",
    icon: CheckCircle2,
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

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-white py-24 sm:py-28"
    >
      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-[#FFF9F4] blur-[100px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-[#D4A373]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D4A373]/30 bg-[#FFF9F4] px-4 py-2">
            <Sparkles size={14} className="text-[#D4A373]" />

            <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#641E32] sm:text-xs">
              Simple & Convenient
            </span>
          </div>

          <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-[#641E32] sm:text-5xl lg:text-6xl">
            A Better Way to
            <br />

            <span className="text-[#D4A373]">Get Things Done.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#746B70] sm:text-lg">
            Finding the right service professional shouldn't be complicated.
            Follow five simple steps and connect with the right person.
          </p>
        </motion.div>

        {/* STEPS */}
        <div className="relative">

          {/* DESKTOP CONNECTING LINE */}
          <div className="absolute left-[10%] right-[10%] top-[38px] hidden h-[2px] bg-[#D4A373]/20 lg:block" />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5"
          >
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.number}
                  variants={cardVariants}
                  whileHover={{
                    y: -8,
                    transition: { duration: 0.25 },
                  }}
                  className="group relative"
                >
                  {/* STEP INDICATOR */}
                  <div className="relative z-10 mb-6 flex items-center justify-between lg:justify-center">
                    <span className="text-xs font-bold tracking-[2px] text-[#D4A373] lg:hidden">
                      STEP {step.number}
                    </span>

                    <motion.div
                      whileHover={{ rotate: 8, scale: 1.1 }}
                      className="flex h-[76px] w-[76px] items-center justify-center rounded-[24px] border-[6px] border-white bg-[#641E32] text-[#D4A373] shadow-[0_10px_35px_rgba(100,30,50,0.12)] transition-colors duration-300 group-hover:bg-[#4E1727]"
                    >
                      <Icon size={28} strokeWidth={1.8} />
                    </motion.div>
                  </div>

                  {/* CARD */}
                  <div className="relative h-full overflow-hidden rounded-[26px] border border-[#641E32]/[0.07] bg-[#FFF9F4] p-6 transition-all duration-300 group-hover:border-[#D4A373]/40 group-hover:shadow-[0_25px_60px_rgba(100,30,50,0.08)] sm:p-7">

                    {/* HOVER BACKGROUND */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/80 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                    <div className="relative z-10">

                      {/* NUMBER */}
                      <div className="mb-4 text-4xl font-extrabold tracking-tight text-[#D4A373]/35">
                        {step.number}
                      </div>

                      {/* TITLE */}
                      <h3 className="min-h-[56px] text-lg font-bold leading-snug text-[#641E32] sm:text-xl">
                        {step.title}
                      </h3>

                      {/* DESCRIPTION */}
                      <p className="mt-4 text-sm leading-7 text-[#746B70]">
                        {step.description}
                      </p>

                      {/* BOTTOM */}
                      <div className="mt-7 flex items-center justify-between border-t border-[#641E32]/5 pt-5">
                        <span className="text-[11px] font-semibold text-[#D4A373]">
                          Your journey
                        </span>

                        <motion.div
                          whileHover={{ x: 4 }}
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#641E32]"
                        >
                          <ArrowRight size={15} />
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* BOTTOM MESSAGE */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16"
        >
          <div className="relative overflow-hidden rounded-[28px] bg-[#641E32] px-7 py-8 text-center sm:px-12 sm:py-10">

            {/* DECORATION */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full border border-white/5" />

            <div className="relative z-10">
              <p className="text-base font-medium leading-8 text-white/75 sm:text-lg">
                No complicated booking process.
              </p>

              <h3 className="mt-2 text-xl font-extrabold text-white sm:text-2xl">
                Just search, connect, and{" "}
                <span className="text-[#D4A373]">get it done.</span>
              </h3>

              <div className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[1.5px] text-[#D4A373]">
                Simple. Local. Convenient.
                <ArrowRight size={16} />
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}