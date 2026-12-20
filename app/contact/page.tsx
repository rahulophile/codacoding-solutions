"use client";

import { useState, FormEvent } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CheckCircle2 } from "lucide-react";

const SERVICE_OPTIONS = [
  { id: "webDevelopment", label: "Web Development" },
  { id: "appDevelopment", label: "App Development" },
  { id: "aiCloud", label: "AI & Cloud Solutions" },
  { id: "uiux", label: "UI/UX Design" },
  { id: "branding", label: "Branding & Strategy" },
  { id: "digitalMarketing", label: "Digital Marketing" },
];

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [url, setUrl] = useState("");
  const [domain, setDomain] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [otherService, setOtherService] = useState("");
  const [budget, setBudget] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const toggleService = (label: string) => {
    setSelectedServices((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const buildEmailLinks = () => {
    const servicesList = [
      ...selectedServices,
      ...(otherService.trim() ? [`Other: ${otherService.trim()}`] : []),
    ];

    const subject = `Free Consultation Request from ${name || "New Client"}`;
    const body = [
      `Name: ${name || "N/A"}`,
      `Email: ${email || "N/A"}`,
      `Phone No.: ${phoneNumber || "N/A"}`,
      `Website / Social Link: ${url || "N/A"}`,
      `Domain / Expertise: ${domain || "N/A"}`,
      `Interested Services: ${servicesList.length > 0 ? servicesList.join(", ") : "N/A"}`,
      `Budget: ${budget || "N/A"}`,
      ``,
      `Message:`,
      `${message || "N/A"}`,
    ].join("\n");

    const encodedSubject = encodeURIComponent(subject);
    const encodedBody = encodeURIComponent(body);

    const mailtoUrl = `mailto:codacoding.dev@gmail.com?subject=${encodedSubject}&body=${encodedBody}`;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=codacoding.dev@gmail.com&su=${encodedSubject}&body=${encodedBody}`;

    return { mailtoUrl, gmailUrl };
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const { mailtoUrl, gmailUrl } = buildEmailLinks();
    setSubmitted(true);

    if (typeof window !== "undefined") {
      const isMobileDevice = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
      if (isMobileDevice) {
        window.location.href = mailtoUrl;
      } else {
        window.open(gmailUrl, "_blank", "noopener,noreferrer");
      }
    }
  };

  const { mailtoUrl, gmailUrl } = buildEmailLinks();

  return (
    <main className="min-h-screen bg-[#fafafa] text-slate-900 font-sans selection:bg-[#0575b5] selection:text-white relative flex flex-col">
      <Navbar />

      <div className="flex-1 overflow-hidden bg-[#fafafa] pt-28 pb-16 sm:pt-36 sm:pb-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 relative">
          {/* Header with "Let's Grow" Watermark (matching Services & Portfolio typography) */}
          <div className="relative flex flex-col items-center text-center py-12 sm:py-16 mb-10 sm:mb-14">
            <span
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center whitespace-nowrap text-[140px] sm:text-[220px] xl:text-[280px] font-bold text-slate-200/50 leading-none tracking-tight select-none pointer-events-none z-0"
              aria-hidden="true"
            >
              Let&apos;s Grow
            </span>

            <h1 className="relative z-10 text-[clamp(3.5rem,9.5vw,7.5rem)] font-normal tracking-tight text-slate-900 leading-[1.02] mb-6">
              Unlock Your
              <br />
              <span className="text-[#0575b5]">Growth Potential</span>
            </h1>

            <p className="relative z-10 mx-auto max-w-2xl text-base sm:text-lg text-slate-600 font-light leading-relaxed">
              Struggling to reach your business goals? Let CodaCoding be your partner in success. Answer a few quick questions and we&apos;ll tailor a free consultation to help you achieve breakthrough results.
            </p>
          </div>

          {submitted ? (
            <div className="mx-auto max-w-2xl rounded-2xl border border-[#0575b5]/25 bg-white p-8 sm:p-12 text-center shadow-sm">
              <CheckCircle2 className="mx-auto mb-4 h-14 w-14 text-[#0575b5]" />
              <h2 className="text-xl sm:text-2xl font-normal text-slate-900 mb-3">
                Ready to send, {name || "Partner"}!
              </h2>
              <p className="text-base sm:text-lg text-slate-600 font-light leading-relaxed mb-6">
                Your consultation details have been prefilled for{" "}
                <span className="font-normal text-slate-900">codacoding.dev@gmail.com</span>. If your mail app didn&apos;t open automatically, choose an option below:
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 mb-6">
                <a
                  href={gmailUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#0575b5] px-7 py-2.5 text-base font-normal text-white transition hover:bg-[#04649b]"
                >
                  Open in Gmail
                </a>
                <a
                  href={mailtoUrl}
                  className="rounded-full border border-slate-300 px-7 py-2.5 text-base font-normal text-slate-800 transition hover:border-[#0575b5] hover:text-[#0575b5]"
                >
                  Open in Mail App
                </a>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName("");
                  setEmail("");
                  setPhoneNumber("");
                  setUrl("");
                  setDomain("");
                  setSelectedServices([]);
                  setOtherService("");
                  setBudget("");
                  setMessage("");
                }}
                className="text-sm font-light text-slate-500 underline underline-offset-4 hover:text-slate-800 cursor-pointer"
              >
                Edit or Submit Another Request
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex w-full flex-wrap gap-x-8 gap-y-8 sm:gap-y-10"
            >
              {/* Name */}
              <label className="relative block w-full rounded-md border border-slate-200 px-3 py-2.5 focus-within:border-[#0575b5] focus-within:ring-1 focus-within:ring-[#0575b5] md:w-[calc(50%-1rem)]">
                <input
                  type="text"
                  id="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="peer w-full border-none bg-transparent p-1 text-base sm:text-lg font-light text-slate-900 placeholder-transparent focus:border-transparent focus:outline-none focus:ring-0"
                  placeholder="Name"
                />
                <span className="pointer-events-none absolute left-3 top-0 -translate-y-1/2 bg-[#fafafa] px-1 text-sm font-light text-slate-500 transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-base peer-focus:top-0 peer-focus:text-sm peer-focus:text-[#0575b5]">
                  Name
                </span>
              </label>

              {/* Email */}
              <label className="relative block w-full rounded-md border border-slate-200 px-3 py-2.5 focus-within:border-[#0575b5] focus-within:ring-1 focus-within:ring-[#0575b5] md:w-[calc(50%-1rem)]">
                <input
                  type="email"
                  id="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="peer w-full border-none bg-transparent p-1 text-base sm:text-lg font-light text-slate-900 placeholder-transparent focus:border-transparent focus:outline-none focus:ring-0"
                  placeholder="Email"
                />
                <span className="pointer-events-none absolute left-3 top-0 -translate-y-1/2 bg-[#fafafa] px-1 text-sm font-light text-slate-500 transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-base peer-focus:top-0 peer-focus:text-sm peer-focus:text-[#0575b5]">
                  Email
                </span>
              </label>

              {/* Phone No. */}
              <label className="relative block w-full rounded-md border border-slate-200 px-3 py-2.5 focus-within:border-[#0575b5] focus-within:ring-1 focus-within:ring-[#0575b5] md:w-[calc(50%-1rem)]">
                <input
                  type="tel"
                  id="phoneNumber"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="peer w-full border-none bg-transparent p-1 text-base sm:text-lg font-light text-slate-900 placeholder-transparent focus:border-transparent focus:outline-none focus:ring-0"
                  placeholder="Phone No."
                />
                <span className="pointer-events-none absolute left-3 top-0 -translate-y-1/2 bg-[#fafafa] px-1 text-sm font-light text-slate-500 transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-base peer-focus:top-0 peer-focus:text-sm peer-focus:text-[#0575b5]">
                  Phone No.
                </span>
              </label>

              {/* Website or Social Media Link */}
              <label className="relative block w-full rounded-md border border-slate-200 px-3 py-2.5 focus-within:border-[#0575b5] focus-within:ring-1 focus-within:ring-[#0575b5] md:w-[calc(50%-1rem)]">
                <input
                  type="text"
                  id="url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="peer w-full border-none bg-transparent p-1 text-base sm:text-lg font-light text-slate-900 placeholder-transparent focus:border-transparent focus:outline-none focus:ring-0"
                  placeholder="Website Link or any Social Media Link"
                />
                <span className="pointer-events-none absolute left-3 top-0 -translate-y-1/2 bg-[#fafafa] px-1 text-sm font-light text-slate-500 transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-base peer-focus:top-0 peer-focus:text-sm peer-focus:text-[#0575b5]">
                  Website Link or any Social Media Link
                </span>
              </label>

              {/* Domain / Expertise */}
              <div className="w-full">
                <label htmlFor="domain" className="block text-xl sm:text-2xl font-normal text-slate-900 mb-2">
                  What&apos;s your area of expertise or domain?
                </label>
                <input
                  type="text"
                  id="domain"
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                  placeholder="Education / Medical / Hospitality / SaaS"
                  className="w-full rounded-md border border-slate-200 bg-transparent px-3 py-2.5 text-base sm:text-lg font-light text-slate-900 placeholder:text-slate-400 focus:border-[#0575b5] focus:outline-none focus:ring-1 focus:ring-[#0575b5]"
                />
              </div>

              {/* Services Interested In */}
              <div className="w-full">
                <p className="block text-xl sm:text-2xl font-normal text-slate-900 mb-4">
                  What services are you interested in?
                </p>
                <fieldset>
                  <legend className="sr-only">What services are you interested in?</legend>
                  <div className="space-y-3">
                    {SERVICE_OPTIONS.map((service) => (
                      <label
                        key={service.id}
                        htmlFor={service.id}
                        className="flex cursor-pointer items-center gap-3.5"
                      >
                        <input
                          type="checkbox"
                          id={service.id}
                          checked={selectedServices.includes(service.label)}
                          onChange={() => toggleService(service.label)}
                          className="size-4 rounded border-slate-300 text-[#0575b5] focus:ring-[#0575b5]"
                        />
                        <span className="text-base sm:text-lg font-light text-slate-600 leading-relaxed">
                          {service.label}
                        </span>
                      </label>
                    ))}

                    <label htmlFor="other" className="flex flex-wrap cursor-pointer items-center gap-3 pt-1">
                      <span className="text-base sm:text-lg font-light text-slate-600">Other :</span>
                      <input
                        type="text"
                        id="other"
                        value={otherService}
                        onChange={(e) => setOtherService(e.target.value)}
                        className="rounded-md border border-slate-200 bg-transparent px-3 py-1.5 text-base font-light text-slate-900 placeholder:text-slate-400 focus:border-[#0575b5] focus:outline-none focus:ring-1 focus:ring-[#0575b5]"
                        placeholder="Write Other Service"
                      />
                    </label>
                  </div>
                </fieldset>
              </div>

              {/* Budget */}
              <div className="w-full">
                <label htmlFor="budget" className="block text-xl sm:text-2xl font-normal text-slate-900 mb-2">
                  Do you have a specific budget in mind?
                </label>
                <input
                  type="text"
                  id="budget"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  placeholder="100000 INR"
                  className="w-full rounded-md border border-slate-200 bg-transparent px-3 py-2.5 text-base sm:text-lg font-light text-slate-900 placeholder:text-slate-400 focus:border-[#0575b5] focus:outline-none focus:ring-1 focus:ring-[#0575b5]"
                />
              </div>

              {/* Message */}
              <div className="w-full">
                <label htmlFor="message" className="block text-xl sm:text-2xl font-normal text-slate-900 mb-2">
                  Any Message you want to leave for us?
                </label>
                <textarea
                  id="message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Message"
                  className="w-full rounded-md border border-slate-200 bg-transparent px-3 py-2.5 text-base sm:text-lg font-light text-slate-900 placeholder:text-slate-400 focus:border-[#0575b5] focus:outline-none focus:ring-1 focus:ring-[#0575b5]"
                />
              </div>

              <button
                type="submit"
                className="mx-auto my-4 rounded-full bg-[#0575b5] px-8 py-3 text-lg sm:text-xl font-normal text-white transition-all hover:bg-[#04649b] hover:shadow-xl cursor-pointer"
              >
                Get Free Consultation
              </button>
            </form>
          )}
        </div>
      </div>

      <Footer />
    </main>
  );
}
