"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Briefcase, Calendar, MapPin, ExternalLink } from "lucide-react";
import SectionWrapper from "@/components/common/SectionWrapper";

const experiences = [
  {
    role: "AI Engineering Intern",
    company: "AIMS Doctors × IIT Kanpur",
    period: "2024 – Present",
    location: "Remote, India",
    type: "Internship",
    color: "#3B82F6",
    description:
      "Working on production-grade healthcare AI products in collaboration with AIMS Doctors and an IIT Kanpur professor. Building AI-powered clinical workflows, diagnostic assistance systems, and medical data automation pipelines.",
    highlights: [
      "Built multi-agent AI workflows for medical diagnosis assistance",
      "Designed backend services for clinical data processing (Node.js + FastAPI)",
      "Implemented RAG-based document retrieval for medical knowledge bases",
      "Developed automation systems reducing manual clinical workflows by 40%",
    ],
    tech: ["LangChain", "LangGraph", "Node.js", "PostgreSQL", "OpenAI", "FastAPI"],
  },
  {
    role: "Backend Developer",
    company: "Freelance / Consulting",
    period: "2023 – Present",
    location: "Remote",
    type: "Contract",
    color: "#8B5CF6",
    description:
      "Building scalable REST APIs, authentication systems, and production deployments for startups and businesses. Focus on performance, security, and maintainability.",
    highlights: [
      "Built RESTful APIs with Node.js + Express serving 10k+ users",
      "Implemented JWT & OAuth2 authentication systems",
      "Configured PostgreSQL + MongoDB databases with optimized queries",
      "Deployed applications on AWS with Docker + Nginx + GitHub Actions CI/CD",
    ],
    tech: ["Node.js", "Express", "PostgreSQL", "MongoDB", "Docker", "AWS", "Redis"],
  },
  {
    role: "Full-Stack & AI Products Builder",
    company: "Personal Projects",
    period: "2022 – Present",
    location: "India",
    type: "Personal",
    color: "#10B981",
    description:
      "Independently designing, building, and shipping multiple AI and SaaS products. From concept to production deployment, covering frontend, backend, AI integration, and DevOps.",
    highlights: [
      "Built MCP server for fintech credit intelligence (Production-grade)",
      "Developed multi-agent healthcare assistant with LangGraph",
      "Created enterprise RAG chatbot with vector DB + embeddings",
      "Built AI-powered resume analyzer with LLM evaluation pipeline",
    ],
    tech: ["React", "Next.js", "LangGraph", "MCP SDK", "Docker", "Nginx", "BullMQ"],
  },
];

function ExperienceCard({
  exp,
  index,
}: {
  exp: (typeof experiences)[0];
  index: number;
}) {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
    >
      {/* Timeline dot */}
      <div
        className="absolute left-0 top-6 w-4 h-4 rounded-full border-2 border-black"
        style={{ backgroundColor: exp.color, left: "-9px" }}
      />

      <div className="glass-card rounded-2xl p-6 ml-6 hover:border-white/15 transition-all duration-300">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
          <div>
            <span
              className="inline-block text-xs font-medium px-2.5 py-1 rounded-full mb-2"
              style={{ backgroundColor: `${exp.color}15`, color: exp.color }}
            >
              {exp.type}
            </span>
            <h3 className="font-heading text-xl font-semibold text-white">
              {exp.role}
            </h3>
            <p className="text-accent font-medium mt-0.5">{exp.company}</p>
          </div>
          <div className="flex flex-col items-end gap-1 text-muted text-sm">
            <span className="flex items-center gap-1.5">
              <Calendar size={13} />
              {exp.period}
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin size={13} />
              {exp.location}
            </span>
          </div>
        </div>

        <p className="text-muted text-sm leading-relaxed mb-4">
          {exp.description}
        </p>

        {/* Highlights */}
        <ul className="space-y-2 mb-4">
          {exp.highlights.map((h, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-muted">
              <span
                className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                style={{ backgroundColor: exp.color }}
              />
              {h}
            </li>
          ))}
        </ul>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2">
          {exp.tech.map((t) => (
            <span key={t} className="tech-chip">
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  return (
    <SectionWrapper id="experience" className="section">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-badge inline-flex mx-auto">
            <Briefcase size={12} />
            Experience
          </div>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-white mt-4">
            My Journey
          </h2>
          <p className="text-muted mt-4 max-w-xl mx-auto">
            From internships to freelance projects — building real systems that solve real problems.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent" />

          <div className="space-y-8 pl-2">
            {experiences.map((exp, i) => (
              <ExperienceCard key={exp.role} exp={exp} index={i} />
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
