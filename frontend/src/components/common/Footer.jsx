import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  MapPin,
  ArrowRight,
  Sparkles,
  Mail,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#29121B] text-white">

      {/* BACKGROUND DECORATIONS */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full bg-[#641E32]/20 blur-[120px]" />

        <div className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-[#D4A373]/10 blur-[120px]" />

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
            backgroundSize: "70px 70px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-5">

        {/* MAIN FOOTER */}

        <div className="grid gap-12 py-14 sm:py-16 lg:grid-cols-2 lg:gap-20 lg:py-20">

          {/* =====================================
              BRAND SECTION
          ====================================== */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center text-center lg:items-start lg:text-left"
          >

            {/* LOGO & BRAND */}

            <Link
              to="/"
              className="mb-6 inline-flex items-center justify-center gap-3"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-lg shadow-black/10">
                <img
                  src="/logo.png"
                  alt="Find My Service Logo"
                  className="h-11 w-11 object-contain"
                />
              </div>

              <div className="text-left">
                <h2 className="text-xl font-bold tracking-tight">
                  Find My Service
                </h2>

                <p className="mt-1 text-xs font-medium tracking-wide text-[#D4A373]">
                  Find It. Connect. Get It Done.
                </p>
              </div>
            </Link>

            {/* DESCRIPTION */}

            <p className="mx-auto max-w-md text-sm leading-7 text-white/55 lg:mx-0">
              Making everyday life easier by connecting people with reliable
              local service professionals. Find the right person for the job
              and get things done.
            </p>

            {/* TAGLINE */}

            <div className="mt-6 inline-flex items-center justify-center gap-2 rounded-full border border-[#D4A373]/20 bg-[#D4A373]/5 px-3 py-2">
              <Sparkles
                size={14}
                className="shrink-0 text-[#D4A373]"
              />

              <span className="text-xs font-medium text-white/70">
                Connecting Jeypore, one service at a time.
              </span>
            </div>

          </motion.div>

          {/* =====================================
              LOCATION & CONTACT SECTION
          ====================================== */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col items-center text-center lg:items-start lg:text-left"
          >

            {/* LOCATION HEADING */}

            <h3 className="mb-7 text-sm font-bold uppercase tracking-[0.18em] text-[#D4A373]">
              Our Location
            </h3>

            {/* LOCATION */}

            <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-start lg:items-start">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#D4A373]/20 bg-[#D4A373]/10">
                <MapPin
                  size={20}
                  className="text-[#D4A373]"
                />
              </div>

              <div className="text-sm leading-7 text-white/55">
                <p className="font-semibold text-white/80">
                  Jeypore
                </p>

                <p>Koraput District</p>

                <p>Odisha, India</p>
              </div>

            </div>

            {/* EMAIL CONTACT */}

            <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:items-center">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#D4A373]/20 bg-[#D4A373]/10">
                <Mail
                  size={19}
                  className="text-[#D4A373]"
                />
              </div>

              <div>
                <p className="text-xs text-white/40">
                  Email Us
                </p>

                <a
                  href="mailto:findmyservice1@gmail.com"
                  className="break-all text-sm text-white/80 transition hover:text-[#D4A373]"
                >
                  findmyservice1@gmail.com
                </a>
              </div>

            </div>

            {/* PROVIDER CTA */}

            <div className="mt-8 w-full max-w-md rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-center backdrop-blur-xl lg:max-w-none lg:text-left">

              <p className="mb-2 text-sm font-semibold text-white">
                Are you a service professional?
              </p>

              <p className="mb-5 text-xs leading-6 text-white/50">
                Join our platform and connect with more customers in your area.
              </p>

              <Link
                to="/become-provider"
                className="group flex w-full items-center justify-between rounded-xl bg-[#D4A373] px-4 py-3 text-sm font-bold text-[#641E32] transition-all duration-300 hover:bg-[#E4B98A] hover:shadow-lg hover:shadow-[#D4A373]/10"
              >
                Become a Provider

                <ArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

            </div>

          </motion.div>

        </div>

        {/* =====================================
            BOTTOM FOOTER
        ====================================== */}

        <div className="relative border-t border-white/10">

          <div className="flex flex-col items-center justify-between gap-5 py-7 text-center md:flex-row md:text-left">

            {/* COPYRIGHT */}

            <p className="text-xs leading-6 text-white/40">
              © {new Date().getFullYear()}{" "}

              <span className="font-semibold text-white/60">
                Find My Service
              </span>

              . All rights reserved.
            </p>

            {/* LEGAL LINKS */}

            <div className="flex flex-wrap justify-center gap-6">

              <Link
                to="/privacy"
                className="text-xs text-white/40 transition hover:text-[#D4A373]"
              >
                Privacy Policy
              </Link>

              <Link
                to="/terms"
                className="text-xs text-white/40 transition hover:text-[#D4A373]"
              >
                Terms & Conditions
              </Link>

            </div>

            {/* TAGLINE */}

            <p className="text-xs font-medium tracking-wide text-[#D4A373]/70">
              Find It. Connect. Get It Done.
            </p>

          </div>

        </div>

      </div>
    </footer>
  );
}
