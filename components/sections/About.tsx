"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  Brain,
  Server,
  Cloud,
  Boxes,
  Network,
  Cpu,
  Container,
  Settings,
  BookOpen,
} from "lucide-react";
import SectionWrapper from "@/components/common/SectionWrapper";

const interests = [
  { label: "Agentic AI", icon: Brain, color: "#8B5CF6" },
  { label: "LLMs", icon: Cpu, color: "#3B82F6" },
  { label: "LangGraph", icon: Network, color: "#10B981" },
  { label: "Distributed Systems", icon: Network, color: "#F59E0B" },
  { label: "Microservices", icon: Boxes, color: "#EF4444" },
  { label: "Backend Engineering", icon: Server, color: "#3B82F6" },
  { label: "Cloud Infrastructure", icon: Cloud, color: "#06B6D4" },
  { label: "MCP", icon: Settings, color: "#F97316" },
  { label: "Docker", icon: Container, color: "#2496ED" },
  { label: "System Design", icon: BookOpen, color: "#EC4899" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.8, y: 20 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.4 } },
};

export default function About() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <SectionWrapper id="about" className="section">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Text */}
          <div>
            <div className="section-badge">
              <span className="w-1.5 h-1.5 bg-accent rounded-full" />
              About Me
            </div>

            <h2 className="font-heading text-4xl sm:text-5xl font-bold text-white mb-6 leading-tight">
              Building the future,{" "}
              <span className="gradient-text">one system at a time</span>
            </h2>

            <div className="space-y-4 text-muted text-base leading-relaxed">
              <p>
                I&apos;m a{" "}
                <span className="text-white font-medium">
                  Computer Science Engineering student
                </span>{" "}
                deeply passionate about{" "}
                <span className="text-accent font-medium">Backend Development</span>{" "}
                and{" "}
                <span className="text-accent font-medium">Agentic AI</span>. I
                enjoy solving complex engineering problems, designing scalable systems,
                and building AI products that automate real-world workflows.
              </p>
              <p>
                My focus is on building{" "}
                <span className="text-white font-medium">
                  production-ready software
                </span>{" "}
                — not tutorial projects. Every system I build is designed with
                scalability, reliability, and developer experience in mind.
              </p>
              <p>
                I believe the next decade of software will be defined by{" "}
                <span className="text-white font-medium">
                  intelligent, autonomous systems
                </span>{" "}
                — and I&apos;m building towards that future with LangGraph, MCP, and
                multi-agent architectures.
              </p>
            </div>

            {/* Quote */}
            <blockquote className="mt-8 pl-4 border-l-2 border-accent text-muted italic text-sm">
              &ldquo;The best way to predict the future is to build it.&rdquo;
              <br />
              <cite className="not-italic text-white font-medium mt-1 block">
                — Alan Kay
              </cite>
            </blockquote>

            {/* CTA */}
            <div className="mt-8 flex gap-3">
              <button
                onClick={() => window.open("https://github.com/pradigiri", "_blank")}
                className="btn-secondary text-sm"
              >
                View GitHub
              </button>
              <button
                onClick={() =>
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="btn-primary text-sm"
              >
                Let&apos;s Talk
              </button>
            </div>
          </div>

          {/* Right: Interests */}
          <div ref={ref}>
            <p className="text-white font-medium text-sm mb-4 uppercase tracking-widest">
              Current Interests
            </p>

            <motion.div
              className="flex flex-wrap gap-3"
              variants={containerVariants}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
            >
              {interests.map(({ label, icon: Icon, color }) => (
                <motion.div
                  key={label}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="flex items-center gap-2 px-4 py-2.5 glass-card rounded-xl cursor-default"
                >
                  <Icon size={16} style={{ color }} />
                  <span className="text-sm text-white font-medium">{label}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* Info grid */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              {[
                { label: "Location", value: "India 🇮🇳" },
                { label: "Focus", value: "Backend + AI" },
                { label: "Status", value: "Open to Work" },
                { label: "Learning", value: "MCP & Agents" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="p-4 glass-card rounded-xl"
                >
                  <p className="text-muted text-xs uppercase tracking-widest mb-1">
                    {item.label}
                  </p>
                  <p className="text-white font-semibold text-sm">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
