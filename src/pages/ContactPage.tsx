import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Copy,
  Mail,
  MapPin,
  Send,
  Compass,
  BookOpenCheck,
} from "lucide-react";
import { PROFILE } from "../data/portfolioData";
import { useReducedMotionPreference } from "../hooks/useMotionPreferences";
import { PageHeader } from "../components/layout/PageHeader";
import { PageSequenceBar } from "../components/layout/PageSequenceBar";
import { TiltCard3D } from "../components/motion/TiltCard3D";
import { Reveal } from "../components/motion/Reveal";

const TOPICS = [
  "Research Collaboration",
  "Heritage Documentation",
  "Academic Symposium",
  "Environmental & Cultural Stewardship",
  "General Correspondence",
];

export const ContactPage: React.FC = () => {
  const reduced = useReducedMotionPreference();
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please provide your name, email address, and message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <article className="pb-8">
      <PageHeader
        index="08"
        eyebrow="Academic Correspondence"
        title="Contact & Collaboration"
        description="Open to scholarly dialogue, research collaboration, cultural heritage documentation initiatives, and interdisciplinary conversations."
      />

      <section className="mx-auto mt-14 max-w-7xl px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Column: Direct Details & Pathways */}
          <div className="space-y-6 lg:col-span-5">
            <Reveal>
              <TiltCard3D className="rounded-3xl border border-terracotta/25 bg-[#EFE8DC]/85 p-7">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-terracotta">
                  Direct Correspondence
                </span>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-obsidian">
                  {PROFILE.name}
                </h2>
                <p className="mt-1 text-sm text-muted">{PROFILE.role}</p>

                <div className="mt-6 space-y-4 border-t border-terracotta/15 pt-5">
                  <div className="flex items-center justify-between gap-3 rounded-2xl border border-terracotta/20 bg-[#F6F1E8] px-4 py-3">
                    <div className="flex items-center gap-3 overflow-hidden">
                      <Mail className="h-4 w-4 shrink-0 text-terracotta" />
                      <span className="truncate text-sm font-medium text-obsidian">
                        {PROFILE.email}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-terracotta/25 bg-[#EFE8DC] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-obsidian transition-colors hover:bg-obsidian hover:text-parchment"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3 text-sage" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center gap-3 px-1 text-sm text-muted">
                    <MapPin className="h-4 w-4 shrink-0 text-terracotta" />
                    <span>{PROFILE.location}</span>
                  </div>
                </div>
              </TiltCard3D>
            </Reveal>

            <Reveal delay={0.1}>
              <TiltCard3D className="rounded-3xl border border-terracotta/20 bg-[#1B1815] p-7 text-parchment">
                <div className="flex items-center gap-2 text-bronze">
                  <Compass className="h-4 w-4" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em]">
                    Areas of Dialogue
                  </span>
                </div>
                <ul className="mt-4 space-y-3 text-sm text-parchment/80">
                  <li className="flex items-start gap-2.5">
                    <BookOpenCheck className="mt-0.5 h-4 w-4 shrink-0 text-bronze" />
                    <span>
                      Archaeological &amp; heritage literature exchanges
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <BookOpenCheck className="mt-0.5 h-4 w-4 shrink-0 text-bronze" />
                    <span>
                      Architectural conservation &amp; alluvial site resilience
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <BookOpenCheck className="mt-0.5 h-4 w-4 shrink-0 text-bronze" />
                    <span>
                      Student leadership &amp; public heritage awareness events
                    </span>
                  </li>
                </ul>
              </TiltCard3D>
            </Reveal>
          </div>

          {/* Right Column: Interactive Correspondence Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <div className="rounded-3xl border border-terracotta/25 bg-[#F6F1E8] p-7 shadow-card sm:p-10">
                {submitted ? (
                  <motion.div
                    initial={
                      reduced ? { opacity: 1 } : { opacity: 0, scale: 0.96 }
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-10 text-center"
                  >
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sage/15 text-sage">
                      <Check className="h-7 w-7" />
                    </div>
                    <h3 className="mt-5 font-serif text-3xl font-semibold text-obsidian">
                      Correspondence Prepared
                    </h3>
                    <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
                      Thank you, <span className="font-medium text-obsidian">{name}</span>.
                      Your inquiry regarding <span className="font-medium text-obsidian">{topic}</span> has
                      been recorded in this session preview. For direct delivery,
                      you can also write to{" "}
                      <span className="font-mono text-xs text-terracotta">
                        {PROFILE.email}
                      </span>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName("");
                        setEmail("");
                        setMessage("");
                      }}
                      className="mt-7 rounded-full border border-terracotta/30 bg-[#EFE8DC] px-6 py-2.5 text-xs font-medium uppercase tracking-wider text-obsidian transition-colors hover:bg-obsidian hover:text-parchment"
                    >
                      Compose Another Note
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-terracotta">
                        Send a Message
                      </span>
                      <h2 className="mt-1.5 font-serif text-3xl font-semibold text-obsidian">
                        Inquiry Form
                      </h2>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block font-mono text-[11px] uppercase tracking-wider text-ink"
                        >
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Dr. / Researcher / Student Name"
                          className="mt-2 w-full rounded-2xl border border-terracotta/25 bg-[#EFE8DC]/60 px-4 py-3 text-sm text-obsidian placeholder:text-muted/60 focus:border-terracotta focus:bg-[#F6F1E8] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block font-mono text-[11px] uppercase tracking-wider text-ink"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@institution.edu"
                          className="mt-2 w-full rounded-2xl border border-terracotta/25 bg-[#EFE8DC]/60 px-4 py-3 text-sm text-obsidian placeholder:text-muted/60 focus:border-terracotta focus:bg-[#F6F1E8] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <span className="block font-mono text-[11px] uppercase tracking-wider text-ink">
                        Subject Area
                      </span>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {TOPICS.map((item) => {
                          const active = topic === item;
                          return (
                            <button
                              key={item}
                              type="button"
                              onClick={() => setTopic(item)}
                              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                                active
                                  ? "bg-obsidian text-parchment"
                                  : "border border-terracotta/25 bg-[#EFE8DC]/75 text-ink hover:border-terracotta/50"
                              }`}
                            >
                              {item}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block font-mono text-[11px] uppercase tracking-wider text-ink"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share details about your research inquiry, symposium, or heritage collaboration..."
                        className="mt-2 w-full resize-y rounded-2xl border border-terracotta/25 bg-[#EFE8DC]/60 px-4 py-3 text-sm text-obsidian placeholder:text-muted/60 focus:border-terracotta focus:bg-[#F6F1E8] focus:outline-none"
                      />
                    </div>

                    {error && (
                      <p role="alert" className="text-xs font-medium text-[#8B3A2B]">
                        {error}
                      </p>
                    )}

                    <motion.button
                      type="submit"
                      whileHover={reduced ? undefined : { y: -2 }}
                      whileTap={reduced ? undefined : { scale: 0.985 }}
                      className="inline-flex items-center gap-2.5 rounded-full bg-obsidian px-7 py-3.5 text-sm font-medium text-parchment shadow-editorial transition-colors hover:bg-[#2F2924]"
                    >
                      <span>Send Correspondence</span>
                      <Send className="h-4 w-4 text-bronze" />
                    </motion.button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <PageSequenceBar currentPath="/contact" />
    </article>
  );
};
