"use client";

import { useState, useEffect, useRef } from "react";
import * as THREE from "three";

export default function ProcessSection() {
  const [activeStep, setActiveStep] = useState(-1);
  const [isMobile, setIsMobile] = useState(false);
  const activeStepRef = useRef(-1);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const trailPathRef = useRef<SVGPathElement | null>(null);
  const stepRefs = useRef<(HTMLSpanElement | null)[]>([]);

  // Ordered steps
  const allSteps = [
    { number: "01", title: "Discovery & Ideation", desc: "Vision mapping, requirement exploration, & user-centric design strategy.", mobileDesc: "Deep-dive vision mapping sessions, stakeholder interviews, requirement exploration workshops, competitive landscape analysis, and user-centric design strategy tailored to your business goals." },
    { number: "02", title: "Strategic Pathfinding", desc: "Feasibility studies, cloud architecture, & ROI optimization roadmap.", mobileDesc: "Comprehensive feasibility studies, cloud architecture blueprints, technology stack evaluation, risk assessment frameworks, and ROI optimization roadmaps aligned with long-term growth." },
    { number: "03", title: "Build & Engineer", desc: "Precision full-stack code, microservices, & custom AI model integration.", mobileDesc: "Precision full-stack engineering, scalable microservices architecture, custom AI model integration, automated testing pipelines, and continuous delivery workflows built for enterprise reliability." },
    { number: "04", title: "Launch & Scale", desc: "Zero-downtime deployment, real-time monitoring, & global scaling.", mobileDesc: "Zero-downtime deployment orchestration, real-time performance monitoring, auto-scaling infrastructure, global CDN distribution, and 24/7 operational support for seamless growth." },
  ];

  const wirePathDesktop = "M 985,154 C 985,238 850,268 850,334 L 30,334";
  const wirePathMobile = "M 100,20 L 100,460";
  const [currentPathD, setCurrentPathD] = useState(wirePathDesktop);

  // Detect mobile vs desktop
  useEffect(() => {
    const check = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      setCurrentPathD(mobile ? wirePathMobile : wirePathDesktop);
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // ── Desktop-only Three.js 3D Rocket ──
  useEffect(() => {
    if (isMobile) return; // Skip WebGL entirely on mobile
    if (!canvasRef.current || !containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;
    let renderer: THREE.WebGLRenderer | null = null;

    try {
      renderer = new THREE.WebGLRenderer({
        canvas: canvasRef.current,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    camera.position.set(0, 0, 100);

    scene.add(new THREE.AmbientLight(0xffffff, 1.2));
    const dirLight = new THREE.DirectionalLight(0x38bdf8, 2.5);
    dirLight.position.set(100, 100, 200);
    scene.add(dirLight);
    const ptLight = new THREE.PointLight(0x0575b5, 3, 300);
    ptLight.position.set(-50, -50, 50);
    scene.add(ptLight);

    const rocketGroup = new THREE.Group();
    const rocketBodyContainer = new THREE.Group();
    rocketGroup.add(rocketBodyContainer);

    // Body
    const bodyMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(2.2, 3.2, 12, 32),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.3, roughness: 0.2 })
    );
    rocketBodyContainer.add(bodyMesh);

    // Nose
    const noseMesh = new THREE.Mesh(
      new THREE.ConeGeometry(2.2, 6, 32),
      new THREE.MeshStandardMaterial({ color: 0x0575b5, metalness: 0.5, roughness: 0.1 })
    );
    noseMesh.position.y = 9;
    rocketBodyContainer.add(noseMesh);

    // Fins
    const finMat = new THREE.MeshStandardMaterial({ color: 0x024e7b });
    const finGeo = new THREE.BoxGeometry(0.5, 5, 3);
    const fin1 = new THREE.Mesh(finGeo, finMat);
    fin1.position.set(3, -2, 0);
    fin1.rotation.z = -Math.PI / 6;
    rocketBodyContainer.add(fin1);
    const fin2 = new THREE.Mesh(finGeo, finMat);
    fin2.position.set(-3, -2, 0);
    fin2.rotation.z = Math.PI / 6;
    rocketBodyContainer.add(fin2);

    // Window
    const winMesh = new THREE.Mesh(
      new THREE.SphereGeometry(1.2, 16, 16),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0575b5, emissiveIntensity: 0.6, metalness: 0.8 })
    );
    winMesh.position.set(0, 2.5, 2.5);
    rocketBodyContainer.add(winMesh);

    // Engine
    const engMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(2, 1.5, 3, 16),
      new THREE.MeshStandardMaterial({ color: 0x334155 })
    );
    engMesh.position.y = -7.5;
    rocketBodyContainer.add(engMesh);

    // Flame – cyan matching the trail glow
    const flameMesh = new THREE.Mesh(
      new THREE.ConeGeometry(1.6, 5, 16),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.35 })
    );
    flameMesh.rotation.x = Math.PI;
    flameMesh.position.y = -11.5;
    rocketBodyContainer.add(flameMesh);

    // Outer flame glow halo
    const flameGlowMesh = new THREE.Mesh(
      new THREE.ConeGeometry(2.4, 7, 16),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.25 })
    );
    flameGlowMesh.rotation.x = Math.PI;
    flameGlowMesh.position.y = -12.5;
    rocketBodyContainer.add(flameGlowMesh);

    scene.add(rocketGroup);

    const flightDuration = 14000;
    let animId: number;
    const startTime = Date.now();

    const renderLoop = () => {
      const elapsed = (Date.now() - startTime) % flightDuration;
      const progress = elapsed / flightDuration;

      rocketGroup.scale.set(0.95, 0.95, 0.95);

      if (trailPathRef.current) {
        trailPathRef.current.style.strokeDashoffset = `${1000 * (1 - progress)}`;
      }

      rocketBodyContainer.rotation.y += 0.04;
      const pulse = Math.sin(elapsed * 0.02);
      flameMesh.scale.set(1 + pulse * 0.15, 1 + Math.sin(elapsed * 0.03) * 0.25, 1 + pulse * 0.15);
      flameMesh.material.opacity = 0.25 + Math.sin(elapsed * 0.025) * 0.1;
      flameGlowMesh.scale.set(1 + pulse * 0.2, 1 + Math.sin(elapsed * 0.018) * 0.3, 1 + pulse * 0.2);
      flameGlowMesh.material.opacity = 0.12 + Math.sin(elapsed * 0.03) * 0.08;

      if (pathRef.current) {
        const pathLen = pathRef.current.getTotalLength();
        const pt = pathRef.current.getPointAtLength(progress * pathLen);
        const ptNext = pathRef.current.getPointAtLength(Math.min((progress + 0.008) * pathLen, pathLen));
        const vHeight = 2 * Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
        const vWidth = vHeight * camera.aspect;
        rocketGroup.position.set(((pt.x / 1000) - 0.5) * vWidth, -((pt.y / 480) - 0.5) * vHeight, 0);
        const angle = Math.atan2(-(ptNext.y - pt.y), ptNext.x - pt.x);
        rocketGroup.rotation.set(0, 0, 0);
        rocketGroup.rotation.z = angle - Math.PI / 2;
      }

      // Step glow
      if (progress < 0.12) { if (activeStepRef.current !== 0) { activeStepRef.current = 0; setActiveStep(0); } }
      else if (progress >= 0.28 && progress < 0.38) { if (activeStepRef.current !== 1) { activeStepRef.current = 1; setActiveStep(1); } }
      else if (progress >= 0.55 && progress < 0.65) { if (activeStepRef.current !== 2) { activeStepRef.current = 2; setActiveStep(2); } }
      else if (progress >= 0.84 && progress < 0.98) { if (activeStepRef.current !== 3) { activeStepRef.current = 3; setActiveStep(3); } }
      else { if (activeStepRef.current !== -1) { activeStepRef.current = -1; setActiveStep(-1); } }

      renderer!.render(scene, camera);
      animId = requestAnimationFrame(renderLoop);
    };

    renderLoop();

    const handleResize = () => {
      if (!containerRef.current || !renderer) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      renderer?.dispose();
      const gl = renderer?.getContext();
      if (gl) { const ext = gl.getExtension("WEBGL_lose_context"); ext?.loseContext(); }
    };
  }, [isMobile]);

  // ── Mobile-only SVG Rocket Animation (0 WebGL contexts) ──
  useEffect(() => {
    if (!isMobile) return;
    if (!pathRef.current || !trailPathRef.current) return;

    const flightDuration = 14000;
    const startTime = Date.now();
    let animId: number;

    const svgRocket = document.getElementById("svgRocketMobile");
    if (!svgRocket) return;

    const renderLoop = () => {
      const elapsed = (Date.now() - startTime) % flightDuration;
      const progress = elapsed / flightDuration;

      // Trail paint
      if (trailPathRef.current) {
        trailPathRef.current.style.strokeDashoffset = `${1000 * (1 - progress)}`;
      }

      // Position SVG rocket along path
      if (pathRef.current) {
        const pathLen = pathRef.current.getTotalLength();
        const pt = pathRef.current.getPointAtLength(progress * pathLen);
        const ptNext = pathRef.current.getPointAtLength(Math.min((progress + 0.01) * pathLen, pathLen));
        const angle = Math.atan2(ptNext.y - pt.y, ptNext.x - pt.x) * (180 / Math.PI);
        svgRocket.setAttribute("transform", `translate(${pt.x}, ${pt.y}) rotate(${angle})`);
      }

      // Step glow sync
      if (progress < 0.12) { if (activeStepRef.current !== 0) { activeStepRef.current = 0; setActiveStep(0); } }
      else if (progress >= 0.28 && progress < 0.38) { if (activeStepRef.current !== 1) { activeStepRef.current = 1; setActiveStep(1); } }
      else if (progress >= 0.55 && progress < 0.65) { if (activeStepRef.current !== 2) { activeStepRef.current = 2; setActiveStep(2); } }
      else if (progress >= 0.84 && progress < 0.98) { if (activeStepRef.current !== 3) { activeStepRef.current = 3; setActiveStep(3); } }
      else { if (activeStepRef.current !== -1) { activeStepRef.current = -1; setActiveStep(-1); } }

      // Flame flicker – animate both inner + outer flame + glow
      const flameInner = document.getElementById("svgFlameInner");
      const flameOuter = document.getElementById("svgFlameOuter");
      const flameGlow = document.getElementById("svgFlameGlow");
      const t = elapsed * 0.025;
      if (flameInner) {
        const scaleY = 1 + Math.sin(t) * 0.3;
        flameInner.setAttribute("transform", `scale(1, ${scaleY})`);
        flameInner.setAttribute("opacity", `${0.7 + Math.sin(t * 1.3) * 0.25}`);
      }
      if (flameOuter) {
        const scaleY = 1 + Math.sin(t * 0.8) * 0.25;
        flameOuter.setAttribute("transform", `scale(1, ${scaleY})`);
        flameOuter.setAttribute("opacity", `${0.4 + Math.sin(t * 1.5) * 0.2}`);
      }
      if (flameGlow) {
        flameGlow.setAttribute("opacity", `${0.3 + Math.sin(t * 0.7) * 0.15}`);
      }

      animId = requestAnimationFrame(renderLoop);
    };
    renderLoop();
    return () => cancelAnimationFrame(animId);
  }, [isMobile]);

  return (
    <section className="w-full bg-[#fafafa] py-4 sm:py-8 overflow-hidden relative">
      <div ref={containerRef} className="max-w-7xl mx-auto px-5 sm:px-8 py-8 sm:py-12 relative">
        
        {/* Desktop: Three.js 3D Rocket Canvas (hidden on mobile) */}
        {!isMobile && (
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none z-20 block"
          />
        )}

        {/* SVG Layer: Trail + Mobile SVG Rocket */}
        <svg
          className={`absolute inset-0 w-full h-full pointer-events-none block ${isMobile ? "z-30" : "z-10"}`}
          viewBox="0 0 1000 480"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="thrusterPaintGlow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.4" />
              <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="1" />
            </linearGradient>
            <filter id="trailBlur" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            {/* Mobile rocket gradients + filters */}
            <linearGradient id="rocketBodyGrad" x1="0" y1="-14" x2="0" y2="14" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#f1f5f9" />
              <stop offset="40%" stopColor="#e2e8f0" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </linearGradient>
            <linearGradient id="rocketNoseGrad" x1="18" y1="-12" x2="38" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0575b5" />
              <stop offset="100%" stopColor="#024e7b" />
            </linearGradient>
            <linearGradient id="flameGradInner" x1="-28" y1="0" x2="-50" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="30%" stopColor="#7dd3fc" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="flameGradOuter" x1="-24" y1="0" x2="-60" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="windowGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#7dd3fc" />
              <stop offset="60%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#0575b5" />
            </radialGradient>
            <filter id="flameBlur" x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="3" />
            </filter>
          </defs>

          {/* Hidden reference path */}
          <path ref={pathRef} d={currentPathD} fill="none" stroke="transparent" />

          {/* Thruster trail */}
          <path
            ref={trailPathRef}
            d={currentPathD}
            fill="none"
            stroke="url(#thrusterPaintGlow)"
            strokeWidth="4"
            strokeOpacity="0.85"
            strokeDasharray="1000"
            strokeDashoffset="1000"
            strokeLinecap="round"
            filter="url(#trailBlur)"
          />

          {/* ── Mobile SVG Rocket (wider and shorter visually) ── */}
          {isMobile && (
            <g id="svgRocketMobile">
              {/* === Back Thruster Flame === */}
              <ellipse id="svgFlameGlow" cx="-24" cy="0" rx="14" ry="12" fill="#38bdf8" opacity="0.3" filter="url(#flameBlur)" />
              <polygon id="svgFlameOuter" points="-12,0 -40,-8 -28,0 -40,8" fill="url(#flameGradOuter)" opacity="0.5" />
              <polygon id="svgFlameInner" points="-12,0 -26,-4 -20,0 -26,4" fill="url(#flameGradInner)" opacity="0.8" />

              {/* === Rocket Body === */}
              <rect x="-8" y="-15" width="16" height="30" rx="5" fill="#94a3b8" opacity="0.15" transform="translate(1,1)" />
              <rect x="-8" y="-15" width="16" height="30" rx="5" fill="url(#rocketBodyGrad)" stroke="#0575b5" strokeWidth="2.5" />
              <line x1="-2" y1="-15" x2="-2" y2="15" stroke="#cbd5e1" strokeWidth="1" />
              <rect x="-8" y="-2" width="16" height="4" rx="1" fill="#0575b5" opacity="0.08" />

              {/* === Nose Cone === */}
              <polygon points="8,-15 20,0 8,15" fill="url(#rocketNoseGrad)" />
              <polygon points="14,-5 20,0 14,5" fill="#38bdf8" opacity="0.3" />

              {/* === Cockpit Window === */}
              <circle cx="2" cy="0" r="4" fill="url(#windowGlow)" />
              <ellipse cx="1" cy="-1.2" rx="1.5" ry="1" fill="white" opacity="0.4" />

              {/* === Fins === */}
              <polygon points="-8,-15 -18,-24 -8,-4" fill="#024e7b" />
              <polygon points="-8,-15 -14,-20 -8,-6" fill="#0575b5" opacity="0.5" />
              <polygon points="-8,15 -18,24 -8,4" fill="#024e7b" />
              <polygon points="-8,15 -14,20 -8,6" fill="#0575b5" opacity="0.5" />

              {/* === Engine Nozzle === */}
              <rect x="-12" y="-6" width="4" height="12" rx="1" fill="#475569" />
              <rect x="-11.5" y="-4" width="3.5" height="8" rx="1" fill="#334155" />
            </g>
          )}
        </svg>

        {/* --- MOBILE LAYOUT --- */}
        <div className="block lg:hidden relative z-10">
          <div className="relative mb-12">
            <div
              className="absolute left-0 top-0 translate-y-2 text-[clamp(6rem,22vw,14rem)] font-bold text-slate-200/50 leading-none tracking-tight select-none pointer-events-none z-0"
              aria-hidden="true"
            >
              CRAFT
            </div>
            <h2 className="relative z-10 text-[clamp(3.5rem,9.5vw,7.5rem)] font-normal tracking-tight text-slate-900 leading-[1.02] mb-6">
              Your vision.
              <br />
              <span className="text-[#0575b5]">Our craft.</span>
            </h2>
            <p className="relative z-10 text-base sm:text-lg text-slate-600 font-light leading-relaxed">
              Our Dedicated Team of Experts Driven by Creativity, Technical Rigor, and AI Innovation.
            </p>
          </div>

          <div className="space-y-8 relative">
            {allSteps.map((step, idx) => {
              const isActive = activeStep === idx;
              return (
                <div
                  key={step.number}
                  onClick={() => setActiveStep(idx)}
                  className="flex flex-row items-start gap-4 sm:gap-6 cursor-pointer group relative"
                >
                  <div className="flex-shrink-0 w-16 sm:w-20">
                    <span
                      ref={(el) => { stepRefs.current[idx] = el; }}
                      className={`text-5xl sm:text-6xl font-light tracking-tight leading-none transition-all duration-300 inline-block ${
                        isActive
                          ? "text-[#0575b5] scale-105"
                          : "text-slate-900"
                      }`}
                    >
                      {step.number}
                    </span>
                  </div>
                  <div className="flex flex-col py-0.5">
                    <h3
                      className={`text-xl sm:text-2xl font-normal mb-1.5 inline-block origin-left transition-all duration-300 ${
                        isActive
                          ? "text-[#0575b5] scale-105"
                          : "text-slate-900"
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-light">{step.mobileDesc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* --- DESKTOP LAYOUT --- */}
        <div className="hidden lg:block relative z-10">
          <div className="grid grid-cols-12 gap-6 items-center mb-20">
            <div className="col-span-6 flex flex-col justify-center relative">
              <div
                className="absolute left-0 top-0 -translate-y-4 text-[clamp(8rem,22vw,17rem)] font-bold text-slate-200/50 leading-none tracking-tight select-none pointer-events-none z-0"
                aria-hidden="true"
              >
                CRAFT
              </div>
              <h2 className="relative z-10 text-[clamp(3.5rem,9.5vw,7.5rem)] font-normal tracking-tight text-slate-900 leading-[1.02] mb-6">
                Your vision.
                <br />
                <span className="text-[#0575b5]">Our craft.</span>
              </h2>
              <p className="relative z-10 text-lg sm:text-xl text-slate-600 font-light leading-relaxed max-w-xl">
                Our Dedicated Team of Experts Driven by Creativity, Technical Rigor, and AI Innovation.
              </p>
            </div>

            <div
              onClick={() => setActiveStep(0)}
              className="col-span-6 ml-auto max-w-xs translate-x-24 pl-12 cursor-pointer group flex flex-col justify-center"
            >
              <div className="w-fit mb-2 relative z-10">
                <span
                  className={`text-[clamp(3rem,6vw,4.5rem)] font-light tracking-tight leading-none transition-all duration-300 inline-block relative z-10 ${
                    activeStep === 0
                      ? "text-[#0575b5] scale-105"
                      : "text-slate-900"
                  }`}
                >
                  {allSteps[0].number}
                </span>
              </div>
              <div className="flex flex-col py-2 px-1 relative z-10">
                <h3 className={`text-xl sm:text-2xl font-normal mb-2 inline-block origin-left transition-all duration-300 ${
                  activeStep === 0 ? "text-[#0575b5] scale-105" : "text-slate-900"
                }`}>
                  {allSteps[0].title}
                </h3>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-light">{allSteps[0].desc}</p>
              </div>
            </div>
          </div>

          <div className="pt-4">
            <div className="grid grid-cols-3 gap-12">
              {[allSteps[3], allSteps[2], allSteps[1]].map((step) => {
                const desktopStepIdx = step.number === "04" ? 3 : step.number === "03" ? 2 : 1;
                const isActive = activeStep === desktopStepIdx;
                return (
                  <div key={step.number} onClick={() => setActiveStep(desktopStepIdx)} className="cursor-pointer group flex flex-col justify-start relative">
                    <div className="w-fit mb-2 relative z-10">
                      <span className={`text-[clamp(2.5rem,5vw,3.5rem)] font-light tracking-tight leading-none transition-all duration-300 inline-block relative z-10 ${
                        isActive ? "text-[#0575b5] scale-105" : "text-slate-900"
                      }`}>
                        {step.number}
                      </span>
                    </div>
                    <div className="flex flex-col py-2 px-1 relative z-10">
                      <h3 className={`text-xl sm:text-2xl font-normal mb-2 inline-block origin-left transition-all duration-300 ${
                        isActive ? "text-[#0575b5] scale-105" : "text-slate-900"
                      }`}>
                        {step.title}
                      </h3>
                      <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-light">{step.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </div>

      {/* Scrolling Marquee Strip */}
      <div className="w-full overflow-hidden" style={{ paddingTop: "clamp(40px, 5vw, 80px)", paddingBottom: "clamp(40px, 5vw, 80px)" }}>
        <div className="overflow-hidden" aria-hidden="true">
          <div className="flex w-max animate-marquee-left">
            {[...Array(4)].map((_, i) => (
              <span key={i} className="whitespace-nowrap pr-[0.35em] text-slate-900" style={{ fontSize: "clamp(2.75rem, 11vw, 13rem)", lineHeight: 1.02, letterSpacing: "-0.04em", fontWeight: 500 }}>
                Let&apos;s build something extraordinary together.
              </span>
            ))}
          </div>
        </div>
        <div className="mt-1 hidden overflow-hidden sm:block lg:mt-2" aria-hidden="true">
          <div className="flex w-max animate-marquee-right">
            {[...Array(4)].map((_, i) => (
              <span key={i} className="whitespace-nowrap pr-[0.35em] text-slate-900/60" style={{ fontSize: "clamp(2.75rem, 11vw, 13rem)", lineHeight: 1.02, letterSpacing: "-0.04em", fontWeight: 500 }}>
                Let&apos;s build something extraordinary together.
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
