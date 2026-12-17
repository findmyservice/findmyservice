import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

import { Menu, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const location = useLocation();

  // ==========================================
  // NAVIGATION LINKS
  // Each item opens a separate page
  // ==========================================

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Become a Provider", path: "/become-provider" },
    { name: "About Us", path: "/about" },
    { name: "Contact", path: "/contact" },
    { name: "FAQ", path: "/faq" },
  ];

  // ==========================================
  // ACTIVE PAGE
  // ==========================================

  const isPageActive = (path) => {
    return location.pathname === path;
  };

  // ==========================================
  // CLOSE MOBILE MENU
  // ==========================================

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5">
      <div className="glass-navbar mx-auto max-w-7xl rounded-2xl">

        <div className="flex h-[72px] items-center justify-between px-4 sm:px-6 lg:px-8">

          {/* LOGO */}

          <Link
            to="/"
            onClick={closeMenu}
            className="flex shrink-0 items-center gap-2.5"
          >
            <img
              src="/logo.png"
              alt="Find My Service"
              className="h-14 w-auto object-contain"
            />

            <div>
              <span className="block text-sm font-bold tracking-tight text-[#641E32] sm:text-base">
                Find My Service
              </span>

              <span className="block text-[9px] font-medium tracking-wide text-[#D4A373]">
                Find It. Connect. Get It Done.
              </span>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}

          <nav className="hidden items-center gap-1.5 xl:flex">
            {navLinks.map((link) => {
              const active = isPageActive(link.path);

              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`glass-nav-item ${
                    active ? "glass-nav-item-active" : ""
                  } whitespace-nowrap text-[12px] font-medium !text-black`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* DESKTOP ACTIONS */}

          <div className="hidden items-center gap-3 xl:flex">

            <Link
              to="/login"
              className="rounded-full border border-white/30 bg-white/20 px-4 py-2 text-black backdrop-blur-md transition-all duration-300 hover:bg-white/40"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="group flex items-center gap-2 rounded-full border border-white/50 bg-white/30 px-5 py-2.5 text-black shadow-sm backdrop-blur-xl transition-all duration-300 hover:bg-white/50 hover:shadow-md"
            >
              Get Started

              <ArrowRight
                size={13}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

          </div>

          {/* MOBILE MENU BUTTON */}

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#641E32]/10 bg-white/60 text-[#641E32] xl:hidden"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>

        </div>

        {/* MOBILE MENU */}

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="glass-mobile-menu overflow-hidden xl:hidden"
            >
              <nav className="grid grid-cols-2 gap-2 p-4 sm:grid-cols-3">

                {navLinks.map((link) => {
                  const active = isPageActive(link.path);

                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      onClick={closeMenu}
                      className={`glass-nav-item ${
                        active ? "glass-nav-item-active" : ""
                      } w-full text-xs font-medium !text-black`}
                    >
                      {link.name}
                    </Link>
                  );
                })}

                {/* LOGIN */}

                <Link
                  to="/login"
                  onClick={closeMenu}
                  className="glass-nav-item w-full text-xs font-semibold !text-black"
                >
                  Login
                </Link>

                {/* GET STARTED */}

                <Link
                  to="/register"
                  onClick={closeMenu}
                  className="flex w-full items-center justify-center gap-1 rounded-xl bg-[#641E32] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#4E1727]"
                >
                  Get Started
                  <ArrowRight size={13} />
                </Link>

              </nav>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </header>
  );
}
