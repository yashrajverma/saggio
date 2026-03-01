import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router";
import { Button } from "./ui/button";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const Logo = () => (
  <Link to="/" className="flex items-center gap-1.5">
    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-red-500 to-pink-600">
      <span className="text-sm font-bold text-white">S</span>
    </div>
    <span className="text-lg font-bold tracking-tight text-gray-900">saggio</span>
  </Link>
);

const insuranceLinks = [
  { name: "Life Insurance", href: "/insurance/life" },
  { name: "Health Insurance", href: "/insurance/health" },
  { name: "Motor Insurance", href: "/insurance/motor" },
  { name: "Travel Insurance", href: "/insurance/travel" },
  { name: "Investment Plans", href: "/insurance/investment" },
  { name: "General Insurance", href: "/insurance/general" },
];

const navLinks = [
  { name: "Insurance Options", href: "#", hasDropdown: true },
  { name: "Top Services", href: "#services" },
  { name: "Resources", href: "#resources" },
  { name: "About", href: "#about" },
];

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navigate = useNavigate();
  const handleNavClick = (href: string) => {
    if (href.startsWith("#") && href !== "#") {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    } else if (href.startsWith("/")) {
      navigate(href);
    }
    setIsOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        isScrolled ? "bg-white/95 shadow-sm backdrop-blur-md" : "bg-white"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Logo />

          <div className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <div
                key={link.name}
                className="relative"
                onMouseEnter={() => link.hasDropdown && setShowDropdown(true)}
                onMouseLeave={() => link.hasDropdown && setShowDropdown(false)}
              >
                <button
                  onClick={() => !link.hasDropdown && handleNavClick(link.href)}
                  className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm text-gray-600 transition-colors hover:text-gray-900"
                >
                  {link.name}
                  {link.hasDropdown && <ChevronDown className="h-3.5 w-3.5" />}
                </button>

                {link.hasDropdown && showDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    className="absolute left-0 top-full w-56 rounded-xl border border-gray-100 bg-white py-2 shadow-lg"
                  >
                    {insuranceLinks.map((item) => (
                      <Link
                        key={item.name}
                        to={item.href}
                        className="block px-4 py-2.5 text-sm text-gray-600 transition-colors hover:bg-red-50 hover:text-red-600"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </div>
            ))}
          </div>

          <div className="hidden md:block">
            <Button className="rounded-full bg-gradient-to-r from-red-500 to-pink-600 px-6 text-sm font-medium text-white hover:from-red-600 hover:to-pink-700">
              Get a quote
            </Button>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-lg p-2 text-gray-600 hover:bg-gray-50 md:hidden"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-gray-100 bg-white md:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              {insuranceLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm text-gray-600 hover:bg-gray-50"
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-2">
                <Button className="w-full rounded-full bg-gradient-to-r from-red-500 to-pink-600 text-sm font-medium text-white hover:from-red-600 hover:to-pink-700">
                  Get a quote
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
