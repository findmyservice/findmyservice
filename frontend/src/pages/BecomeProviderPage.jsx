import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  Users,
  TrendingUp,
  UserPlus,
  Search,
  Handshake,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

const benefits = [
  {
    icon: Users,
    title: "Reach More Customers",
    description:
      "Make your services visible to people looking for skilled professionals in your local area.",
  },
  {
    icon: TrendingUp,
    title: "Grow Your Business",
    description:
      "Build your online presence and create opportunities to expand your work.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Showcase Your Skills",
    description:
      "Create a professional profile to display your services, experience, and expertise.",
  },
  {
    icon: Handshake,
    title: "Connect Directly",
    description:
      "Make it easier for customers to discover your profile and get in touch regarding their needs.",
  },
];

const registrationSteps = [
  {
    number: "01",
    title: "Create Your Account",
    description: "Register with your basic information to get started.",
  },
  {
    number: "02",
    title: "Complete Your Profile",
    description: "Add your skills, service categories, experience, and details.",
  },
  {
    number: "03",
    title: "Showcase Your Services",
    description: "Let customers know what work you do and what you offer.",
  },
  {
    number: "04",
    title: "Connect & Grow",
    description: "Build connections with customers searching for local services.",
  },
];

const serviceTypes = [
  "Electricians",
  "Plumbers",
  "Carpenters",
  "Painters",
  "Mechanics",
  "AC Technicians",
  "Cleaning Professionals",
  "Repair Technicians",
];

