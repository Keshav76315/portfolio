import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FileText,
  Copy,
  Check,
  ArrowUpRight,
  ArrowRight,
  Github,
  Linkedin,
  GraduationCap,
  Award,
  Briefcase,
  Code2,
  Layers,
  Share2,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import { useTheme } from "@/context/ThemeContext";
import { sound } from "@/utils/sound";

interface HRModeViewProps {
  onExitHrMode: () => void;
  onJumpToContact: () => void;
}

const FLAGSHIP_BRIEF = [
  {
    title: "Asteria",
    badge: "WIP • Collab w/ Anzal Kabeer",
    summary:
      "Modular Rust browser rendering engine built from scratch (Servo/Ladybird inspired). My focus: wgpu retained GeometryBufferPool, PNG/JPEG RGBA8 decoding, CSS variables/grid layout, and RFC 9110 HTTP streaming bounds.",
    stack: ["Rust", "wgpu", "winit", "HTML/CSS"],
    url: "https://github.com/anzalkabeer/Asteria",
    linkLabel: "Repo ↗",
  },
  {
    title: "turboSH",
    badge: "Complete • Benchmarked",
    summary:
      "Go reverse proxy & security middleware with <1 ms in-process ONNX anomaly detection, LRU caching, rate limiting, and Prometheus/Grafana telemetry (654.9 req/s burst benchmark).",
    stack: ["Go", "Gin", "ONNX", "Docker", "Prometheus"],
    url: "https://github.com/Keshav76315/turboSH",
    secondaryUrl: "https://github.com/Keshav76315/turboSH/blob/main/docs/benchmark_report.md",
    linkLabel: "Repo ↗",
    secondaryLabel: "Benchmarks ↗",
  },
  {
    title: "LawBuddy AI",
    badge: "Complete",
    summary:
      "Offline-first legal research & drafting assistant running local LLMs via Ollama with zero cloud data egress.",
    stack: ["Ollama", "Node.js", "Express.js", "JSON DB"],
    url: "https://github.com/Keshav76315/LawBuddy",
    linkLabel: "Repo ↗",
  },
  {
    title: "Guidon's Eye",
    badge: "Prototype",
    summary:
      "Privacy-first Electron desktop HUD & productivity coach tracking active focus workflows locally.",
    stack: ["Electron", "React 18", "TypeScript", "MongoDB"],
    url: "https://github.com/Keshav76315/guidons-eye",
    linkLabel: "Repo ↗",
  },
];

const CORE_STACK = [
  { group: "Languages", items: "Rust, Go, Python, TypeScript, JavaScript, C++, SQL" },
  { group: "ML & Data", items: "Scikit-learn, TensorFlow, ONNX Runtime, Pandas, OpenCV, Ollama" },
  { group: "Backend & Systems", items: "Go Gin, FastAPI, Node.js, Express, PostgreSQL, MongoDB, wgpu" },
  { group: "Infra & Frontend", items: "Docker, Prometheus, Grafana, AWS, React 18, Electron, Tailwind" },
];

const EXPERIENCE_BRIEF = [
  {
    role: "Freelance Full-Stack Developer",
    org: "Green LeafX",
    period: "Client Project",
    highlight: "Built full-stack sustainability education portal with YouTube API v3 ingestion & cloud deployment.",
  },
  {
    role: "Applied ML Trainee",
    org: "Unified Mentor",
    period: "Mar 2026 – Jun 2026",
    highlight: "Delivered end-to-end preprocessing, feature engineering & model evaluation pipelines in Scikit-learn & Pandas.",
  },
  {
    role: "Architectural Intern",
    org: "Studio Eclecea",
    period: "Apr 2026 – Sep 2026",
    highlight: "Execution-level CAD working drawings, MEP coordination & site inspections (transitioned back to full-time SWE/ML).",
  },
];

