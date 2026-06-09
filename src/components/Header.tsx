import React, { useState, useEffect } from "react";
import { Phone, Menu, X, Flower2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { siteConfig } from "../site.config";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { brand, contact, navLinks } = siteConfig;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md border-lavender-100 shadow-sm py-3"
          : "bg-white/80 backdrop-blur-sm border-lavender-100/40 py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group focus:outline-none" id="logo-link">
            <div className="w-10 h-10 rounded-full bg-lavender-100 flex items-center justify-center text-lavender-600 shadow-sm group-hover:bg-lavender-200 transition-colors">
              <Flower2 className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <span className="font-display text-lg sm:text-xl font-extrabold block leading-none text-lavender-600 tracking-tight">
                {brand.short}
              </span>
              <span className="text-[10px] text-clean-600 font-bold block tracking-[0.15em] uppercase">
                {brand.tagline}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8" id="desktop-nav">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="font-sans font-semibold text-sm text-slate-600 transition-colors hover:text-lavender-600"
                id={`nav-item-${item.label.toLowerCase()}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Call to Action Button */}
          <div className="hidden md:flex items-center gap-4">
            <a
              id="header-call-button"
              href={`tel:${contact.phoneTel}`}
              className="flex items-center gap-2 bg-clean-500 hover:bg-clean-600 text-white px-5 py-2.5 rounded-full font-bold text-sm transition-colors duration-200 shadow-sm min-h-[44px]"
            >
              <Phone className="w-4 h-4" />
              <span>Ücretsiz Alım</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              id="hamburger-btn"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-800 hover:bg-slate-100 focus:outline-none transition-colors min-h-[44px] min-w-[44px]"
              aria-label="Menü"
            >
              {isOpen ? <X className="w-6 h-6 text-lavender-600" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav-panel"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-white border-b border-slate-100 shadow-lg absolute top-full left-0 right-0 overflow-hidden"
          >
            <div className="px-4 pt-4 pb-6 space-y-3">
              {navLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-3 rounded-lg text-base font-semibold text-slate-700 hover:bg-lavender-50 hover:text-lavender-700 transition-all duration-200"
                  id={`mobile-nav-item-${item.label.toLowerCase()}`}
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-2">
                <a
                  id="mobile-header-call-button"
                  href={`tel:${contact.phoneTel}`}
                  className="flex items-center justify-center gap-3 w-full bg-gradient-to-r from-clean-600 to-clean-500 text-white px-4 py-3.5 rounded-xl font-bold text-base shadow-sm focus:outline-none min-h-[48px]"
                  onClick={() => setIsOpen(false)}
                >
                  <Phone className="w-5 h-5 animate-bounce" />
                  <span>Ücretsiz Alım: {contact.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
