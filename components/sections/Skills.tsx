"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Code2 } from "lucide-react";
import SectionWrapper from "@/components/common/SectionWrapper";

const skillGroups = {
  Backend: {
    color: "#3B82F6",
    skills: [
      { name: "Node.js", level: 92 },
      { name: "Express.js", level: 90 },
      { name: "REST API", level: 95 },
      { name: "JWT Auth", level: 88 },
      { name: "WebSockets", level: 80 },
      { name: "PostgreSQL", level: 85 },
      { name: "MongoDB", level: 82 },
      { name: "Redis", level: 78 },
      { name: "BullMQ", level: 75 },
    ],
  },
  "AI / LLM": {
    color: "#8B5CF6",
    skills: [
      { name: "LangChain", level: 88 },
      { name: "LangGraph", level: 82 },
      { name: "OpenAI API", level: 90 },
      { name: "Gemini API", level: 85 },
      { name: "RAG Systems", level: 83 },
      { name: "Vector DBs", level: 78 },
      { name: "Prompt Eng.", level: 87 },
      { name: "MCP SDK", level: 80 },
      { name: "Agent Workflows", level: 82 },
    ],
  },
  Frontend: {
    color: "#10B981",
    skills: [
      { name: "React", level: 88 },
      { name: "Next.js", level: 85 },
      { name: "TypeScript", level: 82 },
      { name: "Tailwind CSS", level: 90 },
      { name: "Framer Motion", level: 78 },
      { name: "Shadcn UI", level: 80 },
    ],
  },
  DevOps: {
    color: "#F59E0B",
    skills: [
      { name: "Docker", level: 85 },
      { name: "Nginx", level: 80 },
      { name: "AWS", level: 75 },
      { name: "GitHub Actions", level: 82 },
      { name: "Linux", level: 88 },
      { name: "CI/CD", level: 78 },
    ],
  },
  Tools: {
    color: "#EF4444",
    skills: [
      { name: "Git", level: 95 },
      { name: "GitHub", level: 93 },
      { name: "VS Code", level: 95 },
      { name: "Postman", level: 90 },
      { name: "Figma", level: 72 },
    ],
  },
};

type GroupKey = keyof typeof skillGroups;

function SkillBar({
  name,
  level,
  color,
  index,
}: {
  name: string;
  level: number;
  color: string;
  index: number;
}) {
  const { ref, inView } = useInView({ threshold: 0.5, triggerOnce: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 15 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.05 }}
      className="group"
    >
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm text-white font-medium">{name}</span>
        <span className="text-xs text-muted font-mono">{level}%</span>
      </div>
      <div className="h-1.5 bg-white/06 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1, delay: 0.1 + index * 0.04, ease: "easeOut" }}
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const [activeGroup, setActiveGroup] = useState<GroupKey>("Backend");
  const groups = Object.keys(skillGroups) as GroupKey[];
  const current = skillGroups[activeGroup];

  return (
    <SectionWrapper id="skills" className="section">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="section-badge inline-flex mx-auto">
            <Code2 size={12} />
            Skills
          </div>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-white mt-4">
            Tech Stack
          </h2>
          <p className="text-muted mt-4 max-w-xl mx-auto">
            A curated set of tools I use to build production-grade systems.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {groups.map((group) => (
            <button
              key={group}
              onClick={() => setActiveGroup(group)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                activeGroup === group
                  ? "text-white"
                  : "text-muted hover:text-white hover:bg-white/05"
              }`}
              style={
                activeGroup === group
                  ? {
                      backgroundColor: `${skillGroups[group].color}18`,
                      color: skillGroups[group].color,
                      borderColor: `${skillGroups[group].color}30`,
                      border: "1px solid",
                    }
                  : {}
              }
            >
              {group}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeGroup}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="max-w-4xl mx-auto"
          >
            <div className="glass-card rounded-2xl p-8">
              <div className="flex items-center gap-2 mb-6">
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: current.color }}
                />
                <p
                  className="font-heading font-semibold text-lg"
                  style={{ color: current.color }}
                >
                  {activeGroup}
                </p>
                <span className="text-muted text-sm ml-auto">
                  {current.skills.length} skills
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-x-12 gap-y-5">
                {current.skills.map((skill, i) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    color={current.color}
                    index={i}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Chip cloud - all skills */}
        <div className="mt-12 text-center">
          <p className="text-muted text-sm mb-5 uppercase tracking-widest">All Technologies</p>
          <div className="flex flex-wrap gap-2 justify-center max-w-3xl mx-auto">
            {Object.values(skillGroups)
              .flatMap((g) => g.skills)
              .map((s) => (
                <span key={s.name} className="tech-chip">
                  {s.name}
                </span>
              ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
