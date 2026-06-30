"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Command,
  Search,
  Home,
  User,
  Briefcase,
  Code2,
  FolderOpen,
  Mail,
  Github,
  Linkedin,
  Download,
  ExternalLink,
  BookOpen,
  Cpu,
  ArrowRight,
} from "lucide-react";

const commands = [
  {
    group: "Navigation",
    items: [
      { icon: Home, label: "Go to Home", action: () => scrollTo("hero"), shortcut: "H" },
      { icon: User, label: "About Me", action: () => scrollTo("about"), shortcut: "A" },
      { icon: Briefcase, label: "Experience", action: () => scrollTo("experience"), shortcut: "E" },
      { icon: Code2, label: "Skills", action: () => scrollTo("skills"), shortcut: "S" },
      { icon: FolderOpen, label: "Projects", action: () => scrollTo("projects"), shortcut: "P" },
      { icon: Cpu, label: "System Design", action: () => scrollTo("system-design"), shortcut: "D" },
      { icon: BookOpen, label: "Blog", action: () => scrollTo("blog"), shortcut: "B" },
      { icon: Mail, label: "Contact", action: () => scrollTo("contact"), shortcut: "C" },
    ],
  },
  {
    group: "Links",
    items: [
      { icon: Github, label: "GitHub", action: () => open("https://github.com/pradigiri"), shortcut: "" },
      { icon: Linkedin, label: "LinkedIn", action: () => open("https://linkedin.com/in/pradigiri"), shortcut: "" },
      { icon: Mail, label: "Email Me", action: () => open("mailto:pradip@example.com"), shortcut: "" },
      { icon: Download, label: "Download Resume", action: () => open("/resume.pdf"), shortcut: "" },
    ],
  },
];

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function open(url: string) {
  window.open(url, "_blank", "noopener,noreferrer");
}

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const allItems = commands.flatMap((g) => g.items);
  const filtered = query
    ? allItems.filter((item) =>
        item.label.toLowerCase().includes(query.toLowerCase())
      )
    : allItems;

  const open_ = useCallback(() => {
    setIsOpen(true);
    setQuery("");
    setSelectedIndex(0);
    setTimeout(() => inputRef.current?.focus(), 50);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setQuery("");
  }, []);

  const runCommand = useCallback(
    (action: () => void) => {
      action();
      close();
    },
    [close]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        isOpen ? close() : open_();
      }
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, open_, close]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((i) => Math.min(i + 1, filtered.length - 1));
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((i) => Math.max(i - 1, 0));
      }
      if (e.key === "Enter" && filtered[selectedIndex]) {
        runCommand(filtered[selectedIndex].action);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, filtered, selectedIndex, runCommand]);

  const displayCommands = query
    ? [{ group: "Results", items: filtered }]
    : commands;

  return (
    <>
      {/* Trigger hint */}
      <button
        onClick={open_}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-3 py-2 glass glass-strong rounded-xl text-xs text-muted hover:text-white transition-all duration-200 hover:border-white/20 group"
        aria-label="Open command palette"
        data-cursor="hover"
      >
        <Command size={12} />
        <span className="hidden sm:inline">Press</span>
        <kbd className="px-1.5 py-0.5 bg-white/10 rounded text-xs font-mono">⌘K</kbd>
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[1000]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={close}
            />

            {/* Palette */}
            <motion.div
              className="fixed top-1/4 left-1/2 -translate-x-1/2 z-[1001] w-full max-w-lg"
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="glass-strong rounded-2xl overflow-hidden shadow-2xl border border-white/10 mx-4">
                {/* Search bar */}
                <div className="flex items-center gap-3 px-4 py-3 border-b border-white/08">
                  <Search size={16} className="text-muted shrink-0" />
                  <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      setSelectedIndex(0);
                    }}
                    placeholder="Search commands, sections, links..."
                    className="flex-1 bg-transparent text-white placeholder:text-muted text-sm outline-none"
                  />
                  <kbd className="hidden sm:block text-xs text-muted bg-white/05 px-2 py-1 rounded font-mono">
                    ESC
                  </kbd>
                </div>

                {/* Results */}
                <div className="max-h-80 overflow-y-auto p-2">
                  {filtered.length === 0 ? (
                    <div className="text-center py-8 text-muted text-sm">
                      No results for &quot;{query}&quot;
                    </div>
                  ) : (
                    displayCommands.map((group) => (
                      <div key={group.group} className="mb-2">
                        <p className="text-xs text-muted px-3 py-1.5 font-medium uppercase tracking-widest">
                          {group.group}
                        </p>
                        {group.items.map((item, i) => {
                          const globalIndex = filtered.indexOf(item);
                          const isSelected = globalIndex === selectedIndex;
                          return (
                            <button
                              key={item.label}
                              onClick={() => runCommand(item.action)}
                              onMouseEnter={() =>
                                globalIndex >= 0 && setSelectedIndex(globalIndex)
                              }
                              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-100 text-left group ${
                                isSelected
                                  ? "bg-accent/15 text-white"
                                  : "text-muted hover:text-white hover:bg-white/04"
                              }`}
                            >
                              <item.icon
                                size={16}
                                className={isSelected ? "text-accent" : ""}
                              />
                              <span className="flex-1">{item.label}</span>
                              {item.shortcut && (
                                <kbd className="text-xs bg-white/08 px-1.5 py-0.5 rounded font-mono opacity-50">
                                  {item.shortcut}
                                </kbd>
                              )}
                              <ArrowRight
                                size={14}
                                className={`transition-opacity ${isSelected ? "opacity-60" : "opacity-0 group-hover:opacity-30"}`}
                              />
                            </button>
                          );
                        })}
                      </div>
                    ))
                  )}
                </div>

                {/* Footer */}
                <div className="px-4 py-2 border-t border-white/05 flex items-center justify-between text-xs text-muted">
                  <span className="flex items-center gap-2">
                    <kbd className="bg-white/08 px-1.5 py-0.5 rounded font-mono">↑↓</kbd> Navigate
                    <kbd className="bg-white/08 px-1.5 py-0.5 rounded font-mono ml-2">↵</kbd> Open
                  </span>
                  <span>{filtered.length} commands</span>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