export default function BecomeProviderPage() {
  return (
    <div className="min-h-screen bg-[#FFF9F4] text-[#292329] overflow-hidden">

      {/* HERO */}
      <section className="relative px-6 py-24 md:py-32">
        <div className="absolute top-10 left-10 h-72 w-72 rounded-full bg-[#D4A373]/10 blur-[100px]" />
        <div className="absolute bottom-0 right-10 h-72 w-72 rounded-full bg-[#641E32]/5 blur-[100px]" />

        <div className="relative max-w-7xl mx-auto text-center">

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-xl border border-white shadow-sm mb-8"
          >
            <Sparkles size={16} className="text-[#D4A373]" />
            <span className="text-sm text-gray-700">
              Your skills deserve more opportunities
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight leading-tight max-w-5xl mx-auto"
          >
            Turn Your Skills Into
            <span className="block text-[#641E32]">
              New Opportunities.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto mt-7 text-gray-600 text-base md:text-lg leading-8"
          >
            Join Find My Service, showcase your expertise, and help local
            customers discover the services you provide.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row justify-center gap-4 mt-9"
          >
            <Link
              to="/register"
              className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 bg-white/50 backdrop-blur-xl border border-white text-black shadow-sm hover:bg-white/80 hover:shadow-lg transition-all"
            >
              Register as a Provider
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/how-it-works"
              className="inline-flex items-center justify-center rounded-full px-7 py-3.5 bg-white/30 backdrop-blur-xl border border-black/10 text-black hover:bg-white/60 transition-all"
            >
              Learn How It Works
            </Link>
          </motion.div>

        </div>
      </section>

      {/* BENEFITS */}
      <section className="px-6 py-16 md:py-24 bg-white/40">
        <div className="max-w-7xl mx-auto">

          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-sm uppercase tracking-[3px] font-semibold text-[#D4A373]">
              Why Join Us?
            </span>

            <h2 className="text-3xl md:text-5xl font-bold mt-4">
              More visibility. More connections. More possibilities.
            </h2>

            <p className="text-gray-600 mt-5 leading-7">
              Build your professional presence and help customers discover
              the skills and services you have to offer.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12 }}
                  whileHover={{ y: -6 }}
                  className="rounded-3xl bg-white/70 backdrop-blur-xl border border-white p-7 shadow-sm hover:shadow-xl transition-all"
                >
                  <div className="h-14 w-14 rounded-2xl bg-[#D4A373]/15 flex items-center justify-center mb-6">
                    <Icon size={25} className="text-[#641E32]" />
                  </div>

                  <h3 className="text-xl font-bold mb-3">
                    {benefit.title}
                  </h3>

                  <p className="text-gray-600 text-sm leading-7">
                    {benefit.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* SERVICES */}
      <section className="px-6 py-16 md:py-24">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">

          <div>
            <span className="text-sm uppercase tracking-[3px] font-semibold text-[#D4A373]">
              Who Can Join?
            </span>

            <h2 className="text-3xl md:text-5xl font-bold mt-4 leading-tight">
              Your profession.
              <br />
              Your expertise.
              <br />
              Your opportunity.
            </h2>

            <p className="text-gray-600 mt-6 leading-8">
              Whether you're an experienced professional or an independent
              service provider, you can create a presence for the services
              you offer.
            </p>

            <Link
              to="/register"
              className="inline-flex items-center gap-2 mt-7 text-black font-semibold hover:gap-3 transition-all"
            >
              Get Started <ArrowRight size={18} />
            </Link>
          </div>

          <div className="rounded-[32px] bg-white/70 backdrop-blur-2xl border border-white shadow-lg p-8 md:p-10">

            <h3 className="text-xl font-bold mb-7">
              Professionals across multiple categories
            </h3>

            <div className="grid grid-cols-2 gap-4">
              {serviceTypes.map((service) => (
                <div
                  key={service}
                  className="flex items-center gap-3 rounded-2xl bg-white/60 border border-black/5 p-4"
                >
                  <CheckCircle2
                    size={18}
                    className="text-[#D4A373] shrink-0"
                  />

                  <span className="text-sm font-medium text-gray-700">
                    {service}
                  </span>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* REGISTRATION PROCESS */}
      <section className="px-6 py-16 md:py-24 bg-white/40">
        <div className="max-w-7xl mx-auto">

          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-sm uppercase tracking-[3px] font-semibold text-[#D4A373]">
              Getting Started
            </span>

            <h2 className="text-3xl md:text-5xl font-bold mt-4">
              Start in four simple steps
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {registrationSteps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
                className="rounded-3xl bg-white/70 backdrop-blur-xl border border-white p-7 shadow-sm"
              >
                <span className="text-3xl font-bold text-[#D4A373]">
                  {step.number}
                </span>

                <h3 className="text-lg font-bold mt-5 mb-3">
                  {step.title}
                </h3>

                <p className="text-gray-600 text-sm leading-7">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* TRUST */}
      <section className="px-6 py-16 md:py-20">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-7 rounded-3xl bg-white/60 backdrop-blur-xl border border-white p-8 md:p-10">

          <div className="h-16 w-16 shrink-0 rounded-2xl bg-[#D4A373]/15 flex items-center justify-center">
            <ShieldCheck size={30} className="text-[#641E32]" />
          </div>

          <div>
            <h3 className="text-xl font-bold">
              Build your professional presence
            </h3>

            <p className="text-gray-600 mt-3 leading-7">
              Keep your profile information accurate, clearly describe
              the services you offer, and help customers understand
              your expertise.
            </p>
          </div>

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-6 pb-20">
        <div className="max-w-5xl mx-auto rounded-[32px] bg-white/70 backdrop-blur-2xl border border-white shadow-xl p-10 md:p-16 text-center">

          <h2 className="text-3xl md:text-5xl font-bold">
            Ready to showcase your skills?
          </h2>

          <p className="mt-5 text-gray-600 max-w-2xl mx-auto leading-7">
            Take the first step toward building your presence
            and connecting with local customers.
          </p>

          <Link
            to="/register"
            className="inline-flex items-center justify-center gap-2 mt-8 px-8 py-3.5 rounded-full bg-white/50 backdrop-blur-xl border border-white text-black shadow-sm hover:bg-white/90 hover:shadow-lg transition-all"
          >
            Join Find My Service
            <ArrowRight size={18} />
          </Link>

        </div>
      </section>

    </div>
  );
}