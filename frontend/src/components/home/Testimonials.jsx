import { motion } from "framer-motion";
import { Star, Quote, Sparkles } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sanjay Patnaik",
    role: "Local Customer",
    location: "Jeypore",
    initials: "SP",
    rating: 5,
    review:
      "Finding a reliable electrician used to be difficult. Find My Service makes it easier to discover local professionals and contact them directly.",
  },
  {
    id: 2,
    name: "Priya Das",
    role: "Local Customer",
    location: "Jeypore",
    initials: "PD",
    rating: 5,
    review:
      "I like the simple process. I can explore services, find professionals in my area, and contact them without unnecessary complications.",
  },
  {
    id: 3,
    name: "Rahul Sahu",
    role: "Local Customer",
    location: "Jeypore",
    initials: "RS",
    rating: 5,
    review:
      "A useful platform for finding local service providers. It can help customers connect with the right people while supporting local professionals.",
  },
];

export default function Testimonials() {
  return (
    <section
      className="relative overflow-hidden bg-white py-24 sm:py-28"
      id="testimonials"
    >
      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-[#FFF9F4] blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-[#D4A373]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          {/* LABEL */}
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D4A373]/25 bg-[#FFF9F4] px-4 py-2">
            <Sparkles size={14} className="text-[#D4A373]" />

            <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#641E32]">
              Customer Experiences
            </span>
          </div>

          {/* HEADING */}
          <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-[#641E32] sm:text-5xl lg:text-6xl">
            Every Connection
            <br />

            <span className="text-[#D4A373]">Matters.</span>
          </h2>

          {/* DESCRIPTION */}
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#746B70] sm:text-lg">
            We're creating a simpler way for people to find skilled
            professionals, get the help they need, and support local talent.
          </p>
        </motion.div>

        {/* TESTIMONIAL CARDS */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -8 }}
              className="group relative flex flex-col rounded-[30px] border border-[#641E32]/[0.07] bg-[#FFF9F4] p-7 transition-all duration-300 hover:border-[#D4A373]/40 hover:shadow-[0_30px_70px_rgba(100,30,50,0.08)] sm:p-8"
            >
              {/* TOP ROW */}
              <div className="flex items-center justify-between">
                {/* QUOTE ICON */}
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#641E32] text-[#D4A373] shadow-sm transition-transform duration-300 group-hover:rotate-[-6deg]">
                  <Quote size={23} />
                </div>

                {/* DECORATIVE QUOTE */}
                <span className="select-none text-6xl font-serif leading-none text-[#D4A373]/20">
                  "
                </span>
              </div>

              {/* RATING */}
              <div className="mt-6 flex items-center gap-1">
                {Array.from({ length: testimonial.rating }).map((_, starIndex) => (
                  <Star
                    key={starIndex}
                    size={17}
                    className="fill-[#D4A373] text-[#D4A373]"
                  />
                ))}

                <span className="ml-2 text-xs font-bold text-[#641E32]">
                  {testimonial.rating}.0
                </span>
              </div>

              {/* REVIEW */}
              <p className="mt-5 flex-1 text-[15px] leading-8 text-[#746B70]">
                "{testimonial.review}"
              </p>

              {/* CUSTOMER */}
              <div className="mt-8 border-t border-[#641E32]/[0.07] pt-6">
                <div className="flex items-center gap-4">
                  {/* AVATAR */}
                  <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#641E32] text-sm font-bold text-white shadow-md shadow-[#641E32]/10">
                    {testimonial.initials}

                    <div className="absolute -bottom-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#FFF9F4] bg-[#D4A373]">
                      <Star size={9} className="fill-[#641E32] text-[#641E32]" />
                    </div>
                  </div>

                  {/* CUSTOMER DETAILS */}
                  <div>
                    <h3 className="text-base font-extrabold text-[#641E32] transition-colors group-hover:text-[#D4A373]">
                      {testimonial.name}
                    </h3>

                    <p className="mt-1 text-xs font-medium text-[#746B70]">
                      {testimonial.role}
                    </p>

                    <p className="mt-1 text-xs text-[#746B70]/70">
                      {testimonial.location}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* DISCLAIMER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 text-center"
        >
          <p className="inline-flex items-center gap-2 rounded-full bg-[#FFF9F4] px-5 py-3 text-xs text-[#746B70]">
            <Sparkles size={14} className="text-[#D4A373]" />
            Sample testimonials shown for demonstration purposes.
          </p>
        </motion.div>
      </div>
    </section>
  );
}