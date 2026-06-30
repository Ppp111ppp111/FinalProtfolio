"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/common/SectionWrapper";
import { BookOpen, Clock, ArrowRight, Tag } from "lucide-react";

const posts = [
  {
    title: "Building AI Agents with LangGraph: A Production Guide",
    excerpt: "Deep dive into multi-agent orchestration, state management, and deploying LangGraph workflows to production environments.",
    tag: "Agentic AI",
    readTime: "12 min",
    date: "Jun 2025",
    color: "#8B5CF6",
    icon: "🤖",
  },
  {
    title: "Docker for Backend Engineers: From Zero to Production",
    excerpt: "Complete guide to containerizing Node.js applications with Docker, Nginx reverse proxy, and CI/CD automation.",
    tag: "DevOps",
    readTime: "15 min",
    date: "May 2025",
    color: "#3B82F6",
    icon: "📦",
  },
  {
    title: "Node.js Best Practices for Scalable APIs",
    excerpt: "Architecture patterns, error handling, middleware design, and performance optimization techniques for production Node.js.",
    tag: "Backend",
    readTime: "10 min",
    date: "Apr 2025",
    color: "#10B981",
    icon: "⚙️",
  },
  {
    title: "LangGraph vs LangChain: When to Use What",
    excerpt: "Comparing LangChain and LangGraph for different AI use cases — from simple chains to complex multi-agent workflows.",
    tag: "LangGraph",
    readTime: "8 min",
    date: "Mar 2025",
    color: "#F59E0B",
    icon: "🧠",
  },
  {
    title: "System Design: Building a Real-Time Analytics Platform",
    excerpt: "Designing a scalable analytics system with WebSockets, Redis pub/sub, event streaming, and time-series data.",
    tag: "System Design",
    readTime: "18 min",
    date: "Feb 2025",
    color: "#EF4444",
    icon: "📊",
  },
  {
    title: "MCP Explained: Building Tool-Augmented AI",
    excerpt: "Understanding the Model Context Protocol and how to build MCP servers that give AI models access to external tools.",
    tag: "MCP",
    readTime: "11 min",
    date: "Jan 2025",
    color: "#06B6D4",
    icon: "🔌",
  },
];

export default function Blog() {
  return (
    <SectionWrapper id="blog" className="section">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="section-badge inline-flex mx-auto">
            <BookOpen size={12} />
            Blog
          </div>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-white mt-4">
            Technical Writing
          </h2>
          <p className="text-muted mt-4 max-w-xl mx-auto">
            In-depth articles on AI engineering, backend systems, and modern development practices.
          </p>
        </div>

        {/* Blog grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="glass-card rounded-2xl p-6 group cursor-pointer flex flex-col"
            >
              {/* Icon + tag */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl">{post.icon}</span>
                <span
                  className="flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full"
                  style={{ backgroundColor: `${post.color}15`, color: post.color }}
                >
                  <Tag size={10} />
                  {post.tag}
                </span>
              </div>

              <h3 className="font-heading font-semibold text-white text-base leading-snug mb-2 group-hover:text-accent transition-colors">
                {post.title}
              </h3>

              <p className="text-muted text-sm leading-relaxed mb-4 flex-1">
                {post.excerpt}
              </p>

              {/* Footer */}
              <div className="flex items-center justify-between text-muted text-xs pt-3 border-t border-white/06">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <Clock size={11} />
                    {post.readTime}
                  </span>
                  <span>{post.date}</span>
                </div>
                <span className="flex items-center gap-1 group-hover:text-accent transition-colors">
                  Read
                  <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </motion.article>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <p className="text-muted text-sm mb-4">More articles coming soon — stay tuned</p>
          <button className="btn-secondary inline-flex">
            <BookOpen size={16} />
            View All Articles
          </button>
        </div>
      </div>
    </SectionWrapper>
  );
}
