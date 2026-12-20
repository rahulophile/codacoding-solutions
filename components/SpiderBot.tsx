"use client";

import { motion } from "framer-motion";

export default function SpiderBot() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 70, scale: 0.6 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 70, scale: 0.6 }}
      transition={{ type: "spring", stiffness: 380, damping: 22 }}
      className="absolute left-[calc(100%+2px)] top-1/2 -translate-y-1/2 pointer-events-none z-50 select-none flex items-center"
    >
      {/* Spider Web Sticking Directly to the Right Wall of Contact Button */}
      <motion.div
        initial={{ opacity: 0, scaleX: 0 }}
        animate={{ opacity: 1, scaleX: 1 }}
        exit={{ opacity: 0, scaleX: 0 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="absolute right-full top-1/2 -translate-y-1/2 w-8 h-10 pointer-events-none origin-right z-40"
      >
        <svg viewBox="0 0 40 40" className="w-full h-full overflow-visible">
          {/* Main Web Shoot Cable Sticking to Right Wall */}
          <line
            x1="40"
            y1="20"
            x2="2"
            y2="20"
            stroke="#0575b5"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Web Spreads & Sticks onto Right Border Wall */}
          <path
            d="M 40 20 L 2 6 M 40 20 L 2 34 M 40 20 L 2 13 M 40 20 L 2 27"
            stroke="#0575b5"
            strokeWidth="1.8"
            strokeOpacity="0.9"
          />

          {/* Web Cross Threads on Right Wall */}
          <path
            d="M 12 9 Q 8 20 12 31 M 24 13 Q 20 20 24 27"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="1.5"
          />

          {/* Web Attachment Sticky Nodes on Right Wall */}
          <circle cx="2" cy="6" r="2.5" fill="#0575b5" />
          <circle cx="2" cy="20" r="3.5" fill="#0575b5" />
          <circle cx="2" cy="34" r="2.5" fill="#0575b5" />
        </svg>
      </motion.div>

      {/* Spider-Bot (Matching Contact Button Outline Colors #0575b5 & #0f172a) */}
      <motion.div
        animate={{
          y: [0, -3, 0],
          rotate: [-2, 4, -2],
        }}
        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        className="relative w-12 h-12 filter drop-shadow-[0_6px_12px_rgba(5,117,181,0.4)]"
      >
        <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
          <defs>
            {/* Dark/Blue Metallic Gradient Matching Contact Outline */}
            <linearGradient id="contactSpiderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="45%" stopColor="#0575b5" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>

            {/* Glowing Eye Filter */}
            <filter id="spiderGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="1.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Spider Legs (Matching #0575b5) */}
          <path d="M 22 38 Q 6 22 12 12" fill="none" stroke="#0575b5" strokeWidth="3" strokeLinecap="round" />
          <path d="M 22 48 Q 2 48 8 62" fill="none" stroke="#0575b5" strokeWidth="3" strokeLinecap="round" />
          <path d="M 22 58 Q 6 74 14 84" fill="none" stroke="#0575b5" strokeWidth="3" strokeLinecap="round" />

          {/* Main Spider Body Frame */}
          <circle cx="52" cy="50" r="25" fill="url(#contactSpiderGrad)" stroke="#0f172a" strokeWidth="2" />

          {/* Specular Highlight */}
          <ellipse cx="40" cy="35" rx="8" ry="4" fill="#ffffff" opacity="0.45" transform="rotate(-20 40 35)" />

          {/* Angular Eyes (Cyan #38bdf8) */}
          <path d="M 34 41 L 48 45 L 40 53 Z" fill="#38bdf8" filter="url(#spiderGlow)" />
          <path d="M 70 41 L 56 45 L 64 53 Z" fill="#38bdf8" filter="url(#spiderGlow)" />

          {/* Spider Chest Emblem */}
          <path d="M 52 48 L 48 56 L 52 62 L 56 56 Z" fill="#38bdf8" />

          {/* Extended Web-Shooting Wrist Pointing at Button's Right Wall */}
          <g transform="translate(20, 50)">
            <motion.g
              animate={{ x: [0, -3, 0] }}
              transition={{ repeat: Infinity, duration: 0.5 }}
            >
              <rect x="-12" y="-4" width="14" height="8" rx="4" fill="#0575b5" stroke="#0f172a" strokeWidth="1.2" />
              <circle cx="-12" cy="0" r="4" fill="#38bdf8" filter="url(#spiderGlow)" />
            </motion.g>
          </g>
        </svg>
      </motion.div>
    </motion.div>
  );
}
