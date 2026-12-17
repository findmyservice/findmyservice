import { motion } from "framer-motion";
import {
  Star,
  MapPin,
  BadgeCheck,
  Clock,
  BriefcaseBusiness,
  Phone,
  MessageCircle,
  ArrowLeft,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function ProviderProfile() {
  const provider = {
    name: "Rajesh Kumar",
    service: "Professional Electrician",
    rating: 4.8,
    reviews: 124,
    experience: "8 Years",
    location: "Jeypore, Odisha",
    price: "₹299 onwards",
    description:
      "Experienced electrician providing reliable electrical services for homes and businesses. Focused on quality work, safety, and customer satisfaction.",
    services: [
      "Electrical Wiring",
      "Fan Installation",
      "Switchboard Repair",
      "Light Installation",
      "Electrical Fault Repair",
      "Inverter Installation",
    ],
    image:
      "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=800",
  };

  return (
    <div className="min-h-screen bg-[#FFF9F4]">
      {/* Top Section */}
      <section className="bg-[#641E32] px-5 py-10 text-white">
        <div className="mx-auto max-w-7xl">
          <Link
            to="/search?service=Electrician&location=Jeypore"
            className="mb-8 inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-white"
          >
            <ArrowLeft size={18} />
            Back to Search
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-6 md:flex-row md:items-center"
          >
            <div className="h-36 w-36 overflow-hidden rounded-2xl border-4 border-white/20">
              <img
                src={provider.image}
                alt={provider.name}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-3xl font-bold sm:text-4xl">
                  {provider.name}
                </h1>

                <BadgeCheck className="text-[#D4A373]" size={26} />
              </div>

              <p className="mt-2 text-lg text-[#D4A373]">{provider.service}</p>

              <div className="mt-4 flex flex-wrap gap-4 text-sm text-white/80">
                <span className="flex items-center gap-1.5">
                  <Star size={17} fill="#D4A373" className="text-[#D4A373]" />
                  <strong className="text-white">{provider.rating}</strong>
                  ({provider.reviews} reviews)
                </span>

                <span className="flex items-center gap-1.5">
                  <MapPin size={17} />
                  {provider.location}
                </span>

                <span className="flex items-center gap-1.5">
                  <BriefcaseBusiness size={17} />
                  {provider.experience} Experience
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-7xl px-5 py-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Left Content */}
          <div className="space-y-8 lg:col-span-2">
            {/* About */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border border-[#641E32]/5 bg-white p-6 shadow-sm sm:p-8"
            >
              <h2 className="text-2xl font-bold text-[#641E32]">
                About Professional
              </h2>

              <p className="mt-4 leading-8 text-gray-600">
                {provider.description}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-xl bg-[#FFF9F4] p-4">
                  <BriefcaseBusiness className="text-[#D4A373]" size={22} />
                  <p className="mt-2 text-lg font-bold text-[#641E32]">
                    {provider.experience}
                  </p>
                  <p className="text-sm text-gray-500">Experience</p>
                </div>

                <div className="rounded-xl bg-[#FFF9F4] p-4">
                  <Star className="text-[#D4A373]" size={22} />
                  <p className="mt-2 text-lg font-bold text-[#641E32]">
                    {provider.rating}/5
                  </p>
                  <p className="text-sm text-gray-500">Customer Rating</p>
                </div>

                <div className="rounded-xl bg-[#FFF9F4] p-4">
                  <ShieldCheck className="text-[#D4A373]" size={22} />
                  <p className="mt-2 text-lg font-bold text-[#641E32]">
                    Trusted
                  </p>
                  <p className="text-sm text-gray-500">Service</p>
                </div>
              </div>
            </motion.div>

            {/* Services */}
            <div className="rounded-2xl border border-[#641E32]/5 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-2xl font-bold text-[#641E32]">
                Services Offered
              </h2>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {provider.services.map((service, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 rounded-xl bg-[#FFF9F4] p-4"
                  >
                    <BadgeCheck className="shrink-0 text-[#D4A373]" size={20} />
                    <span className="text-sm font-medium text-gray-700">
                      {service}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Portfolio */}
            <div className="rounded-2xl border border-[#641E32]/5 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-2xl font-bold text-[#641E32]">
                Work Portfolio
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Examples of completed work will appear here.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="overflow-hidden rounded-xl">
                  <img
                    src="https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=600"
                    alt="Electrical work example"
                    className="h-52 w-full object-cover transition duration-500 hover:scale-105"
                  />
                </div>

                <div className="overflow-hidden rounded-xl">
                  <img
                    src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600"
                    alt="Electrical installation example"
                    className="h-52 w-full object-cover transition duration-500 hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Booking Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 rounded-2xl border border-[#641E32]/5 bg-white p-6 shadow-lg">
              <p className="text-sm text-gray-500">Starting price</p>

              <h2 className="mt-1 text-3xl font-bold text-[#641E32]">
                {provider.price}
              </h2>

              <p className="mt-2 text-xs text-gray-500">
                Final price may vary depending on the work.
              </p>

              <div className="mt-6 space-y-3">
                <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#641E32] py-4 font-semibold text-white transition hover:bg-[#4E1727]">
                  <Phone size={18} />
                  Contact Professional
                </button>

                <button className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#641E32]/15 py-4 font-semibold text-[#641E32] transition hover:bg-[#FFF9F4]">
                  <MessageCircle size={18} />
                  Send Inquiry
                </button>
              </div>

              <div className="mt-6 space-y-3 border-t border-gray-100 pt-5">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <BadgeCheck className="text-green-600" size={18} />
                  Profile verification badge (demo)
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Clock className="text-[#D4A373]" size={18} />
                  Availability to be confirmed
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <MapPin className="text-[#D4A373]" size={18} />
                  Serving Jeypore
                </div>
              </div>

              <div className="mt-5 rounded-xl bg-[#FFF9F4] p-4">
                <p className="text-xs leading-6 text-gray-500">
                  Always discuss the service requirements and final price with the
                  professional before confirming your service.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}