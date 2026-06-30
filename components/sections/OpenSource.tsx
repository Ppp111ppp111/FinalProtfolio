"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/common/SectionWrapper";
import { Github, Star, GitFork, ExternalLink } from "lucide-react";

const repos = [
  {
    name: "alt-credit-mcp-server",
    desc: "Production-grade MCP server for alternative credit intelligence in fintech underwriting",
    stars: 48,
    forks: 12,
    lang: "TypeScript",
    langColor: "#3178C6",
    topics: ["MCP", "LangGraph", "Fintech", "AI"],
  },
  {
    name: "healthcare-ai-agent",
    desc: "Multi-agent healthcare AI system using LangGraph for clinical workflow automation",
    stars: 35,
    forks: 8,
    lang: "JavaScript",
    langColor: "#F7DF1E",
    topics: ["LangGraph", "Healthcare", "AI Agents"],
  },
  {
    name: "rag-enterprise-chatbot",
    desc: "Enterprise RAG chatbot with LangChain, Pinecone, and streaming responses",
    stars: 67,
    forks: 19,
    lang: "TypeScript",
    langColor: "#3178C6",
    topics: ["RAG", "LangChain", "Vector DB"],
  },
  {
    name: "mern-docker-saas",
    desc: "Production-ready MERN SaaS boilerplate with Docker, Nginx, CI/CD and auth",
    stars: 82,
    forks: 25,
    lang: "JavaScript",
    langColor: "#F7DF1E",
    topics: ["Docker", "MERN", "SaaS", "Production"],
  },
  {
    name: "node-backend-template",
    desc: "Opinionated Node.js + Express template with JWT auth, rate limiting, and testing",
    stars: 124,
    forks: 41,
    lang: "JavaScript",
    langColor: "#F7DF1E",
    topics: ["Node.js", "Express", "Backend", "Template"],
  },
  {
    name: "ai-resume-analyzer",
    desc: "LLM-powered resume evaluation with ATS scoring and actionable feedback",
    stars: 29,
    forks: 7,
    lang: "TypeScript",
    langColor: "#3178C6",
    topics: ["OpenAI", "LLM", "Next.js"],
  },
];

// Generate a fake contribution heatmap
function ContributionGraph() {
  const weeks = 52;
  const days = 7;
  const levels = [0, 1, 2, 3, 4];
  const colors = [
    "bg-white/04",
    "bg-green-900/60",
    "bg-green-700/70",
    "bg-green-500/80",
    "bg-green-400",
  ];

  const grid = Array.from({ length: weeks }, (_, w) =>
    Array.from({ length: days }, (_, d) => {
      // Simulate higher activity recently
      const recency = w / weeks;
      const rand = Math.random();
      if (rand > 0.45 + recency * 0.3) return 0;
      if (rand > 0.3) return Math.floor(Math.random() * 2) + 1;
      return Math.floor(Math.random() * 2) + 3;
    })
  );

  return (
    <div className="glass-card rounded-2xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-semibold text-sm">
          Contribution Activity
        </h3>
        <a
          href="https://github.com/pradigiri"
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted text-xs hover:text-accent transition-colors flex items-center gap-1"
        >
          View on GitHub <ExternalLink size={11} />
        </a>
      </div>

      <div className="overflow-x-auto">
        <div className="flex gap-1 min-w-max">
          {grid.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-1">
              {week.map((level, di) => (
                <div
                  key={di}
                  className={`w-3 h-3 rounded-sm ${colors[level]} transition-all duration-200 hover:scale-125 cursor-default`}
                  title={`${level * 2} contributions`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2 mt-3 text-muted text-xs">
        <span>Less</span>
        {colors.map((c, i) => (
          <div key={i} className={`w-3 h-3 rounded-sm ${c}`} />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}

export default function OpenSource() {
  return (
    <SectionWrapper id="opensource" className="section">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="section-badge inline-flex mx-auto">
            <Github size={12} />
            Open Source
          </div>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-white mt-4">
            GitHub Activity
          </h2>
          <p className="text-muted mt-4 max-w-xl mx-auto">
            Building in public — from MCP servers to RAG systems and MERN boilerplates.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { label: "Repositories", value: "30+", icon: "📁" },
            { label: "Total Stars", value: "400+", icon: "⭐" },
            { label: "Followers", value: "120+", icon: "👥" },
            { label: "Contributions", value: "800+", icon: "🔥" },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="stat-card"
            >
              <div className="text-2xl mb-1">{s.icon}</div>
              <div className="font-heading text-2xl font-bold gradient-text-blue">
                {s.value}
              </div>
              <div className="text-muted text-xs mt-1">{s.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Contribution heatmap */}
        <div className="mb-10">
          <ContributionGraph />
        </div>

        {/* Pinned repos */}
        <h3 className="text-white font-semibold text-lg mb-5">
          Pinned Repositories
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {repos.map((repo, i) => (
            <motion.a
              key={repo.name}
              href={`https://github.com/pradigiri/${repo.name}`}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              whileHover={{ y: -3 }}
              className="glass-card rounded-xl p-5 hover:border-accent/20 transition-all duration-200 group flex flex-col"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Github size={15} className="text-muted" />
                  <span className="text-accent text-sm font-medium group-hover:underline truncate max-w-[160px]">
                    {repo.name}
                  </span>
                </div>
                <ExternalLink
                  size={13}
                  className="text-muted opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
                />
              </div>

              <p className="text-muted text-xs leading-relaxed mb-4 flex-1">
                {repo.desc}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-3">
                {repo.topics.map((t) => (
                  <span key={t} className="text-xs px-2 py-0.5 bg-white/04 rounded-md text-muted">
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-4 text-muted text-xs">
                <span className="flex items-center gap-1">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: repo.langColor }}
                  />
                  {repo.lang}
                </span>
                <span className="flex items-center gap-1">
                  <Star size={12} />
                  {repo.stars}
                </span>
                <span className="flex items-center gap-1">
                  <GitFork size={12} />
                  {repo.forks}
                </span>
              </div>
            </motion.a>
          ))}
        </div>

        {/* View all */}
        <div className="text-center mt-8">
          <a
            href="https://github.com/pradigiri"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex"
          >
            <Github size={16} />
            View All Repositories
          </a>
        </div>
      </div>
    </SectionWrapper>
  );
}
