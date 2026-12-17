import { motion } from "framer-motion";
import {
  Heart,
  Target,
  Eye,
  ShieldCheck,
  Users,
  MapPin,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";

const values = [
  {
    icon: ShieldCheck,
    title: "Trust & Transparency",
    description:
      "We believe every service connection should begin with trust, transparency, and confidence.",
  },
  {
    icon: Users,
    title: "Community First",
    description:
      "We aim to connect local customers with skilled professionals from their own community.",
  },
  {
    icon: Heart,
    title: "Supporting Local Talent",
    description:
      "Our platform helps local professionals showcase their skills and discover new opportunities.",
  },
];

export default function About() {
  return (
    <div className="min-h-screen bg-[#FFF9F4] text-[#292329] overflow-hidden">

      {/* HERO */}
      <section className="relative px-6 py-24 md:py-32">
        <div className="absolute top-10 left-10 h-72 w-72 rounded-full bg-[#D4A373]/10 blur-[100px]" />
        <div className="absolute bottom-0 right-10 h-72 w-72 rounded-full bg-[#641E32]/5 blur-[100px]" />

        <div className="relative max-w-7xl mx-auto text-center">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 backdrop-blur-xl border border-black/5 shadow-sm mb-8"
          >
            <Sparkles size={16} className="text-[#D4A373]" />
            <span className="text-sm font-medium text-gray-700">
              Connecting Communities Through Services
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight leading-tight max-w-5xl mx-auto"
          >
            Making Local Services
            <span className="block text-[#641E32]">
              Simple, Accessible & Reliable.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-8 text-gray-600 text-base md:text-lg max-w-2xl mx-auto leading-relaxed"
          >
            Find My Service brings customers and skilled local professionals
            together in one convenient place. We make discovering the right
            service easier while helping local talent grow.
          </motion.p>

        </div>
      </section>

      {/* OUR STORY */}
      <section className="px-6 py-16 md:py-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <span className="text-sm font-semibold uppercase tracking-[3px] text-[#D4A373]">
              Our Story
            </span>

            <h2 className="text-3xl md:text-5xl font-bold leading-tight">
              A better way to find the right people for the right job.
            </h2>

            <p className="text-gray-600 leading-8">
              Finding a reliable electrician, plumber, carpenter, mechanic,
              or other service professional shouldn't be complicated.
              Customers often spend time searching, while skilled local
              professionals struggle to reach new customers.
            </p>

            <p className="text-gray-600 leading-8">
              Find My Service was created to bridge this gap. Our platform
              aims to make service discovery easier by bringing customers
              and local professionals together through a simple digital experience.
            </p>

            <div className="inline-flex items-center gap-2 text-sm text-gray-500">
              <MapPin size={18} className="text-[#D4A373]" />
              <span>Starting locally in Jeypore, Odisha</span>
            </div>
          </motion.div>

          {/* STORY CARD */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="rounded-[32px] bg-white/70 backdrop-blur-xl border border-white shadow-xl p-8 md:p-12">

              <div className="h-16 w-16 rounded-2xl bg-[#D4A373]/15 flex items-center justify-center mb-8">
                <Users size={30} className="text-[#641E32]" />
              </div>

              <h3 className="text-2xl font-bold mb-4">
                Built Around Local Connections
              </h3>

              <p className="text-gray-600 leading-7">
                We believe every skilled professional deserves an opportunity
                to grow, and every customer deserves a simpler way to find
                the services they need.
              </p>

              <div className="mt-8 pt-6 border-t border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="h-2.5 w-2.5 rounded-full bg-[#D4A373]" />
                  <span className="text-sm font-medium text-gray-700">
                    Connecting local talent with local needs
                  </span>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="px-6 py-16 md:py-24 bg-white/50">
        <div className="max-w-7xl mx-auto">

          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-sm font-semibold uppercase tracking-[3px] text-[#D4A373]">
              Our Purpose
            </span>

            <h2 className="text-3xl md:text-5xl font-bold mt-4">
              What drives us forward
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">

            {/* MISSION */}
            <motion.div
              whileHover={{ y: -5 }}
              className="rounded-3xl bg-white/80 backdrop-blur-xl border border-black/5 p-8 md:p-10 shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className="h-14 w-14 rounded-2xl bg-[#D4A373]/15 flex items-center justify-center mb-6">
                <Target size={26} className="text-[#641E32]" />
              </div>

              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>

              <p className="text-gray-600 leading-7">
                To simplify the way people discover local services while
                creating opportunities for skilled professionals to showcase
                their abilities, connect with customers, and grow their work.
              </p>
            </motion.div>

            {/* VISION */}
            <motion.div
              whileHover={{ y: -5 }}
              className="rounded-3xl bg-white/80 backdrop-blur-xl border border-black/5 p-8 md:p-10 shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className="h-14 w-14 rounded-2xl bg-[#D4A373]/15 flex items-center justify-center mb-6">
                <Eye size={26} className="text-[#641E32]" />
              </div>

              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>

              <p className="text-gray-600 leading-7">
                To build a trusted local service ecosystem where customers
                can easily find the help they need and professionals can
                build meaningful opportunities through their skills.
              </p>
            </motion.div>

          </div>
        </div>
      </section>

      {/* OUR VALUES */}
      <section className="px-6 py-16 md:py-24">
        <div className="max-w-7xl mx-auto">

          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-sm font-semibold uppercase tracking-[3px] text-[#D4A373]">
              Our Values
            </span>

            <h2 className="text-3xl md:text-5xl font-bold mt-4">
              What we stand for
            </h2>

            <p className="mt-5 text-gray-600">
              The principles behind every connection we aim to create.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  whileHover={{ y: -5 }}
                  className="rounded-3xl bg-white/60 backdrop-blur-xl border border-white p-8 shadow-sm hover:shadow-lg transition-all"
                >
                  <div className="h-14 w-14 rounded-2xl bg-[#D4A373]/15 flex items-center justify-center mb-6">
                    <Icon size={26} className="text-[#641E32]" />
                  </div>

                  <h3 className="text-xl font-bold mb-3">
                    {value.title}
                  </h3>

                  <p className="text-gray-600 leading-7">
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20">
        <div className="max-w-5xl mx-auto rounded-[32px] bg-white/70 backdrop-blur-2xl border border-white shadow-xl p-10 md:p-16 text-center">

          <h2 className="text-3xl md:text-5xl font-bold">
            Let's build stronger local connections.
          </h2>

          <p className="mt-6 text-gray-600 max-w-2xl mx-auto leading-7">
            Whether you need a service or have a skill to offer,
            Find My Service is here to help you connect.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">

            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-white/60 backdrop-blur-xl border border-black/10 text-black hover:bg-white/90 shadow-sm transition-all"
            >
              Explore Services
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/register"
              className="inline-flex items-center justify-center px-7 py-3 rounded-full bg-white/30 backdrop-blur-xl border border-white/60 text-black hover:bg-white/60 shadow-sm transition-all"
            >
              Join Our Platform
            </Link>

          </div>
        </div>
      </section>

    </div>
  );
}