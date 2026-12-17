import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  ArrowRight,
  Clock,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Contact() {
  const contactItems = [
    {
      icon: MapPin,
      title: "Our Location",
      detail: "Jeypore, Odisha, India",
      subtitle: "Serving our local community",
    },
    {
      icon: Phone,
      title: "Phone Support",
      detail: "Contact our support team",
      subtitle: "We are happy to assist you",
    },
    {
      icon: Mail,
      title: "Email Support",
      detail: "Send us your questions",
      subtitle: "For support and inquiries",
    },
    {
      icon: Clock,
      title: "Working Hours",
      detail: "Monday – Saturday",
      subtitle: "Business hours",
    },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#FFF9F4]">

      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-[#D4A373]/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 top-[40%] h-[450px] w-[450px] rounded-full bg-[#641E32]/5 blur-[120px]" />

      {/* HERO */}
      <section className="relative px-5 pb-16 pt-24 sm:pb-20 sm:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-4xl text-center"
        >
          {/* LABEL */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D4A373]/25 bg-white/70 px-4 py-2 backdrop-blur-xl">
            <MessageCircle size={14} className="text-[#D4A373]" />

            <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#746B70]">
              We're Here to Help
            </span>
          </div>

          {/* HEADING */}
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-[#292329] sm:text-5xl lg:text-6xl">
            Let's Start a
            <br />
            <span className="text-[#D4A373]">Conversation.</span>
          </h1>

          {/* DESCRIPTION */}
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-[#746B70] sm:text-base sm:leading-8">
            Have a question, need assistance, or want to know more about Find My
            Service? We're always happy to hear from you.
          </p>
        </motion.div>
      </section>

      {/* CONTACT INFORMATION */}
      <section className="relative px-5 pb-16 sm:pb-20">
        <div className="mx-auto max-w-7xl">

          {/* SECTION HEADER */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="text-2xl font-extrabold tracking-tight text-[#292329] sm:text-3xl">
              Contact Information
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#746B70] sm:text-base">
              Everything you need to connect with us.
            </p>
          </motion.div>

          {/* CONTACT CARDS */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {contactItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  whileHover={{ y: -6 }}
                  className="group rounded-[28px] border border-white/80 bg-white/65 p-7 shadow-[0_8px_30px_rgba(41,35,41,0.03)] backdrop-blur-xl transition-all duration-300 hover:border-[#D4A373]/30 hover:bg-white hover:shadow-[0_20px_50px_rgba(41,35,41,0.06)]"
                >
                  {/* ICON */}
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D4A373]/20 bg-[#D4A373]/10 transition-all duration-300 group-hover:bg-[#D4A373]/20">
                    <Icon
                      size={23}
                      className="text-[#D4A373] transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>

                  {/* TITLE */}
                  <h3 className="mt-6 text-base font-bold text-[#292329]">
                    {item.title}
                  </h3>

                  {/* DETAIL */}
                  <p className="mt-2 text-sm font-semibold leading-6 text-[#641E32]">
                    {item.detail}
                  </p>

                  {/* SUBTITLE */}
                  <p className="mt-2 text-xs leading-6 text-[#746B70]">
                    {item.subtitle}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="relative px-5 pb-20 sm:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative mx-auto max-w-5xl overflow-hidden rounded-[32px] border border-[#D4A373]/20 bg-white/65 px-7 py-12 text-center shadow-[0_10px_40px_rgba(41,35,41,0.04)] backdrop-blur-xl sm:px-12 sm:py-16"
        >
          {/* DECORATION */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#D4A373]/10 blur-[80px]" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#641E32]/5 blur-[80px]" />

          <div className="relative">
            {/* ICON */}
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#D4A373]/20 bg-[#D4A373]/10">
              <MessageCircle size={27} className="text-[#D4A373]" />
            </div>

            {/* HEADING */}
            <h2 className="mt-6 text-2xl font-extrabold tracking-tight text-[#292329] sm:text-3xl">
              Looking for the Right Professional?
            </h2>

            {/* DESCRIPTION */}
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#746B70] sm:text-base sm:leading-8">
              Discover trusted local services, explore professionals, and find
              the right person to get your work done.
            </p>

            {/* CTA */}
            <Link
              to="/services"
              className="group mt-8 inline-flex items-center gap-2 rounded-full border border-[#D4A373]/30 bg-white px-7 py-3.5 text-sm font-bold text-[#292329] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D4A373]/60 hover:shadow-lg"
            >
              Explore Services

              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}