import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Minus,
  HelpCircle,
  Sparkles,
  ArrowRight,
  MessageCircle,
} from "lucide-react";

const faqData = [
  {
    category: "General",
    question: "What is Find My Service?",
    answer:
      "Find My Service is a local service discovery platform that helps people find and connect with service professionals such as electricians, plumbers, carpenters, mechanics, painters, and many more.",
  },
  {
    category: "Customers",
    question: "How can I find a service professional?",
    answer:
      "Choose the service you need, browse available professionals in your area, explore their profiles, and connect with the right professional.",
  },
  {
    category: "Customers",
    question: "Do I need an account to browse professionals?",
    answer:
      "You can explore services and professionals publicly. You need to log in to access protected contact information.",
  },
  {
    category: "Customers",
    question: "How can I contact a service provider?",
    answer:
      "After logging in, you can access the contact information available on an approved professional's profile and contact them directly by phone.",
  },
  {
    category: "Providers",
    question: "How can I register as a service provider?",
    answer:
      "Select Become a Provider and complete the registration form with your personal details, service category, experience, contact information, and location.",
  },
  {
    category: "Providers",
    question: "Why does my profile need approval?",
    answer:
      "New provider profiles are reviewed before being published. This helps the platform review submitted information before profiles become publicly visible.",
  },
  {
    category: "Providers",
    question: "Can I update my profile after registration?",
    answer:
      "Service providers will be able to update supported profile information, including their description, experience, service details, and availability.",
  },
  {
    category: "Location",
    question: "Which locations are currently supported?",
    answer:
      "Find My Service is initially launching in Jeypore, Odisha. Our initial focus is to connect local customers with professionals in the Jeypore area.",
  },
  {
    category: "Safety",
    question: "Are all service providers verified?",
    answer:
      "Provider profiles are subject to review and approval. A verification badge will only be displayed when the relevant verification process has actually been completed.",
  },
  {
    category: "General",
    question: "Does Find My Service handle payments or bookings?",
    answer:
      "The initial platform focuses on helping customers discover service professionals and contact them directly. Customers can discuss pricing, availability, and service arrangements with providers.",
  },
];

const categories = ["All Questions", "General", "Customers", "Providers", "Location", "Safety"];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All Questions");

  const filteredFAQs =
    activeCategory === "All Questions"
      ? faqData
      : faqData.filter((faq) => faq.category === activeCategory);

  return (
    <section
      id="faq"
      className="relative min-h-screen overflow-hidden bg-[#FFF9F4] py-20 sm:py-24"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[400px] w-[400px] rounded-full bg-[#D4A373]/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-20 h-[400px] w-[400px] rounded-full bg-[#641E32]/5 blur-[120px]" />

      <div className="relative mx-auto max-w-[1100px] px-5 sm:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-14 text-center"
        >
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#D4A373]/20 bg-white/70 text-[#D4A373] shadow-sm backdrop-blur-xl">
            <HelpCircle size={28} />
          </div>

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D4A373]/25 bg-white/70 px-4 py-2 backdrop-blur-xl">
            <Sparkles size={14} className="text-[#D4A373]" />

            <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#746B70]">
              Frequently Asked Questions
            </span>
          </div>

          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-[#292329] sm:text-4xl lg:text-5xl">
            Everything You Need
            <br />
            <span className="text-[#D4A373]">To Know.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#746B70] sm:text-base sm:leading-8">
            Have questions about finding professionals or using our platform?
            Find the answers you need right here.
          </p>
        </motion.div>

        {/* Category filters */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mb-10 flex flex-wrap justify-center gap-2.5"
        >
          {categories.map((category) => {
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                onClick={() => {
                  setActiveCategory(category);
                  setOpenIndex(null);
                }}
                className={`rounded-full border px-5 py-2.5 text-xs font-semibold transition-all duration-300 sm:text-sm ${
                  isActive
                    ? "border-[#D4A373]/40 bg-[#D4A373]/15 text-[#641E32]"
                    : "border-white/80 bg-white/60 text-[#746B70] hover:border-[#D4A373]/30 hover:bg-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </motion.div>

        {/* FAQ cards */}
        <div className="space-y-4">
          {filteredFAQs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <motion.div
                key={`${activeCategory}-${index}`}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? "border-[#D4A373]/35 bg-white shadow-[0_15px_40px_rgba(100,30,50,0.05)]"
                    : "border-white/80 bg-white/60 backdrop-blur-xl hover:border-[#D4A373]/30 hover:bg-white/90"
                }`}
              >
                {/* Question */}
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  className="flex w-full items-center justify-between gap-5 p-5 text-left sm:p-6"
                >
                  <div className="min-w-0">
                    <span
                      className={`mb-2 block text-[10px] font-bold uppercase tracking-[1.8px] transition-colors ${
                        isOpen ? "text-[#D4A373]" : "text-[#B88958]"
                      }`}
                    >
                      {faq.category}
                    </span>

                    <h3
                      className={`text-sm font-bold leading-7 transition-colors sm:text-base ${
                        isOpen ? "text-[#641E32]" : "text-[#292329]"
                      }`}
                    >
                      {faq.question}
                    </h3>
                  </div>

                  {/* Toggle */}
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all duration-300 ${
                      isOpen
                        ? "bg-[#D4A373]/15 text-[#641E32]"
                        : "bg-[#FFF9F4] text-[#746B70]"
                    }`}
                  >
                    {isOpen ? <Minus size={17} /> : <Plus size={17} />}
                  </motion.div>
                </button>

                {/* Answer */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${index}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        height: { duration: 0.3, ease: "easeInOut" },
                        opacity: { duration: 0.2 },
                      }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-6 sm:px-6">
                        <div className="border-t border-[#D4A373]/15 pt-5">
                          <p className="max-w-3xl text-sm leading-7 text-[#746B70] sm:text-base sm:leading-8">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative mt-14 overflow-hidden rounded-[28px] border border-[#D4A373]/20 bg-white/70 p-8 text-center shadow-sm backdrop-blur-xl sm:p-12"
        >
          {/* Decorative glow */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#D4A373]/10 blur-[70px]" />

          <div className="relative">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D4A373]/10 text-[#D4A373]">
              <MessageCircle size={25} />
            </div>

            <h2 className="text-2xl font-extrabold text-[#292329] sm:text-3xl">
              Still Have Questions?
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#746B70] sm:text-base">
              We're here to help. Reach out to us and we'll do our best to assist you.
            </p>

            <a
              href="/contact"
              className="group mt-7 inline-flex items-center gap-2 rounded-full border border-[#D4A373]/30 bg-white px-7 py-3.5 text-sm font-bold text-[#292329] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D4A373]/60 hover:shadow-lg"
            >
              Contact Us

              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}