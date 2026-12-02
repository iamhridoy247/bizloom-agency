"use client";
import React, { useState, useEffect } from 'react';
import LocationCard from '../LocationCard';
import { Mail, Calendar, ArrowRight, CheckCircle2, Rocket, TrendingUp } from 'lucide-react';

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-gray-500" aria-hidden="true">
    <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5V10H7v3h2.8v8h3.7z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" />
  </svg>
);

const TwitterIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const InputField = ({ label, label2, ...props }: { label: string; label2?: string } & React.InputHTMLAttributes<HTMLInputElement>) => (
  <div className="flex flex-col gap-2 text-left">
    <div className="flex justify-between items-center">
      <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-semibold">{label}</span>
      {label2 && <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-semibold">{label2}</span>}
    </div>
    <input
      {...props}
      className="bg-[#121824] border border-white/10 text-white px-4 py-3 rounded-sm text-xs font-semibold placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-[#00f2fe] focus:border-[#00f2fe] transition-all"
    />
  </div>
);

type DoorType = "launch" | "grow";

export default function InitializeConnection() {
  const [activeTab, setActiveTab] = useState<"email" | "calendar">("calendar");
  const [selectedDoor, setSelectedDoor] = useState<DoorType>("launch");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.includes("tab=email")) {
        setActiveTab("email");
      } else if (hash.includes("tab=calendar")) {
        setActiveTab("calendar");
      }

      if (hash.includes("door=grow")) {
        setSelectedDoor("grow");
      } else if (hash.includes("door=launch")) {
        setSelectedDoor("launch");
      }
    };

    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const subject =
    selectedDoor === "launch"
      ? "7/14-Day Business Launch Inquiry"
      : "SEO, GEO & Video SEO Growth Inquiry";

  const isFormValid = name.trim() !== "" && email.trim() !== "" && message.trim() !== "";

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    const formattedMessage =
      selectedDoor === "grow" && websiteUrl.trim()
        ? `Track: Grow Existing Site (SEO / GEO / Video SEO)\nCurrent Site: ${websiteUrl}\n\n${message}`
        : `Track: Launch My Business (7/14-Day Package)\n\n${message}`;

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message: formattedMessage }),
      });

      const result = await response.json();
      if (!response.ok) {
        setStatus("error");
        setErrorMessage(result?.error || "Failed to send message.");
        return;
      }

      setStatus("success");
      setName("");
      setEmail("");
      setWebsiteUrl("");
      setMessage("");
    } catch {
      setStatus("error");
      setErrorMessage("Unable to send message. Please try again later.");
    }
  };

  return (
    <div className="bg-[#121824] text-white py-24 font-sans text-center border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12 flex flex-col gap-12">

        {/* Title Section: Outcome-Focused & Two-Door Aware */}
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="eyebrow">
            Launch • Get Found • Grow
          </span>
          <h2 className="font-grotesk text-4xl md:text-5xl font-bold tracking-[-0.03em] text-white max-w-4xl leading-tight">
            Ready to launch fast—or finally get found?
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mt-1 leading-relaxed">
            Book a free 15-minute call or send a quick brief. You&apos;ll leave with a clear timeline, fixed quote, and honest next steps—zero pushy sales pitch.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-6">

          {/* Left Main Interactive Container */}
          <div className="md:col-span-3 lg:col-span-4 h-full bg-[#0a0d14] border border-white/10 p-6 sm:p-8 rounded-[4px] flex flex-col gap-8">
            
            {/* Action Toggle Tabs (Primary CTA: Book Call first, Quick Brief second) */}
            <div className="grid grid-cols-2 bg-[#121824] p-1.5 rounded-md border border-white/10">
              <button
                type="button"
                onClick={() => setActiveTab("calendar")}
                className={`flex items-center justify-center gap-2 py-3 px-4 rounded text-xs font-bold uppercase tracking-wider transition-all ${
                  activeTab === "calendar"
                    ? "bg-[#00f2fe] text-[#061018] shadow-lg"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <Calendar className="w-4 h-4" />
                Book 15-Min Call
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("email")}
                className={`flex items-center justify-center gap-2 py-3 px-4 rounded text-xs font-bold uppercase tracking-wider transition-all ${
                  activeTab === "email"
                    ? "bg-[#00f2fe] text-[#061018] shadow-lg"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <Mail className="w-4 h-4" />
                Send Project Brief
              </button>
            </div>

            {/* TAB 1: GOOGLE CALENDAR EMBED */}
            {activeTab === "calendar" && (
              <div className="flex-1 flex flex-col gap-6 text-left">
                <div className="flex flex-col gap-1">
                  <h3 className="font-grotesk text-xl font-semibold tracking-wide text-white">
                    Book Your Launch or Growth Roadmap Call
                  </h3>
                  <p className="text-xs text-slate-400">
                    Takes under 60 seconds. Pick a slot and we’ll map out your fixed-scope timeline or search visibility plan.
                  </p>
                </div>

                <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Call Benefits */}
                  <div className="flex flex-col gap-4 bg-[#121824] p-5 rounded border border-white/10">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#00f2fe] font-bold">
                      What you walk away with
                    </span>
                    <ul className="flex flex-col gap-3.5 text-xs text-slate-300 leading-relaxed">
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#00f2fe] shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-white">Starting from zero?</strong> A clear 7-day or 14-day launch schedule and exact checklist of what we need from you.
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#00f2fe] shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-white">Already live?</strong> A quick visibility check across Google SEO, AI search (GEO), and video discovery.
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#00f2fe] shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-white">Fixed scope & transparent quote:</strong> No vague retainers or open-ended timelines.
                        </span>
                      </li>
                    </ul>
                  </div>

                  {/* Google Calendar Appointment Schedule Embed */}
                  <div className="lg:col-span-2 bg-[#121824] rounded border border-white/10 overflow-hidden min-h-[460px] h-full">
                    <iframe
                      src="https://calendar.google.com/calendar/appointments/schedules/AcZssZ1Q75AYrEXAgyN-NXfMM7gEySQ0v8CHuoZ-7qjt_I6tWtBtj55GGEx4q1m0xo89pELJ_GGhe7qT?gv=true"
                      className="w-full h-full min-h-[460px] border-0"
                      title="Google Calendar Appointment Scheduling"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: TWO-DOOR INTAKE FORM */}
            {activeTab === "email" && (
              <div className="flex-1 flex flex-col gap-6 text-left">
                <div className="flex flex-col gap-1">
                  <h3 className="font-grotesk text-xl font-semibold tracking-wide text-white">
                    Tell us where your business is right now
                  </h3>
                  <p className="text-xs text-slate-400">
                    Choose your starting point and we’ll reply within 24 hours with a fixed-scope plan and next steps.
                  </p>
                </div>

                {/* Two-Door Selector */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedDoor("launch")}
                    className={`flex items-start gap-3 p-4 rounded-sm border text-left transition-all ${
                      selectedDoor === "launch"
                        ? "bg-[#121824] border-[#00f2fe] ring-1 ring-[#00f2fe]"
                        : "bg-[#121824]/60 border-white/10 hover:border-white/25"
                    }`}
                  >
                    <Rocket className={`w-4 h-4 shrink-0 mt-0.5 ${selectedDoor === "launch" ? "text-[#00f2fe]" : "text-slate-400"}`} />
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-bold text-white">Door 1: Launch My Business</span>
                      <span className="text-[11px] text-slate-400 leading-relaxed">
                        7 or 14-day full launch with SEO, GEO & Video SEO built in.
                      </span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedDoor("grow")}
                    className={`flex items-start gap-3 p-4 rounded-sm border text-left transition-all ${
                      selectedDoor === "grow"
                        ? "bg-[#121824] border-[#00f2fe] ring-1 ring-[#00f2fe]"
                        : "bg-[#121824]/60 border-white/10 hover:border-white/25"
                    }`}
                  >
                    <TrendingUp className={`w-4 h-4 shrink-0 mt-0.5 ${selectedDoor === "grow" ? "text-[#00f2fe]" : "text-slate-400"}`} />
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-bold text-white">Door 2: Grow Existing Site</span>
                      <span className="text-[11px] text-slate-400 leading-relaxed">
                        Audit + roadmap for Google SEO, AI answers (GEO) & Video SEO.
                      </span>
                    </div>
                  </button>
                </div>

                <form className="flex-1 flex flex-col gap-5" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <InputField
                      label="Name"
                      placeholder="Your name"
                      value={name}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
                      required
                    />
                    <InputField
                      label="Email"
                      placeholder="you@yourbusiness.com"
                      type="email"
                      value={email}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                      required
                    />
                  </div>

                  {selectedDoor === "grow" && (
                    <InputField
                      label="Current Website or Channel URL"
                      label2="Optional"
                      placeholder="https://yourbusiness.com"
                      type="url"
                      value={websiteUrl}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setWebsiteUrl(e.target.value)}
                    />
                  )}

                  <div className="flex flex-col gap-2 text-left">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-semibold">
                      {selectedDoor === "launch" ? "What are you launching & by when?" : "What visibility or growth goals matter most?"}
                    </span>
                    <textarea
                      rows={4}
                      placeholder={
                        selectedDoor === "launch"
                          ? "Tell us about your business, target launch date, and whether you already have your logo/copy ready..."
                          : "Tell us where you want more visibility: Google search, AI recommendations (GEO), YouTube/video search, or a full audit..."
                      }
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                      className="bg-[#121824] border border-white/10 text-white p-4 rounded-sm text-xs focus:outline-none focus:ring-1 focus:ring-[#00f2fe] focus:border-[#00f2fe] placeholder:text-slate-500 resize-none transition-all"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "sending" || !isFormValid}
                    className="mt-auto flex items-center justify-center gap-2.5 bg-[#00f2fe] text-[#061018] px-6 py-3.5 rounded-sm text-xs font-bold uppercase tracking-wider hover:bg-[#4facfe] transition-colors w-full sm:w-auto disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === "sending"
                      ? "Sending..."
                      : selectedDoor === "launch"
                      ? "Start my launch plan"
                      : "Request visibility audit"}
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  {status === "success" && (
                    <p className="text-sm text-emerald-400">
                      Received! We’ll review your details and reply within 24 hours with your roadmap.
                    </p>
                  )}
                  {status === "error" && (
                    <p className="text-sm text-rose-400">{errorMessage}</p>
                  )}
                </form>
              </div>
            )}

          </div>

          {/* Right Sidebar Section */}
          <div className="md:col-span-3 lg:col-span-2 h-full flex flex-col gap-6">

            {/* Location Card */}
            <LocationCard />

            {/* Social Links Card */}
            <div className="flex-1 bg-[#0a0d14] border border-white/10 p-8 rounded-[4px] flex flex-col justify-between gap-6 text-left">
              <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-semibold">Digital Footprint</span>

              <div className="flex flex-col gap-3">
                {[
                  { name: 'Facebook', icon: <FacebookIcon />, href: 'https://www.facebook.com/profile.php?id=61597356051954' },
                  { name: 'LinkedIn', icon: <LinkedinIcon />, href: 'https://www.linkedin.com/in/ali-imam-hridoy-544217271/' },
                  { name: 'Twitter / X', icon: <TwitterIcon />, href: 'https://twitter.com/hridoy667' }
                ].map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-4 bg-[#121824] hover:bg-[#162032] p-4 rounded border border-white/5 transition-colors group"
                  >
                    <div className="flex items-center gap-4">
                      {link.icon}
                      <span className="text-sm font-medium text-slate-300 group-hover:text-white">{link.name}</span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-[#00f2fe] group-hover:translate-x-1 transition-all" />
                  </a>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}