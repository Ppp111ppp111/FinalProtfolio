"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import SectionWrapper from "@/components/common/SectionWrapper";
import { Trophy } from "lucide-react";

const achievements = [
  {
    icon: "🚀",
    title: "Production AI Apps",
    description: "Built multiple production-ready AI applications including MCP servers, healthcare assistants, and RAG systems.",
    color: "#3B82F6",
  },
  {
    icon: "⚡",
    title: "Backend + AI Specialist",
    description: "Uniquely specialized in both backend engineering and agentic AI development — a rare combination in the industry.",
    color: "#8B5CF6",
  },
  {
    icon: "🏗️",
    title: "Scalable Architecture",
    description: "Designed systems handling thousands of users with microservices, caching, queues, and distributed computing.",
    color: "#10B981",
  },
  {
    icon: "🌱",
    title: "Open Source Contributor",
    description: "Active contributor to open source projects with 30+ repositories and consistent daily contributions.",
    color: "#F59E0B",
  },
  {
    icon: "📚",
    title: "Continuous Learner",
    description: "Staying ahead of the curve by learning LangGraph, MCP, distributed systems, and cutting-edge AI frameworks.",
    color: "#EF4444",
  },
  {
    icon: "🎯",
    title: "IIT Kanpur Collaboration",
    description: "Worked with IIT Kanpur professor on AI-powered healthcare research and development projects.",
    color: "#06B6D4",
  },
];

const stats = [
  { value: 10, suffix: "+", label: "AI Projects Built" },
  { value: 30, suffix: "+", label: "GitHub Repos" },
  { value: 25, suffix: "+", label: "Technologies" },
  { value: 3, suffix: "", label: "Internships/Freelance" },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1800;
    const step = Math.ceil(duration / value);
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= value) clearInterval(timer);
    }, step);
    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

export default function Achievements() {
  return (
    <SectionWrapper id="achievements" className="section">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="section-badge inline-flex mx-auto">
            <Trophy size={12} />
            Achievements
          </div>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-white mt-4">
            What I&apos;ve Built
          </h2>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="stat-card"
            >
              <div className="font-heading text-3xl font-bold gradient-text-blue">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-muted text-xs mt-1.5">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Achievement cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="glass-card rounded-2xl p-6 group"
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mb-4 transition-transform group-hover:scale-110"
                style={{ backgroundColor: `${item.color}15` }}
              >
                {item.icon}
              </div>
              <h3
                className="font-heading font-semibold text-lg text-white mb-2"
                style={{ color: item.color }}
              >
                {item.title}
              </h3>
              <p className="text-muted text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
