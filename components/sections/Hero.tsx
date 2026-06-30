"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  Download,
  ArrowRight,
  Terminal,
  Cpu,
  Server,
  Database,
  Globe,
  Zap,
  Code2,
} from "lucide-react";
import { TypeAnimation } from "react-type-animation";

const floatingIcons = [
  { icon: Server, color: "#3B82F6", delay: 0, x: "10%", y: "20%" },
  { icon: Database, color: "#8B5CF6", delay: 1, x: "85%", y: "15%" },
  { icon: Cpu, color: "#10B981", delay: 2, x: "75%", y: "65%" },
  { icon: Globe, color: "#F59E0B", delay: 0.5, x: "15%", y: "70%" },
  { icon: Zap, color: "#EF4444", delay: 1.5, x: "90%", y: "45%" },
  { icon: Code2, color: "#06B6D4", delay: 2.5, x: "5%", y: "45%" },
];

const codeLines = [
  { type: "comment", text: "// Building production AI systems" },
  { type: "keyword", text: "const", rest: " agent = new LangGraphAgent({" },
  { type: "prop", text: "  model:", rest: " 'gemini-pro'," },
  { type: "prop", text: "  tools:", rest: " [search, execute, analyze]," },
  { type: "prop", text: "  memory:", rest: " new PostgresCheckpointer()," },
  { type: "close", text: "});" },
  { type: "blank", text: "" },
  { type: "keyword", text: "await", rest: " agent.invoke({ task });" },
];

function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const particles: { x: number; y: number; vx: number; vy: number; r: number; opacity: number }[] = [];
    const count = 60;

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.5 + 0.5,
        opacity: Math.random() * 0.4 + 0.1,
      });
    }

    let animId: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(59, 130, 246, ${p.opacity})`;
        ctx.fill();
      });
      // Draw connections
      particles.forEach((a, i) => {
        particles.slice(i + 1).forEach((b) => {
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(59, 130, 246, ${0.1 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });
      animId = requestAnimationFrame(draw);
    };
    draw();

    const onResize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}

export default function Hero() {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-16"
    >
      {/* Background effects */}
      <div className="hero-glow pointer-events-none" />
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
      <ParticleCanvas />

      <div className="container-custom relative z-10 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="section-badge mb-6"
            >
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              Open to opportunities
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight tracking-tight mb-6"
            >
              Hi, I&apos;m{" "}
              <span className="gradient-text">Pradip Giri</span>
            </motion.h1>

            {/* Typewriter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="text-xl sm:text-2xl text-muted font-medium mb-6 h-8"
            >
              <TypeAnimation
                sequence={[
                  "Backend Engineer",
                  2000,
                  "Agentic AI Developer",
                  2000,
                  "MERN Stack Developer",
                  2000,
                  "System Architect",
                  2000,
                  "Open Source Builder",
                  2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="text-accent"
              />
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="text-muted leading-relaxed text-base sm:text-lg max-w-xl mb-8"
            >
              I build{" "}
              <span className="text-white font-medium">scalable backend systems</span>,{" "}
              <span className="text-white font-medium">AI agents</span>, MCP servers,
              RAG applications, and production-ready web apps using{" "}
              <span className="text-accent font-medium">
                Node.js, LangChain, LangGraph, Docker
              </span>{" "}
              and cloud technologies.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="flex flex-wrap gap-3 mb-8"
            >
              <button
                onClick={scrollToProjects}
                className="btn-primary group"
              >
                View Projects
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>
              <button
                onClick={() => window.open("/resume.pdf", "_blank")}
                className="btn-secondary"
              >
                <Download size={16} />
                Resume
              </button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.55 }}
              className="flex items-center gap-3"
            >
              {[
                { href: "https://github.com/pradigiri", icon: Github, label: "GitHub" },
                { href: "https://linkedin.com/in/pradigiri", icon: Linkedin, label: "LinkedIn" },
                { href: "mailto:pradip@example.com", icon: Mail, label: "Email" },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 glass rounded-xl flex items-center justify-center text-muted hover:text-white hover:border-accent/30 hover:shadow-glow transition-all duration-200"
                >
                  <Icon size={18} />
                </a>
              ))}
              <span className="text-muted text-sm ml-2">India 🇮🇳</span>
            </motion.div>
          </div>

          {/* Right: Code Card + Floating Icons */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden lg:block"
          >
            {/* Floating tech icons */}
            {floatingIcons.map(({ icon: Icon, color, delay, x, y }, i) => (
              <motion.div
                key={i}
                className="absolute z-10 w-12 h-12 glass rounded-2xl flex items-center justify-center"
                style={{ left: x, top: y }}
                animate={{
                  y: [0, -12, 0],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{
                  duration: 4 + i * 0.5,
                  delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Icon size={22} style={{ color }} />
              </motion.div>
            ))}

            {/* Code Card */}
            <motion.div
              className="code-block relative z-0 mx-8"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              {/* Dots */}
              <div className="flex gap-1.5 mb-4">
                <span className="w-3 h-3 bg-red-500 rounded-full" />
                <span className="w-3 h-3 bg-yellow-500 rounded-full" />
                <span className="w-3 h-3 bg-green-500 rounded-full" />
                <span className="ml-auto text-xs text-muted font-mono flex items-center gap-1">
                  <Terminal size={10} />
                  agent.ts
                </span>
              </div>
              {/* Code content */}
              <div className="space-y-1">
                {codeLines.map((line, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.08 }}
                    className="text-sm font-mono"
                  >
                    {line.type === "comment" && (
                      <span className="comment">{line.text}</span>
                    )}
                    {line.type === "keyword" && (
                      <>
                        <span className="keyword">{line.text}</span>
                        <span className="variable">{line.rest}</span>
                      </>
                    )}
                    {line.type === "prop" && (
                      <>
                        <span className="string">{line.text}</span>
                        <span className="variable">{line.rest}</span>
                      </>
                    )}
                    {line.type === "close" && (
                      <span className="variable">{line.text}</span>
                    )}
                    {line.type === "blank" && <span>&nbsp;</span>}
                  </motion.div>
                ))}
              </div>
              {/* Glow beneath card */}
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-3/4 h-8 bg-accent/20 blur-2xl pointer-events-none" />
            </motion.div>

            {/* Stats pills below code */}
            <motion.div
              className="flex gap-3 justify-center mt-16 flex-wrap"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
            >
              {[
                { label: "AI Projects", value: "10+" },
                { label: "GitHub Repos", value: "30+" },
                { label: "Technologies", value: "25+" },
              ].map((s) => (
                <div key={s.label} className="stat-card flex-1 min-w-24">
                  <div className="text-2xl font-heading font-bold text-white">
                    {s.value}
                  </div>
                  <div className="text-xs text-muted mt-1">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <span className="text-muted text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          className="w-5 h-8 border border-white/20 rounded-full flex items-start justify-center p-1"
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <div className="w-1 h-2 bg-accent rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
