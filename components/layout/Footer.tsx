"use client";

import { Github, Linkedin, Mail, Twitter, Heart } from "lucide-react";
import { motion } from "framer-motion";

const socials = [
  { icon: Github, href: "https://github.com/pradigiri", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com/in/pradigiri", label: "LinkedIn" },
  { icon: Twitter, href: "https://twitter.com/pradigiri", label: "Twitter" },
  { icon: Mail, href: "mailto:pradip@example.com", label: "Email" },
];

const quickLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#blog", label: "Blog" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  const scrollTo = (href: string) => {
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="border-t border-white/06 mt-0">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center text-sm font-heading font-bold text-white">
                PG
              </div>
              <span className="font-heading font-semibold text-white">
                Pradip Giri
              </span>
            </div>
            <p className="text-muted text-sm leading-relaxed">
              Backend Engineer & Agentic AI Developer building production-grade systems.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <p className="text-white font-medium text-sm mb-3">Quick Links</p>
            <div className="flex flex-col gap-2">
              {quickLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="text-muted hover:text-white text-sm transition-colors text-left"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Socials */}
          <div>
            <p className="text-white font-medium text-sm mb-3">Connect</p>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 glass rounded-xl flex items-center justify-center text-muted hover:text-white hover:border-accent/30 transition-all duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/06 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-muted text-sm">
          <p className="flex items-center gap-1.5">
            Made with{" "}
            <Heart
              size={14}
              className="text-red-500 fill-red-500 animate-pulse"
            />{" "}
            by{" "}
            <span className="text-white font-medium">Pradip Giri</span>
          </p>
          <p>© {new Date().getFullYear()} All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
