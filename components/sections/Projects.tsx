"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  FolderOpen,
  Github,
  ExternalLink,
  BookOpen,
  X,
  Star,
  Filter,
} from "lucide-react";
import SectionWrapper from "@/components/common/SectionWrapper";

const projects = [
  {
    id: 1,
    title: "Alternative Credit Intelligence MCP Server",
    category: "AI",
    shortDesc:
      "Production-grade MCP server for fintech underwriting using transaction intelligence and behavioral credit analysis.",
    fullDesc:
      "A comprehensive Model Context Protocol (MCP) server built for fintech companies to perform alternative credit underwriting. Analyzes transaction patterns, spending behaviors, and cash flow dynamics to generate credit intelligence reports. Built with LangGraph for multi-step agent workflows.",
    tech: ["Node.js", "LangGraph", "PostgreSQL", "MCP SDK", "TypeScript"],
    github: "https://github.com/pradigiri",
    live: null,
    caseStudy: null,
    featured: true,
    gradient: "from-blue-500/20 to-purple-500/10",
    icon: "🏦",
  },
  {
    id: 2,
    title: "Agentic Healthcare Assistant",
    category: "AI",
    shortDesc:
      "AI healthcare assistant using multi-agent architecture for doctors, built during internship with IIT Kanpur.",
    fullDesc:
      "A sophisticated multi-agent healthcare AI system built in collaboration with AIMS Doctors and IIT Kanpur. Features specialized agents for symptom analysis, differential diagnosis, treatment recommendation, and drug interaction checking. Uses LangGraph for orchestrating complex medical reasoning workflows.",
    tech: ["LangGraph", "OpenAI", "LangChain", "Node.js", "PostgreSQL", "FastAPI"],
    github: "https://github.com/pradigiri",
    live: null,
    caseStudy: null,
    featured: true,
    gradient: "from-green-500/20 to-teal-500/10",
    icon: "🏥",
  },
  {
    id: 3,
    title: "Enterprise RAG Chatbot",
    category: "AI",
    shortDesc:
      "Enterprise knowledge chatbot using LangChain, vector databases, and embeddings for private document Q&A.",
    fullDesc:
      "A production-ready RAG (Retrieval-Augmented Generation) chatbot system for enterprise knowledge management. Supports PDF, Word, and web ingestion with semantic search, conversation memory, and streaming responses. Deployed with Docker + Nginx with multi-tenant support.",
    tech: ["LangChain", "Pinecone", "Node.js", "OpenAI", "Redis", "Docker"],
    github: "https://github.com/pradigiri",
    live: null,
    caseStudy: null,
    featured: true,
    gradient: "from-purple-500/20 to-pink-500/10",
    icon: "🤖",
  },
  {
    id: 4,
    title: "AI Resume Analyzer",
    category: "AI",
    shortDesc:
      "LLM-powered resume evaluation platform that analyzes, scores, and provides actionable feedback on resumes.",
    fullDesc:
      "An intelligent resume evaluation platform powered by LLMs. Analyzes resume structure, ATS compatibility, keyword density, and provides detailed scoring with actionable improvement suggestions. Supports bulk analysis for recruiters.",
    tech: ["Next.js", "OpenAI", "Node.js", "PostgreSQL", "Tailwind"],
    github: "https://github.com/pradigiri",
    live: null,
    caseStudy: null,
    featured: false,
    gradient: "from-yellow-500/20 to-orange-500/10",
    icon: "📄",
  },
  {
    id: 5,
    title: "Dockerized MERN SaaS",
    category: "Backend",
    shortDesc:
      "Production-ready MERN application with Docker, Nginx, CI/CD pipeline, and full authentication system.",
    fullDesc:
      "A complete, production-grade MERN SaaS application with Docker containerization, Nginx reverse proxy, GitHub Actions CI/CD, and comprehensive authentication. Includes role-based access control, rate limiting, email verification, and Stripe billing integration.",
    tech: ["MongoDB", "Express", "React", "Node.js", "Docker", "Nginx", "GitHub Actions"],
    github: "https://github.com/pradigiri",
    live: null,
    caseStudy: null,
    featured: false,
    gradient: "from-red-500/20 to-orange-500/10",
    icon: "📦",
  },
  {
    id: 6,
    title: "Real-Time Analytics Dashboard",
    category: "Backend",
    shortDesc:
      "High-performance backend with WebSockets for real-time event streaming and live chart visualization.",
    fullDesc:
      "A real-time analytics platform with WebSocket-powered live updates, event ingestion pipeline, and interactive dashboards. Handles 1000+ events/second with Redis pub/sub for horizontal scaling and BullMQ for background processing.",
    tech: ["Node.js", "WebSockets", "Redis", "BullMQ", "PostgreSQL", "React"],
    github: "https://github.com/pradigiri",
    live: null,
    caseStudy: null,
    featured: false,
    gradient: "from-cyan-500/20 to-blue-500/10",
    icon: "📊",
  },
];

