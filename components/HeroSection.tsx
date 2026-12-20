"use client";

import { useEffect, useRef, useState } from "react";

interface HeroSectionProps {
  isChatActive?: boolean;
}

export default function HeroSection({ isChatActive = false }: HeroSectionProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoSrc, setVideoSrc] = useState("/heroBG.mp4");

  useEffect(() => {
    const updateSrc = () => {
      setVideoSrc(window.innerWidth < 640 ? "/heroBG-mobile.mp4" : "/heroBG.mp4");
    };
    updateSrc();
    window.addEventListener("resize", updateSrc);
    return () => window.removeEventListener("resize", updateSrc);
  }, []);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.85;
    }
  }, [videoSrc]);

  return (
    <section
      className={`relative w-full overflow-hidden flex items-center justify-center pt-16 bg-[#030914] transition-all duration-500 ease-in-out ${
        isChatActive
          ? "h-[calc(100svh-460px)] sm:h-[calc(100vh-460px)] min-h-[280px]"
          : "h-[72svh] sm:h-[70vh] min-h-[540px] max-h-[760px]"
      }`}
    >
      {/* Responsive 3D Hero Story Video (Portrait for Mobile, Widescreen for Desktop) */}
      <video
        key={videoSrc}
        ref={videoRef}
        src={videoSrc}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover object-center opacity-100 pointer-events-none z-0"
      />

      {/* Subtle Corner Accent Lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-2 stroke-[#0575b5]/25 fill-none" xmlns="http://www.w3.org/2000/svg">
        <path d="M 40 40 L 40 100 L 100 40" strokeWidth="1.5" />
        <path d="M 40 40 L 140 40" strokeWidth="1.5" strokeDasharray="4 4" />
        <circle cx="40" cy="40" r="3" fill="#0575b5" />
      </svg>

      {/* Subtle Bottom Edge Blend */}
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#030914]/70 to-transparent z-3 pointer-events-none" />

      {/* Bottom Glowing Blue Line */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#0575b5] to-transparent z-10" />
    </section>
  );
}
