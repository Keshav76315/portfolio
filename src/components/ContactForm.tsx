import React, { useState } from "react";
import { Send, CheckCircle2, Loader2, Mail } from "lucide-react";
import { toast } from "sonner";
import { sound } from "@/utils/sound";

const INQUIRY_TYPES = [
  "Full-time role",
  "Internship",
  "Collaboration",
  "Tech chat",
] as const;

export const ContactForm: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [inquiryType, setInquiryType] = useState<string>("Full-time role");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error("Please fill in your name, email, and message.");
      return;
    }

    const submittedDraft = {
      name,
      email,
      company,
      message,
    };

    setIsSubmitting(true);
    sound.playClick();

    const endpoint =
      import.meta.env.VITE_CONTACT_ENDPOINT ||
      "https://formsubmit.co/ajax/ghaikeshav55@gmail.com";

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: submittedDraft.name.trim(),
          email: submittedDraft.email.trim(),
          company: submittedDraft.company.trim() || "Not specified",
          inquiry_type: inquiryType,
          message: submittedDraft.message.trim(),
          _subject: `[Portfolio] ${inquiryType} — ${submittedDraft.name.trim()}`,
        }),
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      let payload: Record<string, unknown> | null = null;
      try {
        const raw = await res.text();
        payload = raw ? (JSON.parse(raw) as Record<string, unknown>) : null;
      } catch {
        payload = null;
      }

      const isRejectedPayload =
        payload !== null &&
        (payload.success === false ||
          payload.success === "false" ||
          payload.ok === false ||
          Boolean(payload.error));

      if (isRejectedPayload) {
        throw new Error(
          typeof payload?.message === "string"
            ? payload.message
            : "Delivery rejected"
        );
      }

      setSubmitError(false);
      sound.playSuccess();
      setSubmitted(true);
      toast.success("Message sent! I'll get back to you shortly.");
      setName((prev) => (prev === submittedDraft.name ? "" : prev));
      setEmail((prev) => (prev === submittedDraft.email ? "" : prev));
      setCompany((prev) => (prev === submittedDraft.company ? "" : prev));
      setMessage((prev) => (prev === submittedDraft.message ? "" : prev));
    } catch {
      setSubmitError(true);
      toast.error("Direct delivery failed. You can open your mail app or copy my email below.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const mailtoFallbackHref = `mailto:ghaikeshav55@gmail.com?subject=${encodeURIComponent(
    `[${inquiryType}] ${name || "Portfolio Inquiry"}${company ? ` — ${company}` : ""}`
  )}&body=${encodeURIComponent(
    `From: ${name} (${email})\nCompany/Role: ${company || "N/A"}\n\n${message}`
  )}`;

  return (
    <div
      id="contact-form"
      className="rounded-xl border border-white/10 bg-[#18181B]/70 p-6 sm:p-8 shadow-2xl"
    >
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-white/10 pb-5 mb-6">
        <div className="space-y-2 max-w-2xl">
          <span className="font-mono text-[11px] text-[#455CE9] font-bold uppercase tracking-widest block">
            // DIRECT INQUIRY
          </span>
          <h3 className="font-sans font-bold text-xl sm:text-2xl text-[#F3F1EC]">
            Start a conversation
          </h3>
          <p className="font-sans text-sm text-[#AAA8A1] leading-relaxed">
            Got a role in mind, or just want to talk Rust, systems, AI, or the overlap between software and architecture? I’m always up for a good technical conversation or building something together.
          </p>
        </div>
        <span className="font-mono text-[11px] text-[#AAA8A1] shrink-0">
          Typical reply: &lt; 24 hours
        </span>
      </div>

      {submitted ? (
        <div className="py-10 text-center space-y-4">
          <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
          <div className="space-y-1">
            <p className="font-sans font-bold text-lg text-[#F3F1EC]">
              Thanks for reaching out!
            </p>
            <p className="font-mono text-xs text-[#AAA8A1]">
              Your message has been delivered to ghaikeshav55@gmail.com.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="mt-2 px-5 py-2 rounded-full border border-white/15 font-mono text-xs uppercase tracking-wider text-white hover:border-[#455CE9] hover:bg-[#455CE9]/10 transition-colors cursor-pointer"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Inquiry Type Pills */}
          <div className="space-y-2">
            <label className="font-mono text-[10px] uppercase tracking-wider text-[#AAA8A1] font-bold block">
              Inquiry Type
            </label>
            <div className="flex flex-wrap gap-2">
              {INQUIRY_TYPES.map((type) => {
                const active = inquiryType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setInquiryType(type)}
                    className={`px-3.5 py-1.5 rounded-full font-mono text-xs transition-colors cursor-pointer border ${
                      active
                        ? "bg-[#455CE9] text-white border-[#455CE9] font-bold"
                        : "bg-[#262626] text-[#AAA8A1] border-white/10 hover:text-white hover:border-white/25"
                    }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="contact-name" className="font-mono text-[10px] uppercase tracking-wider text-[#AAA8A1] font-bold block">
                Name *
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Doe"
                className="w-full rounded-md bg-[#111113] border border-white/10 px-3.5 py-2.5 text-sm text-[#F3F1EC] placeholder:text-white/25 focus:outline-none focus:border-[#455CE9] transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-email" className="font-mono text-[10px] uppercase tracking-wider text-[#AAA8A1] font-bold block">
                Email *
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jane@company.com"
                className="w-full rounded-md bg-[#111113] border border-white/10 px-3.5 py-2.5 text-sm text-[#F3F1EC] placeholder:text-white/25 focus:outline-none focus:border-[#455CE9] transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-company" className="font-mono text-[10px] uppercase tracking-wider text-[#AAA8A1] font-bold block">
                Company / Role
              </label>
              <input
                id="contact-company"
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Acme — Backend Engineer"
                className="w-full rounded-md bg-[#111113] border border-white/10 px-3.5 py-2.5 text-sm text-[#F3F1EC] placeholder:text-white/25 focus:outline-none focus:border-[#455CE9] transition-colors"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="contact-message" className="font-mono text-[10px] uppercase tracking-wider text-[#AAA8A1] font-bold block">
              Message *
            </label>
            <textarea
              id="contact-message"
              required
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me what you're working on, what you're looking for, or what's on your mind..."
              className="w-full rounded-md bg-[#111113] border border-white/10 px-3.5 py-2.5 text-sm text-[#F3F1EC] placeholder:text-white/25 focus:outline-none focus:border-[#455CE9] transition-colors resize-y"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#455CE9] hover:bg-[#3449c9] disabled:opacity-60 text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors shadow-lg cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </>
              )}
            </button>

            {submitError && (
              <a
                href={mailtoFallbackHref}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[#455CE9] hover:underline font-bold"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Open in Email Client Instead ↗</span>
              </a>
            )}
          </div>
        </form>
      )}
    </div>
  );
};

export default ContactForm;
