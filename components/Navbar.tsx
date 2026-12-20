"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import CuteChatbot from "@/components/CuteChatbot";
import {
  ChevronDown,
  Menu,
  X,
  Cloud,
  Cpu,
  Code2,
  ShieldCheck,
  BarChart3,
  Briefcase,
  Layers,
  Sparkles,
  Zap,
  ArrowRight,
} from "lucide-react";
export default function Navbar() {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileWhatWeDoOpen, setMobileWhatWeDoOpen] = useState(false);
  const [isContactHovered, setIsContactHovered] = useState(false);
  const [isMenuExpanded, setIsMenuExpanded] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Sync menu expanded state for smooth opening/closing rounding
  useEffect(() => {
    if (mobileMenuOpen) {
      setIsMenuExpanded(true);
    }
  }, [mobileMenuOpen]);

  const handleMouseEnter = (name: string) => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    setActiveDropdown(name);
  };

  const handleMouseLeave = () => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    setActiveDropdown(null);
  };

  const [isVisible, setIsVisible] = useState(true);
  const lastScrollYRef = useRef(0);

  // Handle scroll detection for dynamic island elevation & directional hide/show
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Always visible at the very top of the page
      if (currentScrollY < 15) {
        setIsVisible(true);
        lastScrollYRef.current = currentScrollY;
        return;
      }

      // Show on scroll up, hide on scroll down (standard navbar UX)
      if (currentScrollY < lastScrollYRef.current - 5) {
        setIsVisible(true); // Show when scrolling UP
      } else if (currentScrollY > lastScrollYRef.current + 5) {
        setIsVisible(false); // Hide when scrolling DOWN
      }

      lastScrollYRef.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleDropdown = (name: string) => {
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  const whatWeDoItems = [
    {
      icon: Cloud,
      title: "Enterprise Cloud & DevOps",
      desc: "Scalable cloud architectures, AWS/Azure migration & automated pipelines.",
      href: "#cloud",
    },
    {
      icon: Cpu,
      title: "Enterprise AI & GenAI Workflows",
      desc: "Custom AI agents, LLM integrations & predictive intelligence.",
      href: "#ai",
    },
    {
      icon: Code2,
      title: "Custom Software Engineering",
      desc: "Full-stack web apps, mobile apps, microservices & modern APIs.",
      href: "#engineering",
    },
    {
      icon: ShieldCheck,
      title: "Cybersecurity & Compliance",
      desc: "Zero-Trust architecture, SOC operations & security auditing.",
      href: "#security",
    },
    {
      icon: BarChart3,
      title: "Data Analytics & Infrastructure",
      desc: "Real-time data pipelines, data warehouses & BI dashboards.",
      href: "#data",
    },
  ];


  return (
    <header className={`fixed top-4 sm:top-6 left-0 right-0 z-50 px-4 sm:px-6 pointer-events-none transition-transform duration-300 ${isVisible ? "translate-y-0" : "-translate-y-28"}`}>
      <div className="max-w-6xl mx-auto flex justify-center">
        <nav
          ref={navRef}
          className={`pointer-events-auto w-full rounded-[40px] backdrop-blur-3xl border transition-[background-color,border-color,box-shadow] duration-300 ${
            mobileMenuOpen
              ? "bg-white/92 border-gray-200/80 shadow-none overflow-hidden"
              : scrolled
              ? "bg-white/92 border-gray-200/80 shadow-sm md:overflow-visible overflow-hidden"
              : "bg-white/92 border-gray-200/80 shadow-none md:overflow-visible overflow-hidden"
          } py-3 sm:py-3.5 px-5 sm:px-8`}
        >
          <div className="flex items-center justify-between relative">
            {/* Left: Brand Logo & Two-Row Text */}
            <Link
              href="/"
              className="flex items-center gap-3 select-none"
              onClick={() => {
                setActiveDropdown(null);
                setMobileMenuOpen(false);
              }}
            >
              {/* Exact official company logo with transparent background */}
              <div className="relative w-10 h-10 sm:w-11 sm:h-11 flex-shrink-0">
                <Image
                  src="/apple-touch-icon.png"
                  alt="CodaCoding Solutions Logo"
                  width={44}
                  height={44}
                  className="w-full h-full object-contain"
                  priority
                />
              </div>

              {/* Two row text container */}
              <div className="flex flex-col justify-center">
                <span className="text-base sm:text-lg font-bold tracking-tight text-[#0575b5] leading-none">
                  CodaCoding
                </span>
                <span className="text-xs sm:text-[13px] font-semibold text-[#0575b5] lowercase leading-none mt-0.5">
                  solutions
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-stretch gap-1 lg:gap-2 self-stretch">
              {/* What We Do Button & Dropdown Tray */}
              <div
                className="relative flex items-center self-stretch"
                onMouseEnter={() => handleMouseEnter("whatWeDo")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  onClick={() => toggleDropdown("whatWeDo")}
                  className="flex items-center gap-1.5 px-3.5 py-2.5 lg:px-4 rounded-full text-lg lg:text-xl font-normal text-gray-800 cursor-pointer select-none h-full"
                >
                  <span>What We Do</span>
                  <ChevronDown
                    strokeWidth={2.5}
                    className={`w-4 h-4 transition-transform duration-100 text-gray-700 cursor-pointer ${
                      activeDropdown === "whatWeDo" ? "rotate-180 text-[#0575b5]" : ""
                    }`}
                  />
                </button>

                {/* What We Do Floating Dynamic Island Tray */}
                <AnimatePresence>
                  {activeDropdown === "whatWeDo" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className={`absolute left-1/2 -translate-x-1/2 w-88 lg:w-[380px] bg-white/95 backdrop-blur-3xl rounded-b-[24px] rounded-t-none p-3.5 shadow-none border border-t-0 border-gray-200/80 z-50 origin-top overflow-hidden ${
                        scrolled ? "top-[calc(100%+12px)]" : "top-[calc(100%+14px)]"
                      }`}
                    >
                      <div className="space-y-1">
                        {whatWeDoItems.map((item, idx) => (
                          <Link
                            key={idx}
                            href={item.href}
                            onClick={() => setActiveDropdown(null)}
                            className="flex items-center gap-3 px-3 py-2 rounded-xl cursor-pointer select-none text-slate-800"
                          >
                            <item.icon className="w-4.5 h-4.5 text-slate-800 flex-shrink-0 stroke-[1.8]" />
                            <span className="text-sm lg:text-[15.5px] font-normal text-slate-900 leading-none">
                              {item.title}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Our Work (No Dropdown) */}
              <Link
                href="#work"
                onClick={() => setActiveDropdown(null)}
                className="flex items-center px-3.5 py-2.5 lg:px-4 rounded-full text-lg lg:text-xl font-normal text-gray-800 cursor-pointer select-none h-full"
              >
                Our Work
              </Link>

              {/* About Us */}
              <Link
                href="#about"
                onClick={() => setActiveDropdown(null)}
                className="flex items-center px-3.5 py-2.5 lg:px-4 rounded-full text-lg lg:text-xl font-normal text-gray-800 cursor-pointer select-none h-full"
              >
                About Us
              </Link>

              {/* Career */}
              <Link
                href="#career"
                onClick={() => setActiveDropdown(null)}
                className="flex items-center px-3.5 py-2.5 lg:px-4 rounded-full text-lg lg:text-xl font-normal text-gray-800 cursor-pointer select-none h-full"
              >
                Career
              </Link>
            </div>

            {/* Right Side CTA + Mobile Menu Toggle */}
            <div className="flex items-center gap-2">
              {/* Contact Button Container with Peeking Bot */}
              <div
                className="hidden md:flex relative items-center"
                onMouseEnter={() => setIsContactHovered(true)}
                onMouseLeave={() => setIsContactHovered(false)}
              >
                <Link
                  href="/contact"
                  onClick={() => {
                    setActiveDropdown(null);
                    setMobileMenuOpen(false);
                  }}
                  className="relative z-10 bg-white/92 border-[2px] border-slate-300 text-gray-900 hover:border-[#0575b5] text-base lg:text-lg font-medium px-4 sm:px-5 py-1.5 sm:py-2 rounded-full transition-colors duration-200 select-none flex items-center justify-center cursor-pointer"
                >
                  Contact
                </Link>

                {/* Cute Bot Peeking From Behind Button */}
                <AnimatePresence>
                  {isContactHovered && <CuteChatbot />}
                </AnimatePresence>
              </div>

              {/* Mobile Hamburger Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-full text-gray-700 hover:bg-gray-100 transition-colors"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Drawer (Expandable Dynamic Island) */}
          <AnimatePresence onExitComplete={() => setIsMenuExpanded(false)}>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="md:hidden pt-3 pb-2 space-y-2.5 overflow-hidden"
              >
                {/* What We Do Accordion */}
                <div className="space-y-0.5">
                  <button
                    type="button"
                    onClick={() => setMobileWhatWeDoOpen(!mobileWhatWeDoOpen)}
                    className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-lg sm:text-xl font-normal text-gray-800 hover:bg-gray-100/70 transition-colors cursor-pointer"
                  >
                    <span>What We Do</span>
                    <ChevronDown className={`w-5 h-5 text-gray-500 transition-transform duration-200 ${mobileWhatWeDoOpen ? "rotate-180 text-[#0575b5]" : ""}`} />
                  </button>
                  <AnimatePresence>
                    {mobileWhatWeDoOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="pl-4 pr-1 space-y-1 overflow-hidden"
                      >
                        {whatWeDoItems.map((item, idx) => (
                          <Link
                            key={idx}
                            href={item.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className="flex items-center gap-3 px-3 py-2 rounded-xl text-base sm:text-lg font-normal text-gray-600 hover:bg-slate-100/60 hover:text-slate-900 transition-colors"
                          >
                            <item.icon className="w-4.5 h-4.5 text-slate-800 flex-shrink-0" />
                            <span>{item.title}</span>
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Our Work Link (No Dropdown) */}
                <div className="pt-1 border-t border-gray-100">
                  <Link
                    href="#work"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full block px-3 py-2.5 rounded-xl text-lg sm:text-xl font-normal text-gray-800 hover:bg-gray-100/70 transition-colors"
                  >
                    Our Work
                  </Link>
                </div>

                {/* Other Top-Level Links */}
                <div className="pt-2 border-t border-gray-100 flex flex-col gap-0.5">
                  <Link
                    href="#about"
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3 py-2.5 rounded-xl text-lg sm:text-xl font-normal text-gray-800 hover:bg-gray-100/70 transition-colors"
                  >
                    About Us
                  </Link>
                  <Link
                    href="#career"
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3 py-2.5 rounded-xl text-lg sm:text-xl font-normal text-gray-800 hover:bg-gray-100/70 transition-colors"
                  >
                    Career
                  </Link>
                  <Link
                    href="/contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3 py-2.5 rounded-xl text-lg sm:text-xl font-normal text-[#0575b5] hover:bg-gray-100/70 transition-colors"
                  >
                    Contact Us
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </div>
    </header>
  );
}
