"use client";

import { motion } from "framer-motion";

export default function CuteChatbot() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 35, scale: 0.5, rotate: 12 }}
      animate={{ opacity: 1, y: 0, scale: 1, rotate: 32 }}
      exit={{ opacity: 0, y: 35, scale: 0.5, rotate: 12 }}
      transition={{ type: "spring", stiffness: 400, damping: 24 }}
      className="absolute -top-14 -right-4 pointer-events-none z-0 select-none origin-bottom-left"
    >
      {/* 3D Bot Mascot: Head & Body Fully Merged (Touching Seamlessly) */}
      <div className="relative w-14 h-14 filter drop-shadow-[0_10px_20px_rgba(5,117,181,0.25)]">
        <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
          <defs>
            {/* 3D Soft White Body/Head Radial Gradient */}
            <radialGradient id="mergedWhiteGrad" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="65%" stopColor="#f1f5f9" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </radialGradient>

            {/* Primary Brand Blue Visor Gradient (#0575b5) */}
            <linearGradient id="mergedVisorGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="40%" stopColor="#0575b5" />
              <stop offset="100%" stopColor="#024e7b" />
            </linearGradient>

            {/* Cyan Eye Glow */}
            <filter id="mergedEyeGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="1.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Visor Inset Soft Shadow */}
            <filter id="mergedVisorShadow" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#0f172a" floodOpacity="0.4" />
            </filter>
          </defs>

          {/* Antennas */}
          <line x1="43" y1="24" x2="43" y2="11" stroke="#cbd5e1" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="43" cy="9" r="3.5" fill="url(#mergedWhiteGrad)" stroke="#94a3b8" strokeWidth="0.9" />
          <circle cx="41.8" cy="7.8" r="1.1" fill="#ffffff" />

          <line x1="57" y1="24" x2="57" y2="11" stroke="#cbd5e1" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="57" cy="9" r="3.5" fill="url(#mergedWhiteGrad)" stroke="#94a3b8" strokeWidth="0.9" />
          <circle cx="55.8" cy="7.8" r="1.1" fill="#ffffff" />

          {/* Dome Body / Shoulders (Extending Up to Y=50 to Merge Directly into Head) */}
          <path
            d="M 16 100 C 16 50, 84 50, 84 100 Z"
            fill="url(#mergedWhiteGrad)"
            stroke="#94a3b8"
            strokeWidth="0.8"
          />

          {/* Pillow Head Base Merged Directly Over Shoulders */}
          {/* Ear Bumps */}
          <circle cx="23" cy="42" r="8" fill="url(#mergedWhiteGrad)" stroke="#94a3b8" strokeWidth="0.8" />
          <circle cx="77" cy="42" r="8" fill="url(#mergedWhiteGrad)" stroke="#94a3b8" strokeWidth="0.8" />

          {/* Central Pillow Head Shape (Overlapping Body by 10px to Merge Completely) */}
          <rect
            x="22"
            y="22"
            width="56"
            height="38"
            rx="18"
            fill="url(#mergedWhiteGrad)"
            stroke="#94a3b8"
            strokeWidth="0.8"
          />

          {/* Specular White Highlight */}
          <ellipse cx="37" cy="28" rx="8" ry="4" fill="#ffffff" opacity="0.85" transform="rotate(-15 37 28)" />

          {/* Primary Website Color Visor Screen (#0575b5) */}
          <rect
            x="31"
            y="30"
            width="38"
            height="22"
            rx="11"
            fill="url(#mergedVisorGrad)"
            stroke="#0284c7"
            strokeWidth="0.9"
            filter="url(#mergedVisorShadow)"
          />

          {/* Visor Specular Reflection Streak */}
          <path d="M 34 33 Q 50 30 64 35" stroke="#ffffff" strokeWidth="1.1" opacity="0.5" fill="none" />

          {/* Glowing Eyes Inside Visor */}
          <motion.g
            animate={{
              x: [-1.8, 1.8, -1.8],
              y: [-0.8, 0.8, -0.8],
            }}
            transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
          >
            {/* Left Eye */}
            <circle cx="42" cy="41" r="4.2" fill="#bae6fd" filter="url(#mergedEyeGlow)" />
            <circle cx="42" cy="41" r="3" fill="#7dd3fc" />
            <circle cx="40.8" cy="39.8" r="1.2" fill="#ffffff" />

            {/* Right Eye */}
            <circle cx="58" cy="41" r="4.2" fill="#bae6fd" filter="url(#mergedEyeGlow)" />
            <circle cx="58" cy="41" r="3" fill="#7dd3fc" />
            <circle cx="56.8" cy="39.8" r="1.2" fill="#ffffff" />
          </motion.g>
        </svg>
      </div>
    </motion.div>
  );
}