const CERT_LINKS = [
  { label: "IBM Data Science", url: "/ds-certificate.pdf" },
  { label: "IBM Full-Stack SWE", url: "/IBM_SWE_Certificate.png" },
  { label: "AWS Cloud Foundations", url: "/AWS-Certificate.pdf" },
  { label: "AI Engineer Path", url: "/AI-eng-certificate.pdf" },
  { label: "SEF Foundations", url: "/SEF-certificate.pdf" },
];

export const HRModeView: React.FC<HRModeViewProps> = ({
  onExitHrMode,
  onJumpToContact,
}) => {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [copied, setCopied] = useState<"email" | "phone" | "link" | null>(null);

  const copyValue = async (text: string, key: "email" | "phone" | "link", label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      sound.playSuccess();
      setCopied(key);
      toast.success(`${label} copied!`);
      setTimeout(() => setCopied((prev) => (prev === key ? null : prev)), 2000);
    } catch {
      toast.error(`Could not copy ${label.toLowerCase()}.`);
    }
  };

  const cardClass = isDark
    ? "bg-[#1A1A1E] border-[#27272A] text-[#F4F4F3]"
    : "bg-white border-[#E3E3E3] text-[#1C1D20]";
  const mutedClass = isDark ? "text-[#A1A1AA]" : "text-[#1C1D20]/70";
  const subtleBoxClass = isDark
    ? "bg-[#141416] border-[#27272A]"
    : "bg-[#F4F4F3] border-[#E3E3E3]";

  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className={`min-h-screen pt-20 sm:pt-24 pb-24 sm:pb-16 px-4 sm:px-8 lg:px-12 transition-colors duration-400 ${
        isDark ? "bg-[#141416] text-[#F4F4F3]" : "bg-[#F4F4F3] text-[#1C1D20]"
      }`}
    >
      <div className="max-w-[1240px] mx-auto space-y-6">
        {/* Top HR Mode Banner */}
        <div className={`rounded-2xl border p-5 sm:p-7 shadow-lg ${cardClass}`}>
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start sm:items-center gap-4 sm:gap-5">
              <div
                className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border shrink-0 flex items-end justify-center ${
                  isDark ? "bg-[#22232A] border-white/10" : "bg-[#E9E7E0] border-black/10"
                }`}
              >
                <img
                  src="/keshav-portrait.png"
                  alt="Keshav Ghai"
                  className="w-full h-full object-contain object-bottom scale-[1.24] origin-bottom"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-500">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Available Immediately
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#455CE9] font-bold">
                    // 25-Second Recruiter Brief
                  </span>
                </div>

                <h1 className="font-sans font-extrabold text-2xl sm:text-4xl tracking-tight leading-none">
                  Keshav Ghai
                </h1>
                <p className={`font-sans text-sm sm:text-base font-medium ${mutedClass}`}>
                  Software &amp; Machine Learning Engineer • Target Roles:{" "}
                  <span className={isDark ? "text-white font-semibold" : "text-[#1C1D20] font-semibold"}>
                    Backend / Full-Stack / ML Engineer
                  </span>{" "}
                  (Remote or Relocation — India / Global)
                </p>
              </div>
            </div>

            {/* Instant Recruiter Actions */}
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="/resume_f.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#455CE9] hover:bg-[#3449c9] text-white font-mono text-xs font-bold uppercase tracking-wider shadow-md transition-colors"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Resume (PDF) ↗</span>
              </a>

              <button
                type="button"
                onClick={() => copyValue("ghaikeshav55@gmail.com", "email", "Email")}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full border font-mono text-xs font-semibold transition-colors cursor-pointer ${subtleBoxClass} hover:border-[#455CE9]`}
                title="Copy email address"
              >
                {copied === "email" ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5 text-[#455CE9]" />}
                <span>ghaikeshav55@gmail.com</span>
              </button>

              <button
                type="button"
                onClick={() => copyValue("+91 76578 05107", "phone", "Phone number")}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full border font-mono text-xs font-semibold transition-colors cursor-pointer ${subtleBoxClass} hover:border-[#455CE9]`}
                title="Copy phone number"
              >
                {copied === "phone" ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5 text-[#455CE9]" />}
                <span>+91 76578 05107</span>
              </button>

              <a
                href="https://github.com/Keshav76315"
                target="_blank"
                rel="noreferrer"
                className={`p-2.5 rounded-full border transition-colors ${subtleBoxClass} hover:border-[#455CE9]`}
                aria-label="GitHub"
                title="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com/in/keshav-ghai"
                target="_blank"
                rel="noreferrer"
                className={`p-2.5 rounded-full border transition-colors ${subtleBoxClass} hover:border-[#455CE9]`}
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() =>
                  copyValue(`${window.location.origin}/?mode=hr`, "link", "HR Brief link")
                }
                className={`inline-flex items-center gap-1.5 px-3 py-2.5 rounded-full border font-mono text-[11px] font-semibold transition-colors cursor-pointer ${subtleBoxClass} hover:border-[#455CE9]`}
                title="Copy shareable HR Mode link"
              >
                {copied === "link" ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Share2 className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">Share Brief</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main 2-Column Executive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Flagship Projects */}
          <div className={`lg:col-span-7 rounded-2xl border p-5 sm:p-6 space-y-5 shadow-md ${cardClass}`}>
            <div className="flex items-center justify-between border-b pb-3 border-inherit">
              <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#455CE9]">
                <Layers className="w-4 h-4" />
                <span>Key Engineering Projects</span>
              </div>
              <span className={`font-mono text-[11px] ${mutedClass}`}>Systems • ML • Full-Stack</span>
            </div>

            <div className="space-y-3.5">
              {FLAGSHIP_BRIEF.map((proj) => (
                <div
                  key={proj.title}
                  className={`p-4 rounded-xl border space-y-2 transition-colors hover:border-[#455CE9]/60 ${subtleBoxClass}`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-sans font-bold text-base sm:text-lg">{proj.title}</h2>
                      <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-[#455CE9]/10 text-[#455CE9] font-semibold">
                        {proj.badge}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 font-mono text-[11px] font-bold">
                      {proj.secondaryUrl && (
                        <a
                          href={proj.secondaryUrl}
                          target="_blank"
                          rel="noreferrer"
                          className={`${mutedClass} hover:text-[#455CE9] transition-colors`}
                        >
                          {proj.secondaryLabel}
                        </a>
                      )}
                      <a
                        href={proj.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[#455CE9] hover:underline"
                      >
                        {proj.linkLabel}
                      </a>
                    </div>
                  </div>

                  <p className={`font-sans text-xs sm:text-sm leading-relaxed ${mutedClass}`}>
                    {proj.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {proj.stack.map((tech) => (
                      <span
                        key={tech}
                        className={`font-mono text-[10px] px-2 py-0.5 rounded border ${
                          isDark ? "bg-[#1A1A1E] border-[#27272A] text-white/90" : "bg-white border-[#E3E3E3] text-[#1C1D20]"
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Live Apps & Additional Repos Strip */}
            <div className={`pt-2 border-t border-inherit flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] ${mutedClass}`}>
              <span className="font-bold uppercase tracking-wider">Also Built:</span>
              <div className="flex flex-wrap gap-3">
                <a href="https://med-safe-1.lovable.app" target="_blank" rel="noreferrer" className="text-[#455CE9] hover:underline font-semibold">
                  MedSafe (Live App ↗)
                </a>
                <a href="https://codechicks.vercel.app" target="_blank" rel="noreferrer" className="text-[#455CE9] hover:underline font-semibold">
                  CodeChicks (Live App ↗)
                </a>
                <a href="https://github.com/Keshav76315/recommendation-engine" target="_blank" rel="noreferrer" className="hover:text-[#455CE9] transition-colors">
                  Rec Engine ↗
                </a>
                <a href="https://github.com/Keshav76315/ML-models" target="_blank" rel="noreferrer" className="hover:text-[#455CE9] transition-colors">
                  TF Suite ↗
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Stack, Experience, Education */}
          <div className="lg:col-span-5 space-y-6">
            {/* Core Stack */}
            <div className={`rounded-2xl border p-5 sm:p-6 space-y-4 shadow-md ${cardClass}`}>
              <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#455CE9] border-b pb-3 border-inherit">
                <Code2 className="w-4 h-4" />
                <span>Core Technical Stack</span>
              </div>
              <div className="space-y-3">
                {CORE_STACK.map((row) => (
                  <div key={row.group} className="space-y-0.5">
                    <span className="font-mono text-[10px] uppercase tracking-wider font-bold text-[#455CE9] block">
                      {row.group}
                    </span>
                    <p className="font-sans text-xs sm:text-sm font-medium leading-snug">
                      {row.items}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Experience */}
            <div className={`rounded-2xl border p-5 sm:p-6 space-y-4 shadow-md ${cardClass}`}>
              <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#455CE9] border-b pb-3 border-inherit">
                <Briefcase className="w-4 h-4" />
                <span>Experience</span>
              </div>
              <div className="space-y-3.5">
                {EXPERIENCE_BRIEF.map((exp) => (
                  <div key={exp.org} className="space-y-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-sans font-bold text-sm">{exp.role}</span>
                      <span className={`font-mono text-[10px] shrink-0 ${mutedClass}`}>{exp.period}</span>
                    </div>
                    <span className="font-mono text-[11px] text-[#455CE9] font-semibold block">
                      {exp.org}
                    </span>
                    <p className={`font-sans text-xs leading-relaxed ${mutedClass}`}>
                      {exp.highlight}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Education & Certifications */}
            <div className={`rounded-2xl border p-5 sm:p-6 space-y-4 shadow-md ${cardClass}`}>
              <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#455CE9] border-b pb-3 border-inherit">
                <GraduationCap className="w-4 h-4" />
                <span>Education &amp; Credentials</span>
              </div>

              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-sans font-bold text-sm">IIT Madras — BS Data Science &amp; Applications</span>
                  <span className="font-mono text-[10px] text-[#455CE9] font-semibold shrink-0">2026 – 2029</span>
                </div>
                <p className={`font-sans text-xs mt-0.5 ${mutedClass}`}>
                  Punjab, India (IST UTC+5:30) • Open to Remote &amp; Relocation
                </p>
              </div>

              <div className="space-y-2 pt-1">
                <span className={`inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider font-bold ${mutedClass}`}>
                  <Award className="w-3.5 h-3.5 text-[#455CE9]" />
                  Verified Certificates:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {CERT_LINKS.map((c) => (
                    <a
                      key={c.label}
                      href={c.url}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex items-center gap-1 font-mono text-[10px] px-2.5 py-1 rounded border transition-colors hover:border-[#455CE9] hover:text-[#455CE9] ${subtleBoxClass}`}
                    >
                      <span>{c.label}</span>
                      <ArrowUpRight className="w-2.5 h-2.5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Action Bar */}
        <div className={`rounded-2xl border p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 ${cardClass}`}>
          <div className="flex items-center gap-2.5 text-center sm:text-left">
            <Sparkles className="w-4 h-4 text-[#455CE9] shrink-0 hidden sm:block" />
            <span className={`font-sans text-xs sm:text-sm ${mutedClass}`}>
              Want to explore the full interactive experience, system snippets, or send an inquiry?
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onJumpToContact}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#455CE9] hover:bg-[#3449c9] text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              <span>Message Keshav</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={onExitHrMode}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full border font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${subtleBoxClass} hover:border-[#455CE9]`}
            >
              <span>Full Portfolio</span>
            </button>
          </div>
        </div>
      </div>
    </motion.main>
  );
};

export default HRModeView;
