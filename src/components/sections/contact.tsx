"use client";
import React, { useState, useEffect } from 'react';
import LocationCard from '../LocationCard';
import { Mail, Calendar, ArrowRight, CheckCircle2 } from 'lucide-react';

const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" />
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
      <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold">{label}</span>
      {label2 && <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold">{label2}</span>}
    </div>
    <input
      {...props}
      className="bg-[#11141b] border border-white/10 text-white px-4 py-3 rounded-sm text-xs font-semibold placeholder:text-gray-500 focus:outline-none focus:ring-1 focus:ring-[#00E5FF] focus:border-[#00E5FF] transition-all"
    />
  </div>
);

export default function InitializeConnection() {
  const [activeTab, setActiveTab] = useState<"email" | "calendar">("email");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject] = useState("Website audit request");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash.includes("tab=calendar")) {
        setActiveTab("calendar");
      }
    };

    handleHashChange(); // Run on initial load
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const isFormValid = name.trim() !== "" && email.trim() !== "" && message.trim() !== "";

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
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
      setMessage("");
    } catch {
      setStatus("error");
      setErrorMessage("Unable to send message. Please try again later.");
    }
  };

  return (
    <section id="contact" className="bg-[#05070a] text-white py-24 font-sans text-center">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12 flex flex-col gap-12">

        {/* Title Section */}
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#00E5FF] font-bold">A better next step</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white max-w-4xl leading-tight">
            Ready for a website that works harder?
          </h2>
          <p className="text-gray-400 text-sm max-w-lg mt-1">
            Choose how you'd like to connect. Send us a quick note or book a live strategy session directly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-6">

          {/* Left Main Interactive Container */}
          <div className="md:col-span-3 lg:col-span-4 bg-[#0a0a0a] border border-white/10 p-6 sm:p-8 rounded-[4px] flex flex-col gap-8">
            
            {/* Action Toggle Tabs */}
            <div className="grid grid-cols-2 bg-[#11141b] p-1.5 rounded-md border border-white/5">
              <button
                type="button"
                onClick={() => setActiveTab("email")}
                className={`flex items-center justify-center gap-2 py-3 px-4 rounded text-xs font-bold uppercase tracking-wider transition-all ${
                  activeTab === "email"
                    ? "bg-[#00E5FF] text-black shadow-lg"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <Mail className="w-4 h-4" />
                Send Message
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("calendar")}
                className={`flex items-center justify-center gap-2 py-3 px-4 rounded text-xs font-bold uppercase tracking-wider transition-all ${
                  activeTab === "calendar"
                    ? "bg-[#00E5FF] text-black shadow-lg"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <Calendar className="w-4 h-4" />
                Book Meeting
              </button>
            </div>

            {/* TAB 1: EMAIL CONTACT FORM */}
            {activeTab === "email" && (
              <div className="flex flex-col gap-8 text-left">
                <div className="flex flex-col gap-1">
                  <h3 className="text-xl font-semibold tracking-wide text-white">Tell us what you want to grow</h3>
                  <p className="text-xs text-gray-400">Fill out the details below and we will send a tailored website audit back to your inbox.</p>
                </div>

                <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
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

                  <div className="flex flex-col gap-2 text-left">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold">Your goals</span>
                    <textarea
                      rows={5}
                      placeholder="What would you like more of: calls, sales, bookings, or something else?"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                      className="bg-[#11141b] border border-white/10 text-white p-4 rounded-sm text-xs focus:outline-none focus:ring-1 focus:ring-[#00E5FF] focus:border-[#00E5FF] placeholder:text-gray-500 resize-none transition-all"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "sending" || !isFormValid}
                    className="flex items-center justify-center gap-2.5 bg-[#00E5FF] text-black px-6 py-3.5 rounded-sm text-xs font-bold uppercase tracking-wider hover:bg-[#00c2d9] transition-colors w-full sm:w-auto disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === "sending" ? "Sending..." : "Request my audit"}
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  {status === "success" && (
                    <p className="text-sm text-emerald-400">Thanks! We’ll be in touch within 24 hours.</p>
                  )}
                  {status === "error" && (
                    <p className="text-sm text-rose-400">{errorMessage}</p>
                  )}
                </form>
              </div>
            )}

            {/* TAB 2: GOOGLE CALENDAR EMBED */}
            {activeTab === "calendar" && (
              <div className="flex flex-col gap-6 text-left">
                <div className="flex flex-col gap-1">
                  <h3 className="text-xl font-semibold tracking-wide text-white">Schedule a 1-on-1 Discovery Call</h3>
                  <p className="text-xs text-gray-400">Pick a time that works for you. We'll review your site live during the call.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Call Benefits */}
                  <div className="flex flex-col gap-4 bg-[#11141b] p-5 rounded border border-white/5">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#00E5FF] font-bold">What to expect</span>
                    <ul className="flex flex-col gap-3 text-xs text-gray-300">
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#00E5FF] shrink-0 mt-0.5" />
                        <span>15-minute live website performance breakdown</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#00E5FF] shrink-0 mt-0.5" />
                        <span>Identification of conversion bottlenecks</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#00E5FF] shrink-0 mt-0.5" />
                        <span>Clear roadmap & quote for your custom build</span>
                      </li>
                    </ul>
                  </div>

                  {/* Google Calendar Appointment Schedule Embed */}
                  <div className="lg:col-span-2 bg-[#11141b] rounded border border-white/10 overflow-hidden min-h-[600px]">
                    <iframe
                      src="https://calendar.google.com/calendar/appointments/schedules/AcZssZ1Q75AYrEXAgyN-NXfMM7gEySQ0v8CHuoZ-7qjt_I6tWtBtj55GGEx4q1m0xo89pELJ_GGhe7qT?gv=true"
                      className="w-full h-full min-h-[600px] border-0"
                      title="Google Calendar Appointment Scheduling"
                    />
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* Right Sidebar Section */}
          <div className="md:col-span-3 lg:col-span-2 flex flex-col gap-6">

            {/* Location Card */}
            <div className="bg-[#0a0a0a] border border-white/10 rounded-[4px] flex flex-col gap-5">
              <LocationCard />
            </div>

            {/* Social Links Card */}
            <div className="bg-[#0a0a0a] border border-white/10 p-8 rounded-[4px] flex flex-col gap-6 text-left">
              <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-semibold">Digital Footprint</span>

              <div className="flex flex-col gap-3">
                {[
                  { name: 'GitHub', icon: <GithubIcon />, href: 'https://github.com/hridoy667' },
                  { name: 'LinkedIn', icon: <LinkedinIcon />, href: 'https://www.linkedin.com/in/ali-imam-hridoy-544217271/' },
                  { name: 'Twitter / X', icon: <TwitterIcon />, href: 'https://twitter.com/hridoy667' }
                ].map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-4 bg-[#11141b] hover:bg-[#161a22] p-4 rounded border border-white/5 transition-colors group"
                  >
                    <div className="flex items-center gap-4">
                      {link.icon}
                      <span className="text-sm font-medium text-gray-300 group-hover:text-white">{link.name}</span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-gray-600 group-hover:text-[#00E5FF] group-hover:translate-x-1 transition-all" />
                  </a>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}