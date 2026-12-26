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

      <section className="mx-auto mt-10 max-w-7xl px-4 sm:mt-14 sm:px-6 lg:px-10">
        <div className="grid gap-8 sm:gap-10 lg:grid-cols-12">
          {/* Left Column: Direct Details & Pathways */}
          <div className="min-w-0 space-y-6 lg:col-span-5">
            <Reveal>
              <TiltCard3D className="rounded-3xl border border-terracotta/25 bg-[#EFE8DC]/85 p-5 sm:p-7">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-terracotta">
                  Direct Correspondence
                </span>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-obsidian">
                  {PROFILE.name}
                </h2>
                <p className="mt-1 text-sm text-muted">{PROFILE.role}</p>

                <div className="mt-6 space-y-4 border-t border-terracotta/15 pt-5">
                  <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-terracotta/20 bg-[#F6F1E8] px-3.5 py-3 sm:flex-nowrap sm:gap-3 sm:px-4">
                    <div className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3">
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

                  {/* WhatsApp, Facebook & Instagram Links */}
                  <div className="flex flex-wrap items-center gap-3 border-t border-terracotta/15 pt-4">
                    <a
                      href={PROFILE.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="WhatsApp"
                      className="inline-flex items-center gap-2 rounded-full border border-terracotta/25 bg-[#F6F1E8] px-4 py-2 text-xs font-medium text-obsidian transition-colors hover:border-[#25D366] hover:bg-[#25D366]/10"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        className="h-4 w-4 fill-[#25D366]"
                      >
                        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.07c-.24.68-1.4 1.3-1.93 1.38-.49.07-1.12.1-1.8-.11-.42-.13-.96-.31-1.64-.61-2.89-1.25-4.78-4.17-4.92-4.36-.14-.19-1.17-1.56-1.17-2.97 0-1.41.74-2.1 1-2.39.26-.29.57-.36.76-.36.19 0 .38 0 .55.01.18.01.41-.07.65.49.24.57.81 1.98.88 2.12.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.37-.43.5-.14.14-.29.3-.13.59.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.41.29.14.45.12.62-.07.17-.19.71-.83.9-1.12.19-.29.38-.24.64-.14.26.1 1.66.78 1.95.93.29.14.48.21.55.33.07.12.07.69-.17 1.37z" />
                      </svg>
                      <span>{PROFILE.whatsapp}</span>
                    </a>

                    <a
                      href={PROFILE.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Facebook"
                      className="inline-flex items-center gap-2 rounded-full border border-terracotta/25 bg-[#F6F1E8] px-4 py-2 text-xs font-medium text-obsidian transition-colors hover:border-[#1877F2] hover:bg-[#1877F2]/10"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        className="h-4 w-4 fill-[#1877F2]"
                      >
                        <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.84c0-2.52 1.49-3.91 3.78-3.91 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.44 2.91h-2.34V22c4.78-.76 8.44-4.92 8.44-9.94z" />
                      </svg>
                      <span>Facebook</span>
                    </a>

                    <a
                      href={PROFILE.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                      className="inline-flex items-center gap-2 rounded-full border border-terracotta/25 bg-[#F6F1E8] px-4 py-2 text-xs font-medium text-obsidian transition-colors hover:border-[#E4405F] hover:bg-[#E4405F]/10"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        className="h-4 w-4 fill-[#E4405F]"
                      >
                        <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.88 5.88 0 0 0-2.13 1.38A5.88 5.88 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.8.72 1.47 1.38 2.13a5.88 5.88 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.88 5.88 0 0 0 2.13-1.38 5.88 5.88 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.88 5.88 0 0 0-1.38-2.13A5.88 5.88 0 0 0 19.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm7.85-10.4a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0z" />
                      </svg>
                      <span>Instagram</span>
                    </a>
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
          <div className="min-w-0 lg:col-span-7">
            <Reveal delay={0.08}>
              <div className="rounded-3xl border border-terracotta/25 bg-[#F6F1E8] p-5 shadow-card sm:p-10">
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
