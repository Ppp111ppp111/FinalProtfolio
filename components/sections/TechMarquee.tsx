"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import SectionWrapper from "@/components/common/SectionWrapper";
import { Cpu } from "lucide-react";

const techItems = [
  "JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Express",
  "MongoDB", "PostgreSQL", "Redis", "Docker", "Nginx", "AWS",
  "LangChain", "LangGraph", "OpenAI", "Gemini", "Git", "Linux",
  "Tailwind CSS", "Framer Motion", "BullMQ", "WebSockets", "MCP SDK", "Prisma",
];

const row2 = [...techItems].reverse();

function MarqueeRow({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div className="marquee-wrapper py-3 overflow-hidden">
      <motion.div
        className="flex gap-3 w-max"
        animate={{ x: reverse ? ["0%", "50%"] : ["0%", "-50%"] }}
        transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
      >
        {doubled.map((tech, i) => (
          <div
            key={`${tech}-${i}`}
            className="flex items-center gap-2 px-5 py-2.5 glass rounded-xl text-sm text-muted whitespace-nowrap hover:text-white hover:border-accent/25 transition-colors duration-200 border border-transparent"
          >
            <span className="w-1.5 h-1.5 bg-accent rounded-full opacity-60" />
            {tech}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

const systemNodes = [
  { label: "Client", x: 50, y: 5, color: "#3B82F6" },
  { label: "Nginx", x: 50, y: 20, color: "#10B981" },
  { label: "Node.js API", x: 50, y: 38, color: "#8B5CF6" },
  { label: "Redis Cache", x: 15, y: 58, color: "#EF4444" },
  { label: "PostgreSQL", x: 50, y: 58, color: "#F59E0B" },
  { label: "LangGraph Agent", x: 85, y: 58, color: "#06B6D4" },
  { label: "BullMQ Queue", x: 15, y: 80, color: "#EC4899" },
  { label: "Vector DB", x: 85, y: 80, color: "#A78BFA" },
];

const connections = [
  [0, 1], [1, 2], [2, 3], [2, 4], [2, 5], [3, 6], [5, 7],
];

export default function TechMarquee() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <SectionWrapper id="system-design" className="section">
      <div className="container-custom">
        {/* Tech Marquee */}
        <div className="text-center mb-12">
          <div className="section-badge inline-flex mx-auto">
            <Cpu size={12} />
            Tech Stack
          </div>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-white mt-4">
            Technologies I Use
          </h2>
          <p className="text-muted mt-4 max-w-xl mx-auto">
            A comprehensive toolkit for building modern, scalable applications.
          </p>
        </div>

        <div className="space-y-2 mb-20">
          <MarqueeRow items={techItems} />
          <MarqueeRow items={row2} reverse />
        </div>

        {/* System Architecture */}
        <div className="text-center mb-10">
          <div className="section-badge inline-flex mx-auto">
            System Design
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white mt-4">
            Architecture I Design
          </h2>
          <p className="text-muted mt-3 max-w-xl mx-auto">
            From monoliths to microservices, cloud-native to edge — I design systems that scale.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Architecture diagram */}
          <div ref={ref} className="relative h-[400px] glass-card rounded-2xl overflow-hidden">
            <svg
              viewBox="0 0 100 90"
              className="w-full h-full p-4"
              style={{ fontFamily: "var(--font-jetbrains-mono)" }}
            >
              {/* Connection lines */}
              {connections.map(([from, to], i) => {
                const f = systemNodes[from];
                const t = systemNodes[to];
                return (
                  <motion.line
                    key={i}
                    x1={f.x}
                    y1={f.y + 3}
                    x2={t.x}
                    y2={t.y - 3}
                    stroke="rgba(59,130,246,0.3)"
                    strokeWidth="0.4"
                    strokeDasharray="2,2"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={inView ? { pathLength: 1, opacity: 1 } : {}}
                    transition={{ duration: 1, delay: 0.2 + i * 0.15 }}
                  />
                );
              })}

              {/* Nodes */}
              {systemNodes.map((node, i) => (
                <motion.g
                  key={node.label}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.1 + i * 0.1 }}
                >
                  <rect
                    x={node.x - 10}
                    y={node.y - 3}
                    width="20"
                    height="6"
                    rx="1"
                    fill={`${node.color}18`}
                    stroke={node.color}
                    strokeWidth="0.4"
                    strokeOpacity={0.6}
                  />
                  <text
                    x={node.x}
                    y={node.y + 1.2}
                    textAnchor="middle"
                    fill={node.color}
                    fontSize="2"
                    fontWeight="500"
                  >
                    {node.label}
                  </text>
                </motion.g>
              ))}
            </svg>
          </div>

          {/* Architecture cards */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { title: "Microservices", desc: "Loosely coupled, independently deployable services", color: "#3B82F6", icon: "🔧" },
              { title: "AI Agents", desc: "Multi-agent orchestration with LangGraph", color: "#8B5CF6", icon: "🤖" },
              { title: "Event-Driven", desc: "Kafka/BullMQ for async processing at scale", color: "#10B981", icon: "⚡" },
              { title: "MCP Architecture", desc: "Model Context Protocol for tool-augmented AI", color: "#F59E0B", icon: "🔌" },
              { title: "Caching Layer", desc: "Redis for performance and session management", color: "#EF4444", icon: "💾" },
              { title: "CI/CD Pipeline", desc: "GitHub Actions + Docker for automated deployment", color: "#06B6D4", icon: "🚀" },
            ].map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1 }}
                className="glass-card rounded-xl p-4 hover:border-white/15"
              >
                <span className="text-xl mb-2 block">{card.icon}</span>
                <h4 className="font-medium text-white text-sm mb-1" style={{ color: card.color }}>
                  {card.title}
                </h4>
                <p className="text-muted text-xs leading-relaxed">{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
