"use client";

import { useEffect, useState, useRef } from "react";
import { useInView } from "framer-motion";
import {
  IdCard,
  Megaphone,
  Presentation,
  AppWindow,
  Smartphone,
  ChevronRight,
} from "lucide-react";

const services = [
  {
    icon: IdCard,
    title: "Branding",
    desc: "Crafting Memorable Brands to Leave a Lasting Impression",
    color: "#0575b5",
  },
  {
    icon: Megaphone,
    title: "Marketing",
    desc: "Expanding Horizons and Driving Results through Strategic Marketing",
    color: "#0575b5",
  },
  {
    icon: Presentation,
    title: "Strategy",
    desc: "Unlocking Growth Opportunities with Strategic Planning",
    color: "#0575b5",
  },
  {
    icon: AppWindow,
    title: "Web Design",
    desc: "Building Engaging and Responsive Websites that Captivate Audiences",
    color: "#0575b5",
  },
  {
    icon: Smartphone,
    title: "UI & UX",
    desc: "Creating Seamless User Experiences for Intuitive Digital Solutions",
    color: "#0575b5",
  },
];

// Performant high-fps CountUp component triggered when scrolled into viewport (Ref-based for 0 re-renders)
interface CountUpProps {
  to: number;
  suffix?: string;
  duration?: number;
}

function CountUp({ to, suffix = "", duration = 900 }: CountUpProps) {
  const elementRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(elementRef, { once: true, margin: "-40px" });
  const animatedRef = useRef(false);

  useEffect(() => {
    if (!isInView || animatedRef.current) return;
    animatedRef.current = true;

    const element = elementRef.current;
    if (!element) return;

    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      // Cubic ease-out deceleration curve
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const currentCount = Math.round(easeProgress * to);
      
      element.innerText = `${currentCount}${suffix}`;
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        element.innerText = `${to}${suffix}`;
      }
    };
    window.requestAnimationFrame(step);
  }, [isInView, to, suffix, duration]);

  return (
    <span ref={elementRef}>
      0{suffix}
    </span>
  );
}

export default function ServicesPortfolioSection() {
  return (
    <section id="work" className="w-full bg-[#fafafa]">
      {/* Top Section: Heading + Service Grid */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 sm:pt-24 pb-14 sm:pb-20">
        {/* Big Heading */}
        <h2 className="text-[clamp(3.5rem,9.5vw,7.5rem)] font-normal tracking-tight text-slate-900 leading-[1.02] mb-14 sm:mb-20">
          Services
          <br />
          <span className="text-[#0575b5]">&amp; Portfolio</span>
        </h2>

        {/* 3-Column Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10 sm:gap-y-14">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="group cursor-pointer"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <Icon className="w-6 h-6 sm:w-7 h-7 text-slate-800 group-hover:text-[#0575b5] transition-colors duration-300 stroke-[1.8]" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-normal text-slate-900 mb-1.5 group-hover:text-[#0575b5] transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-light">
                      {service.desc}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}

          {/* "See all Services" Card */}
          <div className="group cursor-pointer">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 mt-1">
                <ChevronRight className="w-6 h-6 sm:w-7 h-7 text-slate-800 group-hover:text-[#0575b5] group-hover:translate-x-1 transition-all duration-300 stroke-[2]" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-normal text-slate-900 mb-1.5 group-hover:text-[#0575b5] transition-colors duration-300">
                  See all Services
                </h3>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-light">
                  Explore Our Complete Range of Services
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Achievement Section (Bluish Logo Color - #0575b5) */}
      <div className="w-full bg-[#0575b5] py-10 sm:py-14 overflow-hidden text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            
            {/* Left Column: Title styled exactly like Services / About */}
            <div className="lg:col-span-5">
              <h2 className="text-[clamp(3.5rem,8.5vw,6rem)] font-normal tracking-tight text-white leading-[1.02]">
                Progress
                <br />
                <span className="text-white/80">in Numbers</span>
              </h2>
            </div>

            {/* Right Column: Stats List with Clean Large White Text (Single row on mobile) */}
            <div className="lg:col-span-7 grid grid-cols-3 gap-3 sm:gap-10">
              
              {/* Stat 1 */}
              <div className="flex flex-col">
                <span className="text-[clamp(1.8rem,7vw,5rem)] sm:text-7xl lg:text-8xl font-light tracking-tight leading-none text-white">
                  <CountUp to={10} suffix="+" />
                </span>
                <span className="text-xs sm:text-base lg:text-lg text-white/85 font-light leading-relaxed mt-2 sm:mt-4">
                  Projects in Development
                </span>
              </div>

              {/* Stat 2 */}
              <div className="flex flex-col">
                <span className="text-[clamp(1.8rem,7vw,5rem)] sm:text-7xl lg:text-8xl font-light tracking-tight leading-none text-white">
                  <CountUp to={8} suffix="+" />
                </span>
                <span className="text-xs sm:text-base lg:text-lg text-white/85 font-light leading-relaxed mt-2 sm:mt-4 sm:whitespace-nowrap">
                  Potential Clients Engaged
                </span>
              </div>

              {/* Stat 3 */}
              <div className="flex flex-col">
                <span className="text-[clamp(1.8rem,7vw,5rem)] sm:text-7xl lg:text-8xl font-light tracking-tight leading-none text-white">
                  <CountUp to={12} suffix="+" />
                </span>
                <span className="text-xs sm:text-base lg:text-lg text-white/85 font-light leading-relaxed mt-2 sm:mt-4">
                  Months of<br className="block sm:hidden" /> Expertise
                </span>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
