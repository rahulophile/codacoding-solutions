"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  X,
  Bot,
  Send,
  User,
  RotateCcw,
  MessageSquare,
  HelpCircle,
} from "lucide-react";

interface Message {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: string;
}

const faqQuestions = [
  "What core services does Codacoding offer?",
  "How do I start a new enterprise AI project?",
  "What modern tech stack and frameworks do you use?",
  "What are your engagement models & pricing plans?",
];

interface AskCodaBarProps {
  isChatActive?: boolean;
  setIsChatActive?: (active: boolean) => void;
}

export default function AskCodaBar({
  isChatActive: externalIsChatActive,
  setIsChatActive: externalSetIsChatActive,
}: AskCodaBarProps) {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [internalIsChatActive, setInternalIsChatActive] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [chatInput, setChatInput] = useState("");

  const isChatActive = externalIsChatActive ?? internalIsChatActive;
  const setIsChatActive = externalSetIsChatActive ?? setInternalIsChatActive;

  const searchContainerRef = useRef<HTMLDivElement>(null);
  const chatBottomRef = useRef<HTMLDivElement>(null);
  const chatThreadRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        setIsFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Lock main page scrolling when chat is active & align bottom edge flush with screen bottom
  useEffect(() => {
    if (isChatActive) {
      document.body.style.overflow = "hidden";
      setTimeout(() => {
        if (searchContainerRef.current) {
          const rect = searchContainerRef.current.getBoundingClientRect();
          const isMobile = window.innerWidth < 640;
          const visibleHeight = window.visualViewport ? window.visualViewport.height : window.innerHeight;
          const offset = isMobile ? 100 : 120;
          const targetY = rect.bottom + window.scrollY - visibleHeight - offset;
          window.scrollTo({ top: Math.max(0, targetY), behavior: "smooth" });
        }
      }, 60);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isChatActive]);

  // Handle mobile virtual keyboard dismiss (iOS Safari / Android Chrome) auto-scroll reset
  useEffect(() => {
    if (typeof window === "undefined" || !window.visualViewport) return;

    const handleVisualViewportResize = () => {
      // Only reset scroll if the chat input was focused (keyboard was open and is now closing)
      const isInputActive = document.activeElement?.tagName === "INPUT" || document.activeElement?.tagName === "TEXTAREA";
      if (!isInputActive) return; // Prevent scroll jumps when scrolling normally

      if (window.visualViewport && window.visualViewport.height >= window.innerHeight - 60) {
        if (!isChatActive) {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }
    };

    window.visualViewport.addEventListener("resize", handleVisualViewportResize);
    return () => {
      window.visualViewport?.removeEventListener("resize", handleVisualViewportResize);
    };
  }, [isChatActive]);

  const handleInputBlur = () => {
    if (!isChatActive) {
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, 100);
    }
  };

  // Auto-scroll internal chat thread ONLY (Prevents browser window from scrolling/jumping!)
  useEffect(() => {
    if (isChatActive && chatThreadRef.current) {
      chatThreadRef.current.scrollTo({
        top: chatThreadRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, isTyping, isChatActive]);

  const generateAIResponse = (userQuery: string): string => {
    const lower = userQuery.toLowerCase();
    if (
      lower.includes("service") ||
      lower.includes("offer") ||
      lower.includes("do")
    ) {
      return "Codacoding specializes in 4 core engineering pillars:\n• Enterprise AI Engineering & Autonomous Agents\n• Scalable Cloud & Microservices Architecture\n• High-Performance Web & Mobile Applications\n• Legacy System Modernization & DevOps Automation.";
    } else if (
      lower.includes("start") ||
      lower.includes("project") ||
      lower.includes("hire") ||
      lower.includes("contact")
    ) {
      return "Starting a project with us is simple! Click the 'Contact' button in our navigation bar or schedule an exploratory technical architecture audit with our principal engineers. We typically kick off within 48 hours.";
    } else if (
      lower.includes("tech") ||
      lower.includes("stack") ||
      lower.includes("framework") ||
      lower.includes("code")
    ) {
      return "Our engineering stack leverages Next.js 15, React, TypeScript, TailwindCSS, Python (PyTorch/LangChain for AI), Node.js, Kubernetes, AWS/GCP, and Firebase Data Connect for ultra-fast, type-safe backends.";
    } else if (
      lower.includes("price") ||
      lower.includes("cost") ||
      lower.includes("budget") ||
      lower.includes("engagement")
    ) {
      return "We offer 3 flexible engagement models tailored to your business timeline:\n1. Dedicated Engineering Squad (Monthly retainer)\n2. Fixed-Scope Project Delivery (Milestone-based)\n3. Fractional CTO & AI Advisory (Strategic leadership).";
    } else {
      return `Thank you for reaching out! Regarding "${userQuery}", our engineering team designs bespoke systems tailored to your exact technical requirements. Feel free to ask more specific questions or schedule a technical consultation!`;
    }
  };

  const handleSendMessage = (questionText: string) => {
    const text = questionText.trim();
    if (!text) return;

    const time = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    const userMsg: Message = {
      id: Date.now().toString(),
      sender: "user",
      text,
      timestamp: time,
    };

    setMessages((prev) => [...prev, userMsg]);
    setQuery("");
    setChatInput("");
    setIsFocused(false);
    setIsChatActive(true);
    setIsTyping(true);

    // Simulate AI thinking & response
    setTimeout(() => {
      const responseText = generateAIResponse(text);
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: "ai",
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 800);
  };

  const handleResetChat = () => {
    setIsChatActive(false);
    setMessages([]);
    setQuery("");
    setChatInput("");
    setIsFocused(false);
  };

  return (
    <section suppressHydrationWarning className="relative w-full z-30 flex justify-center pb-[max(2rem,env(safe-area-inset-bottom))] -mt-[60px] sm:-mt-[78px]">
      {/* Sleek Upward Curved Tab Container Attached to 30% Lower Section */}
      <div className="w-full max-w-3xl bg-[#fafafa] rounded-t-[32px] sm:rounded-t-[44px] rounded-b-none p-3 sm:p-4 flex flex-col items-center justify-center">
        <div className="w-full flex flex-col items-center relative" ref={searchContainerRef}>
          {/* STATE 1: INITIAL SEARCH BAR & FREQUENTLY ASKED QUESTIONS (Static - Zero Movement on Refresh) */}
          {!isChatActive && (
            <div className="w-full flex flex-col items-center relative">
              {/* Search Bar Form */}
              <form
                suppressHydrationWarning
                autoComplete="off"
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage(query);
                }}
                className="relative w-full h-12 sm:h-[54px] flex items-center bg-white border-[2.5px] border-gray-400 focus-within:border-[#0575b5] rounded-full transition-colors duration-300 group px-1 sm:px-1.5"
              >
                {/* Left Profile Circle Avatar (Full 3D CuteChatbot Size Increased) */}
                <div className="relative w-12 h-12 sm:w-13.5 sm:h-13.5 rounded-full border-[2.5px] border-[#0575b5] bg-white flex-shrink-0 flex items-center justify-center overflow-hidden ml-0.5 mr-1.5 -translate-x-2.5 sm:-translate-x-3">
                  <svg viewBox="0 -8 100 100" className="w-[105%] h-[105%] overflow-visible">
                    <defs>
                      <radialGradient id="avatarWhiteGrad" cx="35%" cy="30%" r="70%">
                        <stop offset="0%" stopColor="#ffffff" />
                        <stop offset="65%" stopColor="#f1f5f9" />
                        <stop offset="100%" stopColor="#cbd5e1" />
                      </radialGradient>
                      <linearGradient id="avatarVisorGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#38bdf8" />
                        <stop offset="50%" stopColor="#0575b5" />
                        <stop offset="100%" stopColor="#024e7b" />
                      </linearGradient>
                    </defs>

                    {/* 3D Body Shoulders */}
                    <path
                      d="M 16 100 C 16 54, 84 54, 84 100 Z"
                      fill="url(#avatarWhiteGrad)"
                      stroke="#94a3b8"
                      strokeWidth="0.8"
                    />

                    {/* Animated Tilting Head & Visor Group */}
                    <motion.g
                      animate={{ rotate: [-6, 6, -6], y: [-0.5, 0.5, -0.5] }}
                      transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                      style={{ transformOrigin: "50px 45px" }}
                    >
                      {/* Antennas */}
                      <line x1="43" y1="24" x2="43" y2="11" stroke="#cbd5e1" strokeWidth="2.2" strokeLinecap="round" />
                      <circle cx="43" cy="9" r="3.5" fill="url(#avatarWhiteGrad)" stroke="#94a3b8" strokeWidth="0.9" />
                      <circle cx="41.8" cy="7.8" r="1.1" fill="#ffffff" />

                      <line x1="57" y1="24" x2="57" y2="11" stroke="#cbd5e1" strokeWidth="2.2" strokeLinecap="round" />
                      <circle cx="57" cy="9" r="3.5" fill="url(#avatarWhiteGrad)" stroke="#94a3b8" strokeWidth="0.9" />
                      <circle cx="55.8" cy="7.8" r="1.1" fill="#ffffff" />

                      {/* Head Base Pillow Shape & Ears */}
                      <circle cx="23" cy="42" r="8" fill="url(#avatarWhiteGrad)" stroke="#94a3b8" strokeWidth="0.8" />
                      <circle cx="77" cy="42" r="8" fill="url(#avatarWhiteGrad)" stroke="#94a3b8" strokeWidth="0.8" />

                      <rect
                        x="22"
                        y="22"
                        width="56"
                        height="38"
                        rx="18"
                        fill="url(#avatarWhiteGrad)"
                        stroke="#94a3b8"
                        strokeWidth="0.8"
                      />

                      {/* Primary Brand Blue Visor Screen */}
                      <rect
                        x="31"
                        y="30"
                        width="38"
                        height="22"
                        rx="11"
                        fill="url(#avatarVisorGrad)"
                        stroke="#0284c7"
                        strokeWidth="0.9"
                      />

                      {/* Glowing Cyan Eyes */}
                      <circle cx="42" cy="41" r="3.8" fill="#00f0ff" />
                      <circle cx="58" cy="41" r="3.8" fill="#00f0ff" />
                      <circle cx="40.8" cy="39.8" r="1.2" fill="#ffffff" />
                      <circle cx="56.8" cy="39.8" r="1.2" fill="#ffffff" />
                    </motion.g>
                  </svg>
                </div>

                {/* Input Field */}
                <div className="relative flex-1 flex items-center h-full">
                  {!query && (
                    <div className="absolute left-0 pointer-events-none flex items-center gap-1.5 text-lg sm:text-xl font-medium select-none">
                      <span className="text-gray-900 font-medium">Ask</span>
                      <span className="text-[#0575b5] font-medium">Coda</span>
                    </div>
                  )}

                  <input
                    suppressHydrationWarning
                    autoComplete="off"
                    type="text"
                    value={query}
                    onFocus={() => setIsFocused(true)}
                    onBlur={handleInputBlur}
                    onChange={(e) => setQuery(e.target.value)}
                    className="w-full bg-transparent text-gray-900 text-lg sm:text-xl font-medium focus:outline-none pr-3 placeholder-transparent"
                    placeholder="Ask Coda"
                  />
                </div>

                {/* Right Side Search & AI Sparkle Icon */}
                <button
                  type="submit"
                  disabled={!query.trim()}
                  className={`flex-shrink-0 flex items-center justify-center p-2 transition-all duration-300 mr-1 ${
                    query.trim().length > 0
                      ? "opacity-100 text-[#0575b5] cursor-pointer"
                      : "opacity-65 text-gray-500 cursor-default"
                  }`}
                  aria-label="Search with Coda AI"
                >
                  <svg viewBox="0 0 48 48" className="w-9 h-9 sm:w-10 sm:h-10 fill-current transition-colors duration-300">
                    <circle cx="17" cy="21" r="8.5" fill="none" stroke="currentColor" strokeWidth="2.8" />
                    <line x1="23.5" y1="27.5" x2="31" y2="35" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
                    <path d="M 37 18 Q 37 11 47 11 Q 37 11 37 4 Q 37 11 27 11 Q 37 11 37 18 Z" fill="currentColor" />
                    <path d="M 43 31.5 Q 43 26 50 26 Q 43 26 43 20.5 Q 43 26 36 26 Q 43 26 43 31.5 Z" fill="currentColor" />
                  </svg>
                </button>
              </form>

              {/* FREQUENTLY ASKED QUESTIONS */}
              <AnimatePresence>
                {isFocused && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="w-full mt-4 pt-3 border-t border-slate-200/60"
                  >
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2.5 px-1">
                      <HelpCircle className="w-3.5 h-3.5 text-[#0575b5]" />
                      <span>Frequently Asked Questions</span>
                    </div>

                    <div className="flex flex-col space-y-1">
                      {faqQuestions.map((q, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleSendMessage(q)}
                          className="flex items-center justify-between w-full text-left py-2 px-2.5 rounded-lg hover:bg-slate-200/50 text-slate-800 text-sm sm:text-base font-medium transition-colors group cursor-pointer"
                        >
                          <span className="flex items-center gap-2.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#0575b5]" />
                            <span>{q}</span>
                          </span>
                          <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#0575b5] group-hover:translate-x-1 transition-all" />
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* STATE 2: FIXED BOTTOM CHAT BOX (Pinned Exactly to Screen Bottom on PC & Mobile) */}
          {isChatActive && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="w-full h-[420px] sm:h-[460px] max-h-[82svh] sm:max-h-[82vh] flex flex-col pt-1 justify-between"
            >
              {/* Fixed Top Action Bar (No Border Line, Bigger Cross Icon Button) */}
              <div className="flex-shrink-0 flex items-center justify-between pb-2 mb-2">
                <div className="flex items-center gap-2.5">
                  {/* Same 3D CuteChatbot Avatar in Header (Bigger Size) */}
                  <div className="relative w-10.5 h-10.5 sm:w-11.5 sm:h-11.5 rounded-full border-[2.2px] border-[#0575b5] bg-white flex-shrink-0 flex items-center justify-center overflow-hidden">
                    <svg viewBox="0 -8 100 100" className="w-[105%] h-[105%] overflow-visible">
                      <defs>
                        <radialGradient id="hdrWhiteGrad" cx="35%" cy="30%" r="70%">
                          <stop offset="0%" stopColor="#ffffff" />
                          <stop offset="65%" stopColor="#f1f5f9" />
                          <stop offset="100%" stopColor="#cbd5e1" />
                        </radialGradient>
                        <linearGradient id="hdrVisorGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#38bdf8" />
                          <stop offset="50%" stopColor="#0575b5" />
                          <stop offset="100%" stopColor="#024e7b" />
                        </linearGradient>
                      </defs>
                      <path d="M 16 100 C 16 54, 84 54, 84 100 Z" fill="url(#hdrWhiteGrad)" stroke="#94a3b8" strokeWidth="0.8" />
                      <motion.g
                        animate={{ rotate: [-6, 6, -6], y: [-0.5, 0.5, -0.5] }}
                        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                        style={{ transformOrigin: "50px 45px" }}
                      >
                        <line x1="43" y1="24" x2="43" y2="11" stroke="#cbd5e1" strokeWidth="2.2" strokeLinecap="round" />
                        <circle cx="43" cy="9" r="3.5" fill="url(#hdrWhiteGrad)" stroke="#94a3b8" strokeWidth="0.9" />
                        <circle cx="41.8" cy="7.8" r="1.1" fill="#ffffff" />
                        <line x1="57" y1="24" x2="57" y2="11" stroke="#cbd5e1" strokeWidth="2.2" strokeLinecap="round" />
                        <circle cx="57" cy="9" r="3.5" fill="url(#hdrWhiteGrad)" stroke="#94a3b8" strokeWidth="0.9" />
                        <circle cx="55.8" cy="7.8" r="1.1" fill="#ffffff" />
                        <circle cx="23" cy="42" r="8" fill="url(#hdrWhiteGrad)" stroke="#94a3b8" strokeWidth="0.8" />
                        <circle cx="77" cy="42" r="8" fill="url(#hdrWhiteGrad)" stroke="#94a3b8" strokeWidth="0.8" />
                        <rect x="22" y="22" width="56" height="38" rx="18" fill="url(#hdrWhiteGrad)" stroke="#94a3b8" strokeWidth="0.8" />
                        <rect x="31" y="30" width="38" height="22" rx="11" fill="url(#hdrVisorGrad)" stroke="#0284c7" strokeWidth="0.9" />
                        <circle cx="42" cy="41" r="3.8" fill="#00f0ff" />
                        <circle cx="58" cy="41" r="3.8" fill="#00f0ff" />
                        <circle cx="40.8" cy="39.8" r="1.2" fill="#ffffff" />
                        <circle cx="56.8" cy="39.8" r="1.2" fill="#ffffff" />
                      </motion.g>
                    </svg>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-base font-medium text-slate-900">Coda AI Assistant</span>
                    </div>
                    <span className="text-xs text-slate-500">Live Enterprise Intelligence Thread</span>
                  </div>
                </div>

                {/* Bigger Cross Icon Close Button (Cursor Pointer Only, No Hover Background) */}
                <button
                  onClick={handleResetChat}
                  className="p-1.5 sm:p-2 text-slate-600 cursor-pointer"
                  aria-label="Close Chat & Return to Search"
                  title="Close Chat & Return to Search"
                >
                  <X className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2.5]" />
                </button>
              </div>

              {/* Scrollable Conversation Thread (Hidden Scrollbar, Smooth Internal Scrolling) */}
              <div
                ref={chatThreadRef}
                className="flex-1 space-y-4 py-2 px-1 overflow-y-auto min-h-0 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
              >
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex items-start ${
                      msg.sender === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    {/* Message Bubble (No Avatar Icons) */}
                    <div
                      className={`max-w-[85%] sm:max-w-[78%] rounded-2xl px-4 py-3 text-sm sm:text-base leading-relaxed ${
                        msg.sender === "user"
                          ? "bg-[#0575b5] text-white rounded-tr-none font-medium shadow-sm"
                          : "bg-white text-slate-800 border border-slate-200/80 rounded-tl-none font-normal shadow-sm whitespace-pre-line"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </motion.div>
                ))}

                {/* AI Typing Indicator */}
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex items-center gap-2 text-slate-500 text-xs sm:text-sm pl-2"
                  >
                    <Bot className="w-4 h-4 text-[#0575b5] animate-bounce" />
                    <span>Coda AI is formulating response...</span>
                  </motion.div>
                )}

                <div ref={chatBottomRef} />
              </div>

              {/* Fixed Bottom Sticky Chat Input Bar (No Shadow, Safe Area Inset for iPhone Safari Bottom Bar) */}
              <form
                suppressHydrationWarning
                autoComplete="off"
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage(chatInput);
                }}
                className="flex-shrink-0 mt-2 pt-1 pb-[max(0.5rem,env(safe-area-inset-bottom))] flex items-center gap-2 bg-[#fafafa]"
              >
                <input
                  suppressHydrationWarning
                  autoComplete="off"
                  type="text"
                  value={chatInput}
                  onBlur={handleInputBlur}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Ask Coda AI anything..."
                  className="flex-1 bg-white border border-slate-300 text-slate-900 text-base sm:text-base font-medium rounded-full px-4 py-2.5 focus:outline-none focus:border-[#0575b5] transition-colors"
                />
                <button
                  type="submit"
                  disabled={!chatInput.trim() || isTyping}
                  className={`p-1.5 transition-all flex items-center justify-center ${
                    chatInput.trim() && !isTyping
                      ? "text-[#0575b5] cursor-pointer hover:scale-105"
                      : "text-slate-400 cursor-default opacity-60"
                  }`}
                  aria-label="Send Message"
                >
                  <svg viewBox="0 0 32 32" className="w-7 h-7 sm:w-8 sm:h-8 fill-current">
                    {/* Top Wing */}
                    <path d="M 5 4 L 28 16 L 11 15 Z" />
                    {/* Bottom Wing */}
                    <path d="M 5 28 L 28 16 L 11 17 Z" />
                  </svg>
                </button>
              </form>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
