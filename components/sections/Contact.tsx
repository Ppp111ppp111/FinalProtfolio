"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionWrapper from "@/components/common/SectionWrapper";
import {
  Mail,
  Github,
  Linkedin,
  Twitter,
  MapPin,
  Send,
  CheckCircle2,
} from "lucide-react";

const socials = [
  { icon: Github, label: "GitHub", href: "https://github.com/pradigiri", value: "pradigiri" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/in/pradigiri", value: "Pradip Giri" },
  { icon: Twitter, label: "Twitter/X", href: "https://twitter.com/pradigiri", value: "@pradigiri" },
  { icon: Mail, label: "Email", href: "mailto:pradip@example.com", value: "pradip@example.com" },
];

type FormState = { name: string; email: string; message: string };
type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    // Simulate form submission
    await new Promise((r) => setTimeout(r, 1500));
    setStatus("sent");
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setStatus("idle"), 5000);
  };

  return (
    <SectionWrapper id="contact" className="section">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-badge inline-flex mx-auto">
            <Mail size={12} />
            Contact
          </div>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-white mt-4">
            Let&apos;s Build Something
            <span className="gradient-text block">Impactful Together</span>
          </h2>
          <p className="text-muted mt-4 max-w-xl mx-auto">
            Whether you have a project, internship opportunity, or just want to chat about AI —
            my inbox is always open.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Left: Social + Info */}
          <div>
            <h3 className="font-heading font-semibold text-white text-xl mb-6">
              Get In Touch
            </h3>

            <div className="space-y-4 mb-8">
              {socials.map(({ icon: Icon, label, href, value }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 glass-card rounded-xl hover:border-accent/25 transition-all duration-200 group"
                >
                  <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center text-accent group-hover:bg-accent/20 transition-colors">
                    <Icon size={18} />
                  </div>
                  <div>
                    <p className="text-muted text-xs">{label}</p>
                    <p className="text-white text-sm font-medium">{value}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Location */}
            <div className="flex items-center gap-2 text-muted text-sm">
              <MapPin size={16} className="text-accent" />
              <span>Based in India — Available for remote work worldwide</span>
            </div>

            {/* Availability status */}
            <div className="mt-6 flex items-center gap-2 p-4 bg-green-500/10 border border-green-500/20 rounded-xl">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <p className="text-green-400 text-sm font-medium">
                Available for freelance & internship opportunities
              </p>
            </div>
          </div>

          {/* Right: Form */}
          <div>
            <div className="glass-card rounded-2xl p-8">
              <h3 className="font-heading font-semibold text-white text-xl mb-6">
                Send a Message
              </h3>

              <AnimatePresence mode="wait">
                {status === "sent" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center py-12 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", bounce: 0.5 }}
                    >
                      <CheckCircle2 size={48} className="text-green-400 mb-4" />
                    </motion.div>
                    <p className="text-white font-semibold text-lg mb-2">
                      Message Sent!
                    </p>
                    <p className="text-muted text-sm">
                      I&apos;ll get back to you within 24 hours.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onSubmit={handleSubmit}
                    className="space-y-4"
                  >
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm text-muted mb-1.5 font-medium"
                      >
                        Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className="w-full bg-white/04 border border-white/08 rounded-xl px-4 py-3 text-white text-sm placeholder:text-muted focus:outline-none focus:border-accent/50 transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm text-muted mb-1.5 font-medium"
                      >
                        Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className="w-full bg-white/04 border border-white/08 rounded-xl px-4 py-3 text-white text-sm placeholder:text-muted focus:outline-none focus:border-accent/50 transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm text-muted mb-1.5 font-medium"
                      >
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Tell me about your project or opportunity..."
                        rows={5}
                        className="w-full bg-white/04 border border-white/08 rounded-xl px-4 py-3 text-white text-sm placeholder:text-muted focus:outline-none focus:border-accent/50 transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="w-full btn-primary justify-center text-sm py-3 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {status === "sending" ? (
                        <>
                          <motion.div
                            className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                          />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send size={16} />
                          Send Message
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
