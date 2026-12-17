import { motion } from "framer-motion";
import {
  Search,
  Users,
  Phone,
  CheckCircle2,
  UserPlus,
  BriefcaseBusiness,
  UserCheck,
  TrendingUp,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";

const customerSteps = [
  {
    number: "01",
    icon: Search,
    title: "Find a Service",
    description:
      "Search for the service you need, from electricians and plumbers to cleaning and repair professionals.",
  },
  {
    number: "02",
    icon: Users,
    title: "Explore Professionals",
    description:
      "Discover local service providers and explore their profiles, services, and available information.",
  },
  {
    number: "03",
    icon: Phone,
    title: "Connect Directly",
    description:
      "Find the right professional and connect with them to discuss your service requirements.",
  },
  {
    number: "04",
    icon: CheckCircle2,
    title: "Get Your Work Done",
    description:
      "Coordinate with your chosen professional and get the service you need.",
  },
];

const providerSteps = [
  {
    number: "01",
    icon: UserPlus,
    title: "Create Your Account",
    description:
      "Register on Find My Service and begin building your professional presence.",
  },
  {
    number: "02",
    icon: BriefcaseBusiness,
    title: "Showcase Your Skills",
    description:
      "Add your service categories, experience, profile details, and the work you offer.",
  },
  {
    number: "03",
    icon: UserCheck,
    title: "Connect with Customers",
    description:
      "Make it easier for local customers searching for your services to discover you.",
  },
  {
    number: "04",
    icon: TrendingUp,
    title: "Grow Your Work",
    description:
      "Build your presence, expand your connections, and create new opportunities.",
  },
];

function ProcessSection({ title, subtitle, steps, provider = false }) {
  return (
    <section className="py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-6">

        <div className="max-w-3xl mb-14">
          <span className="text-sm uppercase tracking-[3px] text-[#D4A373] font-semibold">
            {provider ? "For Professionals" : "For Customers"}
          </span>

          <h2 className="text-3xl md:text-4xl font-bold mt-4">
            {title}
          </h2>

          <p className="text-gray-600 mt-5 leading-7">
            {subtitle}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12, duration: 0.5 }}
                whileHover={{ y: -6 }}
                className="relative bg-white/60 backdrop-blur-xl border border-white rounded-3xl p-7 shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-7">
                  <span className="text-sm font-semibold text-gray-400">
                    STEP {step.number}
                  </span>

                  <div className="h-12 w-12 rounded-2xl bg-[#D4A373]/15 flex items-center justify-center">
                    <Icon size={23} className="text-[#641E32]" />
                  </div>
                </div>

                <h3 className="text-xl font-bold mb-3">
                  {step.title}
                </h3>

                <p className="text-gray-600 text-sm leading-7">
                  {step.description}
                </p>

                {index !== steps.length - 1 && (
                  <div className="hidden xl:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 h-8 w-8 rounded-full bg-white border border-gray-100 items-center justify-center shadow-sm">
                    <ArrowRight size={15} className="text-gray-400" />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function HowItWorks() {
  return (
    <div className="min-h-screen bg-[#FFF9F4] text-[#292329]">

      {/* HERO */}
      <section className="relative px-6 py-24 md:py-32 overflow-hidden">
        <div className="absolute top-10 left-10 h-72 w-72 bg-[#D4A373]/10 blur-[100px] rounded-full" />
        <div className="absolute bottom-0 right-10 h-72 w-72 bg-[#641E32]/5 blur-[100px] rounded-full" />

        <div className="relative max-w-7xl mx-auto text-center">

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 bg-white/60 backdrop-blur-xl border border-white shadow-sm mb-8"
          >
            <Sparkles size={16} className="text-[#D4A373]" />
            <span className="text-sm text-gray-700">
              A simple way to get things done
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight max-w-5xl mx-auto leading-tight"
          >
            Simple Steps.
            <span className="block text-[#641E32]">
              Meaningful Connections.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto mt-7 text-gray-600 text-base md:text-lg leading-8"
          >
            Whether you're looking for a professional or offering your skills,
            Find My Service makes the process simple and convenient.
          </motion.p>

        </div>
      </section>

      {/* CUSTOMER PROCESS */}
      <ProcessSection
        title="Find the service you need"
        subtitle="Getting connected with a local professional is designed to be simple and straightforward."
        steps={customerSteps}
    />

      {/* PROVIDER PROCESS */}
      <div className="bg-white/40">
        <ProcessSection
          provider
          title="Turn your skills into opportunities"
          subtitle="Join our platform, showcase your services, and make it easier for local customers to discover your work."
          steps={providerSteps}
        />
      </div>

      {/* CTA */}
      <section className="px-6 py-20">
        <div className="max-w-5xl mx-auto bg-white/70 backdrop-blur-2xl border border-white rounded-[32px] shadow-xl p-10 md:p-16 text-center">

          <h2 className="text-3xl md:text-5xl font-bold">
            Ready to get started?
          </h2>

          <p className="mt-5 max-w-xl mx-auto text-gray-600 leading-7">
            Find the help you need or join our community of local service professionals.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">

            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 bg-white/50 backdrop-blur-xl border border-black/10 text-black hover:bg-white/90 transition-all"
            >
              Explore Services
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/register"
              className="inline-flex items-center justify-center rounded-full px-7 py-3 bg-white/30 backdrop-blur-xl border border-white text-black hover:bg-white/60 transition-all"
            >
              Join as a Professional
            </Link>

          </div>
        </div>
      </section>

    </div>
  );
}