"use client";

import { motion } from "framer-motion";
import { ArrowRight, Terminal, Cpu, ShieldCheck, Zap, Code2, Sparkles } from "lucide-react";

const metrics = [
  {
    value: "150+",
    label: "Delivery & Engineering Hubs",
  },
  {
    value: "45+",
    label: "Specialized AI & Cloud Labs",
  },
  {
    value: "20K+",
    label: "Clients & Enterprise Products Powered",
  },
  {
    value: "2,200+",
    label: "High-Scale Production Systems Deployed",
  },
];

export default function CapabilitiesSection() {
  return (
    <section className="w-full py-12 lg:py-16 px-4 sm:px-6 bg-[#fafafa]">
      <div className="max-w-7xl mx-auto">
        {/* Main Section Card Box matching reference design */}
        <div className="bg-slate-100/90 border border-slate-200/90 rounded-[32px] sm:rounded-[44px] p-6 sm:p-12 lg:p-16 text-slate-900 shadow-sm relative overflow-hidden">
          {/* Top 2-Column Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Content Area */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.12]">
                Ready for Now.
                <br />
                <span className="text-[#0575b5]">Built for What's Next.</span>
              </h2>

              <p className="text-base sm:text-lg text-slate-700 font-normal leading-relaxed max-w-2xl">
                Codacoding is committed to using our engineering expertise, deep technical experience, and ecosystem of AI innovation to empower enterprise organizations on their transformation journeys.
              </p>

              <p className="text-base sm:text-lg text-slate-700 font-normal leading-relaxed max-w-2xl">
                We harness the power of artificial intelligence, cloud-native architectures, and elite developer talent to drive impactful outcomes at speed and scale—now and for the long haul.
              </p>

              <div className="pt-2">
                <a
                  href="#what-we-do"
                  className="inline-flex items-center gap-3 px-6 py-3.5 bg-white text-slate-900 hover:bg-[#0575b5] hover:text-white rounded-full text-base font-medium shadow-sm border border-slate-200 transition-all duration-300 group cursor-pointer"
                >
                  <span>Learn what we can do for you</span>
                  <ArrowRight className="w-4 h-4 text-slate-700 group-hover:text-white group-hover:translate-x-1 transition-all" />
                </a>
              </div>
            </div>

            {/* Right Column: Pure Code 3D Hologram Engineering Card (No Image) */}
            <div className="lg:col-span-5 flex justify-center w-full">
              <div className="w-full h-full min-h-[380px] sm:min-h-[440px] bg-gradient-to-br from-[#0575b5] via-[#034d79] to-slate-950 rounded-[28px] sm:rounded-[36px] p-6 sm:p-8 text-white relative shadow-2xl overflow-hidden flex flex-col justify-between border border-sky-400/20">
                {/* Background Ambient Radial Glow */}
                <div className="absolute -top-20 -right-20 w-64 h-64 bg-sky-400/30 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-[#0575b5]/40 rounded-full blur-3xl pointer-events-none" />

                {/* Top Code Header Bar */}
                <div className="flex items-center justify-between border-b border-white/15 pb-4 relative z-10">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                    <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-sky-200/90 font-mono bg-white/10 px-3 py-1 rounded-full border border-white/10">
                    <Terminal className="w-3.5 h-3.5 text-sky-300" />
                    <span>codacoding_ai_core.ts</span>
                  </div>
                </div>

                {/* Middle Code Terminal Snippet */}
                <div className="py-6 space-y-3 font-mono text-xs sm:text-sm relative z-10 text-slate-200">
                  <div className="flex items-center gap-2 text-sky-300 font-semibold">
                    <Sparkles className="w-4 h-4 text-sky-400 animate-pulse" />
                    <span>// Enterprise System Architecture</span>
                  </div>
                  <div className="pl-2 border-l-2 border-[#0575b5] space-y-1">
                    <p className="text-slate-300">
                      <span className="text-sky-300 font-bold">export const</span> enterpriseEngine = <span className="text-amber-300">new</span> CodaAI();
                    </p>
                    <p className="text-slate-300">
                      enterpriseEngine.<span className="text-emerald-300">deployAgents</span>(&#123;
                    </p>
                    <p className="pl-4 text-slate-400">
                      scale: <span className="text-rose-300">"Global_Production"</span>,
                    </p>
                    <p className="pl-4 text-slate-400">
                      security: <span className="text-emerald-300">"Zero_Trust_Encrypted"</span>,
                    </p>
                    <p className="pl-4 text-slate-400">
                      latency: <span className="text-sky-300 font-bold">"&lt; 5ms"</span>
                    </p>
                    <p className="text-slate-300">&#125;);</p>
                  </div>
                </div>

                {/* Bottom Live System Metrics Badges */}
                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/15 relative z-10">
                  <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/10 flex items-center gap-2.5">
                    <Cpu className="w-5 h-5 text-sky-300" />
                    <div>
                      <div className="text-[10px] uppercase text-slate-300 tracking-wider">Uptime SLA</div>
                      <div className="text-xs font-bold text-white">99.99% Guaranteed</div>
                    </div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/10 flex items-center gap-2.5">
                    <ShieldCheck className="w-5 h-5 text-emerald-400" />
                    <div>
                      <div className="text-[10px] uppercase text-slate-300 tracking-wider">Security</div>
                      <div className="text-xs font-bold text-white">SOC2 & ISO Ready</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Metrics / Stats Bar (4 Columns Grid) */}
          <div className="mt-14 pt-10 border-t border-slate-300/70 grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {metrics.map((metric, idx) => (
              <div key={idx} className="flex flex-col space-y-1">
                <div className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900">
                  {metric.value}
                </div>
                <div className="text-sm sm:text-base text-slate-600 font-medium leading-snug">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
