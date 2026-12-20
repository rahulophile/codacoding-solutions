"use client";

import React, { useEffect, useRef, useState, Component, type ReactNode } from "react";
import { Cpu, Code2, Users } from "lucide-react";
import dynamic from "next/dynamic";
import * as topojson from "topojson-client";
import * as THREE from "three";

// ── Error boundary for WebGL Globe ──────────────────────────────────
class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: ReactNode; children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

// Dynamically import Globe (Three.js cannot run in SSR)
const Globe = dynamic(
  () => import("react-globe.gl").then((m) => m.default as React.ComponentType<any>),
  {
    ssr: false,
    loading: () => (
      <div className="w-full aspect-square max-w-[480px] rounded-full bg-gradient-to-br from-slate-100 to-slate-200 animate-pulse" />
    ),
  }
);

// WebGL 3D Globe with actual country outlines, grid, and glowing location markers
function InteractiveGlobe() {
  const globeRef = useRef<any>(null);
  const [countries, setCountries] = useState<any[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState(480);

  // Fetch country GeoJSON boundaries
  useEffect(() => {
    fetch("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json")
      .then((res) => res.json())
      .then((worldData) => {
        const geoData = topojson.feature(
          worldData as any,
          (worldData as any).objects.countries
        );
        setCountries((geoData as any).features);
      })
      .catch(() => {});
  }, []);

  // Responsive sizing
  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        setDimensions(containerRef.current.offsetWidth);
      }
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  // Prevent globe zoom on mouse scroll
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const handleWheel = (e: WheelEvent) => { e.stopPropagation(); };
    container.addEventListener("wheel", handleWheel, { capture: true, passive: true });
    return () => container.removeEventListener("wheel", handleWheel, { capture: true });
  }, []);

  // Configure globe controls after mount
  useEffect(() => {
    if (!globeRef.current) return;
    const globe = globeRef.current;
    const initialAltitude = typeof window !== "undefined" && window.innerWidth < 640 ? 1.10 : 1.25;
    globe.pointOfView({ lat: 20, lng: 78, altitude: initialAltitude }, 0);
    const controls = globe.controls();
    if (controls) {
      controls.autoRotate = true;
      controls.autoRotateSpeed = 0.4;
      controls.enableZoom = false;
      controls.zoomSpeed = 0;
      controls.enablePan = false;
      controls.minPolarAngle = Math.PI * 0.25;
      controls.maxPolarAngle = Math.PI * 0.75;
    }
  }, [countries]);

  const markers = [
    { lat: 25.6093, lng: 85.1376, label: "Patna", size: 0.6 },
    { lat: 12.9716, lng: 77.5946, label: "Bengaluru", size: 0.6 },
    { lat: 51.5074, lng: -0.1278, label: "London", size: 0.6 },
    { lat: 18.5204, lng: 73.8567, label: "Pune", size: 0.6 },
  ];

  const arcs = [
    { startLat: 51.5074, startLng: -0.1278, endLat: 25.6093, endLng: 85.1376 },
    { startLat: 51.5074, startLng: -0.1278, endLat: 18.5204, endLng: 73.8567 },
    { startLat: 25.6093, startLng: 85.1376, endLat: 12.9716, endLng: 77.5946 },
    { startLat: 18.5204, startLng: 73.8567, endLat: 12.9716, endLng: 77.5946 },
  ];

  return (
    <div
      ref={containerRef}
      className="relative w-[108%] -ml-[4%] sm:ml-0 sm:w-full aspect-square max-w-none sm:max-w-[720px] mx-auto flex items-center justify-center pointer-events-auto p-0 m-0"
    >
      <div
        className="absolute inset-0 rounded-full pointer-events-none z-0"
        style={{
          background: "radial-gradient(circle, rgba(5,117,181,0.12) 0%, rgba(180,225,250,0.03) 50%, transparent 70%)",
          filter: "blur(20px)",
          transform: "scale(1.02)",
        }}
      />
      <div className="relative z-10 w-full h-full flex items-center justify-center p-0 m-0">
        <WebGLErrorBoundary
          fallback={
            <div className="w-full aspect-square max-w-[480px] rounded-full bg-gradient-to-br from-slate-100 to-slate-200 animate-pulse" />
          }
        >
          <Globe
            ref={globeRef}
            width={dimensions}
            height={dimensions}
            backgroundColor="rgba(0,0,0,0)"
            globeMaterial={
              new THREE.MeshBasicMaterial({
                color: "#d8ecf8",
                transparent: true,
                opacity: 0.22,
                depthWrite: false,
                side: THREE.DoubleSide,
              })
            }
            showAtmosphere={true}
            atmosphereColor="#50a5e6"
            atmosphereAltitude={0.06}
            showGraticules={true}
            graticuleColor={() => "rgba(140, 150, 250, 0.65)"}
            polygonsData={countries}
            polygonCapColor={() => "rgba(5, 117, 181, 0.18)"}
            polygonSideColor={() => "rgba(5, 117, 181, 0.08)"}
            polygonStrokeColor={() => "rgba(2, 78, 123, 0.85)"}
            polygonAltitude={0.005}
            pointsData={markers}
            pointColor={() => "#8c96fa"}
            pointAltitude={0.02}
            pointRadius={0.55}
            pointLabel="label"
            arcsData={arcs}
            arcColor={() => "rgba(140, 150, 250, 0.75)"}
            arcStroke={0.55}
            arcDashLength={0.4}
            arcDashGap={0.2}
            arcDashAnimateTime={3000}
            arcAltitudeAutoScale={0.3}
          />
        </WebGLErrorBoundary>
      </div>
    </div>
  );
}

export default function AboutSection() {
  const pillars = [
    {
      icon: Code2,
      title: "Digital Innovation",
      desc: "Designing high-performance full-stack architectures, secure APIs, and responsive enterprise interfaces optimized for millisecond latencies.",
    },
    {
      icon: Cpu,
      title: "Applied Intelligence",
      desc: "Architecting custom generative AI agent frameworks, RAG (Retrieval-Augmented Generation) pipelines, and intelligent automated workflows.",
    },
    {
      icon: Users,
      title: "Cloud & DevOps",
      desc: "Constructing reliable cloud foundations, automated deployment pipelines, and zero-trust infrastructures that support global scale.",
    },
  ];

  return (
    <section id="about" className="w-full bg-[#fafafa] py-4 sm:py-8 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-center">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <h2 className="text-[clamp(3.5rem,9.5vw,7.5rem)] font-normal tracking-tight text-slate-900 leading-[1.02] mb-6">
              About
              <br />
              <span className="text-[#0575b5]">Us</span>
            </h2>
            <div className="space-y-4 max-w-3xl">
              <p className="text-xl sm:text-2xl text-slate-700 leading-relaxed font-light">
                CodaCoding is a modern software engineering collective. We partner with forward-looking organizations to construct enterprise-grade software foundations, resilient cloud environments, and intelligent AI models that power business transformation at scale.
              </p>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-light">
                By integrating elite technical craftsmanship with practical generative AI systems, we help global enterprises eliminate execution friction, allowing digital products to manifest quickly and scale Seamlessly.
              </p>
            </div>
          </div>
          <div className="lg:col-span-6 flex items-center justify-center p-0 m-0">
            <InteractiveGlobe />
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-slate-200 pt-12">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div key={idx} className="flex items-start gap-4">
                <div className="flex-shrink-0 mt-1">
                  <Icon className="w-6 h-6 sm:w-7 h-7 text-slate-800 stroke-[1.8]" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-normal text-slate-900 mb-1.5">{pillar.title}</h3>
                  <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-light">{pillar.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
