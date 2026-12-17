import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  Users,
  TrendingUp,
  BadgeCheck,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  MapPin,
} from "lucide-react";

const benefits = [
  "Showcase your skills to local customers",
  "Build your professional online presence",
  "Connect directly with customers",
  "Grow your business and reach more people",
];

const stats = [
  {
    icon: Users,
    title: "Reach More Customers",
    description: "Connect with people actively looking for your services.",
  },
  {
    icon: TrendingUp,
    title: "Grow Your Business",
    description: "Build your reputation and unlock new opportunities.",
  },
  {
    icon: BadgeCheck,
    title: "Build Trust",
    description: "Showcase your skills, experience, and professional profile.",
  },
];

export default function BecomeProvider() {
  return (
    <section
      id="provider"
      className="relative overflow-hidden bg-[#4E1727] py-24 sm:py-28"
    >
      {/* BACKGROUND EFFECTS */}
      <div className="pointer-events-none absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#D4A373]/10 blur-[130px]" />

      <div className="pointer-events-none absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-[#641E32]/70 blur-[130px]" />

      <div className="pointer-events-none absolute inset-0 opacity-[0.04]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

        {/* MAIN CONTENT */}
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            {/* LABEL */}
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#D4A373]/25 bg-white/[0.04] px-4 py-2 backdrop-blur-sm">
              <Sparkles size={15} className="text-[#D4A373]" />

              <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#D4A373]">
                Grow With Find My Service
              </span>
            </div>

            {/* HEADING */}
            <h2 className="text-4xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Your Skills Deserve
              <span className="mt-2 block text-[#D4A373]">
                More Opportunities.
              </span>
            </h2>

            {/* DESCRIPTION */}
            <p className="mt-6 max-w-xl text-base leading-8 text-white/65 sm:text-lg">
              Are you a skilled service professional? Join our local community
              and connect with customers in Jeypore who need your expertise.
              Turn your skills into new opportunities.
            </p>

            {/* BENEFITS */}
            <div className="mt-9 space-y-4">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#D4A373]/10">
                    <CheckCircle2 size={15} className="text-[#D4A373]" />
                  </div>

                  <span className="text-sm font-medium text-white/85 sm:text-base">
                    {benefit}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* CTA BUTTONS */}
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="/provider/register"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#D4A373] px-7 py-4 text-sm font-bold text-[#4E1727] shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:bg-[#E3B889] hover:shadow-xl"
              >
                Register as a Provider

                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>

              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center rounded-full border border-white/15 px-7 py-4 text-sm font-semibold text-white/90 transition-all duration-300 hover:border-white/30 hover:bg-white/[0.06]"
              >
                Learn More
              </a>
            </div>

            {/* LOCAL AREA */}
            <div className="mt-8 flex items-center gap-2 text-sm text-white/45">
              <MapPin size={16} className="text-[#D4A373]" />

              <span>Currently connecting professionals in Jeypore, Odisha</span>
            </div>
          </motion.div>

          {/* RIGHT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="relative mx-auto w-full max-w-xl"
          >
            {/* DECORATIVE RING */}
            <div className="pointer-events-none absolute -inset-5 rounded-[40px] border border-[#D4A373]/10" />

            {/* MAIN CARD */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative rounded-[30px] border border-white/10 bg-[#FFF9F4] p-7 shadow-[0_40px_100px_rgba(0,0,0,0.25)] sm:p-9"
            >
              {/* CARD HEADER */}
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#641E32] text-[#D4A373] shadow-lg shadow-[#641E32]/15">
                  <BriefcaseBusiness size={26} />
                </div>

                <div>
                  <h3 className="text-xl font-extrabold text-[#641E32] sm:text-2xl">
                    Become a Local Professional
                  </h3>

                  <p className="mt-1 text-sm text-[#746B70]">
                    Build your presence. Grow your work.
                  </p>
                </div>
              </div>

              {/* DIVIDER */}
              <div className="my-7 h-px bg-[#641E32]/10" />

              {/* BENEFIT CARDS */}
              <div className="space-y-5">
                {stats.map((stat, index) => {
                  const Icon = stat.icon;

                  return (
                    <motion.div
                      key={stat.title}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.12 }}
                      className="group flex gap-4"
                    >
                      {/* ICON */}
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-[#641E32] shadow-sm transition-all duration-300 group-hover:bg-[#641E32] group-hover:text-[#D4A373]">
                        <Icon size={21} />
                      </div>

                      {/* TEXT */}
                      <div>
                        <h4 className="font-bold text-[#292329]">
                          {stat.title}
                        </h4>

                        <p className="mt-1 text-sm leading-6 text-[#746B70]">
                          {stat.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* BOTTOM BANNER */}
              <div className="mt-8 rounded-2xl border border-[#D4A373]/20 bg-white p-5">
                <div className="flex items-center gap-2">
                  <Sparkles size={16} className="text-[#D4A373]" />

                  <p className="text-sm font-bold text-[#641E32]">
                    Your talent. Your work. Your growth.
                  </p>
                </div>

                <p className="mt-2 text-sm leading-6 text-[#746B70]">
                  Let more people discover the services you provide.
                </p>
              </div>
            </motion.div>

            {/* FLOATING BADGE */}
            <motion.div
              animate={{ rotate: [0, 3, 0, -3, 0], y: [0, -3, 0] }}
              transition={{ duration: 6, repeat: Infinity }}
              className="absolute -right-3 -top-6 hidden rounded-2xl border border-[#D4A373]/20 bg-[#D4A373] px-5 py-4 shadow-xl sm:block md:-right-6"
            >
              <p className="text-sm font-extrabold text-[#4E1727]">
                Join Our Community
              </p>

              <p className="mt-1 text-xs font-medium text-[#4E1727]/70">
                Grow locally ✨
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* BOTTOM MESSAGE */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-20 border-t border-white/10 pt-9 text-center"
        >
          <p className="text-base font-medium text-white/65 sm:text-lg">
            Great skills deserve great opportunities.
          </p>

          <p className="mt-2 text-lg font-extrabold text-[#D4A373] sm:text-xl">
            Let people find you.
          </p>
        </motion.div>
      </div>
    </section>
  );
}