const categories = ["All", "AI", "Backend", "SaaS"];

function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: (typeof projects)[0];
  index: number;
  onOpen: (p: (typeof projects)[0]) => void;
}) {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      className={`relative glass-card rounded-2xl overflow-hidden group cursor-pointer border border-transparent hover:border-accent/20 transition-all duration-300 bg-gradient-to-br ${project.gradient}`}
      onClick={() => onOpen(project)}
    >
      {project.featured && (
        <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 bg-accent/15 border border-accent/25 rounded-lg text-xs text-accent font-medium z-10">
          <Star size={10} className="fill-accent" />
          Featured
        </div>
      )}

      <div className="p-6">
        {/* Icon + category */}
        <div className="flex items-center gap-3 mb-4">
          <span className="text-3xl">{project.icon}</span>
          <span className="text-xs text-muted bg-white/06 px-2 py-1 rounded-lg font-medium">
            {project.category}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-heading text-lg font-semibold text-white mb-2 group-hover:text-accent transition-colors duration-200 leading-snug">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-muted text-sm leading-relaxed mb-5 line-clamp-2">
          {project.shortDesc}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tech.slice(0, 4).map((t) => (
            <span key={t} className="tech-chip text-xs">
              {t}
            </span>
          ))}
          {project.tech.length > 4 && (
            <span className="tech-chip text-xs">+{project.tech.length - 4}</span>
          )}
        </div>

        {/* Links */}
        <div
          className="flex gap-2"
          onClick={(e) => e.stopPropagation()}
        >
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-muted hover:text-white transition-colors"
          >
            <Github size={14} />
            Code
          </a>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-muted hover:text-white transition-colors ml-3"
            >
              <ExternalLink size={14} />
              Live Demo
            </a>
          )}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpen(project);
            }}
            className="flex items-center gap-1.5 text-xs text-muted hover:text-accent transition-colors ml-auto"
          >
            <BookOpen size={14} />
            Details
          </button>
        </div>
      </div>

      {/* Hover glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl"
           style={{ boxShadow: "inset 0 0 30px rgba(59, 130, 246, 0.05)" }} />
    </motion.div>
  );
}

function ProjectModal({
  project,
  onClose,
}: {
  project: (typeof projects)[0] | null;
  onClose: () => void;
}) {
  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/80 backdrop-blur-md z-[900] flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="glass-strong rounded-2xl p-8 max-w-xl w-full relative max-h-[80vh] overflow-y-auto"
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-muted hover:text-white hover:bg-white/08 rounded-lg transition-colors"
          >
            <X size={18} />
          </button>

          <div className="text-4xl mb-4">{project.icon}</div>
          <div className="flex items-center gap-2 mb-2">
            <span className="tech-chip text-xs">{project.category}</span>
            {project.featured && (
              <span className="flex items-center gap-1 text-xs text-accent font-medium">
                <Star size={10} className="fill-accent" /> Featured
              </span>
            )}
          </div>

          <h3 className="font-heading text-2xl font-bold text-white mb-3">
            {project.title}
          </h3>
          <p className="text-muted text-sm leading-relaxed mb-6">
            {project.fullDesc}
          </p>

          <div className="mb-6">
            <p className="text-white font-medium text-sm mb-2">Tech Stack</p>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="tech-chip">{t}</span>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary flex-1 justify-center text-sm"
            >
              <Github size={16} />
              View Code
            </a>
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex-1 justify-center text-sm"
              >
                <ExternalLink size={16} />
                Live Demo
              </a>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[0] | null>(null);

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <SectionWrapper id="projects" className="section">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="section-badge inline-flex mx-auto">
            <FolderOpen size={12} />
            Projects
          </div>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-white mt-4">
            Featured Work
          </h2>
          <p className="text-muted mt-4 max-w-xl mx-auto">
            Production-grade projects that solve real-world problems with modern technology.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex items-center gap-2 px-5 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-accent text-white shadow-glow"
                  : "text-muted glass hover:text-white hover:bg-white/08"
              }`}
            >
              {cat === "All" && <Filter size={13} />}
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {filtered.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={i}
                onOpen={setSelectedProject}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* GitHub CTA */}
        <div className="text-center mt-12">
          <p className="text-muted text-sm mb-4">
            More projects available on GitHub
          </p>
          <a
            href="https://github.com/pradigiri"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex"
          >
            <Github size={16} />
            View All on GitHub
          </a>
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </SectionWrapper>
  );
}
