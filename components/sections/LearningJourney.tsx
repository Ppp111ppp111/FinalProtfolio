"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import SectionWrapper from "@/components/common/SectionWrapper";
import { TrendingUp } from "lucide-react";

const journey = [
  {
    step: 1,
    title: "MERN Stack",
    desc: "Started with MongoDB, Express, React, Node.js — built full-stack web applications",
    year: "2022",
    color: "#10B981",
    icon: "🌱",
  },
  {
    step: 2,
    title: "Backend Engineering",
    desc: "Deep-dived into REST APIs, authentication, databases, and server architecture",
    year: "2022",
    color: "#3B82F6",
    icon: "⚙️",
  },
  {
    step: 3,
    title: "Docker & DevOps",
    desc: "Containerized applications, learned Nginx, CI/CD, and production deployment",
    year: "2023",
    color: "#F59E0B",
    icon: "📦",
  },
  {
    step: 4,
    title: "System Design",
    desc: "Studied distributed systems, caching, load balancing, and scalable architectures",
    year: "2023",
    color: "#8B5CF6",
    icon: "🏗️",
  },
  {
    step: 5,
    title: "Cloud Infrastructure",
    desc: "AWS services, VPCs, EC2, RDS, S3, and serverless functions",
    year: "2023",
    color: "#EF4444",
    icon: "☁️",
  },
  {
    step: 6,
    title: "LLMs & AI APIs",
    desc: "Integrated OpenAI, Gemini, and Anthropic APIs into real applications",
    year: "2024",
    color: "#06B6D4",
    icon: "🧠",
  },
  {
    step: 7,
    title: "RAG Systems",
    desc: "Built retrieval-augmented generation pipelines with LangChain and vector DBs",
    year: "2024",
    color: "#EC4899",
    icon: "📚",
  },
  {
    step: 8,
    title: "Agentic AI",
    desc: "Designed multi-agent workflows, tool use, memory, and reasoning systems",
    year: "2024",
    color: "#8B5CF6",
    icon: "🤖",
  },
  {
    step: 9,
    title: "MCP Protocol",
    desc: "Built production MCP servers for tool-augmented AI applications",
    year: "2025",
    color: "#3B82F6",
    icon: "🔌",
  },
  {
    step: 10,
    title: "Distributed Systems",
    desc: "Kafka, message queues, event sourcing, CQRS, and distributed computing",
    year: "2025",
    color: "#F59E0B",
    icon: "🌐",
  },
];

function JourneyItem({ item, index }: { item: (typeof journey)[0]; index: number }) {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });
  const isLeft = index % 2 === 0;

  return (
    <div ref={ref} className="relative flex items-center justify-center">
      {/* Left content */}
      <motion.div
        className={`w-5/12 ${isLeft ? "text-right pr-8" : "opacity-0 pointer-events-none"}`}
        initial={{ opacity: 0, x: -30 }}
        animate={inView && isLeft ? { opacity: 1, x: 0 } : isLeft ? {} : { opacity: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        {isLeft && (
          <div className="glass-card rounded-2xl p-5 text-left hover:border-white/15">
            <div className="flex items-center justify-end gap-2 mb-2">
              <span
                className="text-xs font-medium px-2 py-0.5 rounded-full"
                style={{ backgroundColor: `${item.color}18`, color: item.color }}
              >
                {item.year}
              </span>
              <span className="text-xl">{item.icon}</span>
            </div>
            <h4 className="font-heading font-semibold text-white text-right">
              {item.title}
            </h4>
            <p className="text-muted text-xs mt-1 leading-relaxed text-right">
              {item.desc}
            </p>
          </div>
        )}
      </motion.div>

      {/* Center: dot + connector */}
      <div className="w-2/12 flex justify-center relative">
        <motion.div
          className="w-10 h-10 rounded-full border-4 border-black flex items-center justify-center text-sm z-10 shrink-0"
          style={{ backgroundColor: item.color }}
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ duration: 0.4, type: "spring" }}
        >
          <span className="text-white font-bold text-xs">{item.step}</span>
        </motion.div>
      </div>

      {/* Right content */}
      <motion.div
        className={`w-5/12 ${!isLeft ? "text-left pl-8" : "opacity-0 pointer-events-none"}`}
        initial={{ opacity: 0, x: 30 }}
        animate={inView && !isLeft ? { opacity: 1, x: 0 } : !isLeft ? {} : { opacity: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        {!isLeft && (
          <div className="glass-card rounded-2xl p-5 hover:border-white/15">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">{item.icon}</span>
              <span
                className="text-xs font-medium px-2 py-0.5 rounded-full"
                style={{ backgroundColor: `${item.color}18`, color: item.color }}
              >
                {item.year}
              </span>
            </div>
            <h4 className="font-heading font-semibold text-white">
              {item.title}
            </h4>
            <p className="text-muted text-xs mt-1 leading-relaxed">{item.desc}</p>
          </div>
        )}
      </motion.div>
    </div>
  );
}

export default function LearningJourney() {
  return (
    <SectionWrapper id="journey" className="section">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-badge inline-flex mx-auto">
            <TrendingUp size={12} />
            Learning Journey
          </div>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-white mt-4">
            How I Got Here
          </h2>
          <p className="text-muted mt-4 max-w-xl mx-auto">
            A continuous progression from web development to production-grade AI systems.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Center vertical line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-accent/30 to-transparent -translate-x-1/2" />

          <div className="space-y-8">
            {journey.map((item, i) => (
              <JourneyItem key={item.step} item={item} index={i} />
            ))}
          </div>

          {/* End dot */}
          <div className="flex justify-center mt-8">
            <div className="flex flex-col items-center gap-2">
              <div className="w-4 h-4 bg-accent rounded-full animate-pulse" />
              <span className="text-accent text-sm font-medium">Ongoing</span>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
