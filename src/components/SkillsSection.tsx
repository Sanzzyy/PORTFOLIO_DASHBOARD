"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import type { IconType } from "react-icons";
import {
  FaReact,
  FaGithub,
  FaDocker,
  FaNodeJs,
  FaPython,
  FaFigma,
  FaHtml5,
  FaCss3Alt,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiNextdotjs,
  SiSupabase,
  SiFlutter,
  SiTypescript,
  SiPostgresql,
  SiPrisma,
  SiVercel,
  SiVite,
} from "react-icons/si";

import { DiJavascript } from "react-icons/di";

import { motion, AnimatePresence, Variants } from "framer-motion";

// ---------- types ----------
type Category = "All" | "Frontend" | "Backend" | "Tools";

interface Skill {
  name: string;
  icon: IconType;
  color: string;
  shadow: string;
  category: Category;
}

// ---------- data ----------
const skills: Skill[] = [
  // Frontend
  {
    name: "HTML",
    icon: FaHtml5,
    color: "#E44D26",
    shadow: "rgba(228,77,38,0.35)",
    category: "Frontend",
  },
  {
    name: "CSS",
    icon: FaCss3Alt,
    color: "#264DE4",
    shadow: "rgba(38,74,228,0.35)",
    category: "Frontend",
  },
  {
    name: "Javascript",
    icon: DiJavascript,
    color: "#F7DF1E",
    shadow: "rgba(247,223,30,0.35)",
    category: "Frontend",
  },
  {
    name: "React",
    icon: FaReact,
    color: "#61DAFB",
    shadow: "rgba(97,218,251,0.35)",
    category: "Frontend",
  },
  {
    name: "Next.js",
    icon: SiNextdotjs,
    color: "#ffffff",
    shadow: "rgba(255,255,255,0.2)",
    category: "Frontend",
  },
  {
    name: "Tailwind",
    icon: SiTailwindcss,
    color: "#06B6D4",
    shadow: "rgba(6,182,212,0.35)",
    category: "Frontend",
  },
  {
    name: "Flutter",
    icon: SiFlutter,
    color: "#02569B",
    shadow: "rgba(2,86,155,0.35)",
    category: "Frontend",
  },
  {
    name: "TypeScript",
    icon: SiTypescript,
    color: "#3178C6",
    shadow: "rgba(49,120,198,0.35)",
    category: "Frontend",
  },
  {
    name: "Vite",
    icon: SiVite,
    color: "#646CFF",
    shadow: "rgba(100,108,255,0.35)",
    category: "Frontend",
  },
  // Backend
  {
    name: "Supabase",
    icon: SiSupabase,
    color: "#3ECF8E",
    shadow: "rgba(62,207,142,0.35)",
    category: "Backend",
  },
  {
    name: "Node.js",
    icon: FaNodeJs,
    color: "#339933",
    shadow: "rgba(51,153,51,0.35)",
    category: "Backend",
  },
  {
    name: "PostgreSQL",
    icon: SiPostgresql,
    color: "#4169E1",
    shadow: "rgba(65,105,225,0.35)",
    category: "Backend",
  },
  {
    name: "Prisma",
    icon: SiPrisma,
    color: "#2D3748",
    shadow: "rgba(45,55,72,0.35)",
    category: "Backend",
  },
  {
    name: "Python",
    icon: FaPython,
    color: "#3776AB",
    shadow: "rgba(55,118,171,0.35)",
    category: "Backend",
  },
  // Tools
  {
    name: "Docker",
    icon: FaDocker,
    color: "#2496ED",
    shadow: "rgba(36,150,237,0.35)",
    category: "Tools",
  },
  {
    name: "Git/GitHub",
    icon: FaGithub,
    color: "#ffffff",
    shadow: "rgba(255,255,255,0.2)",
    category: "Tools",
  },
  {
    name: "Figma",
    icon: FaFigma,
    color: "#F24E1E",
    shadow: "rgba(242,78,30,0.35)",
    category: "Tools",
  },
  {
    name: "Vercel",
    icon: SiVercel,
    color: "#ffffff",
    shadow: "rgba(255,255,255,0.2)",
    category: "Tools",
  },
];

const categories: Category[] = ["All", "Frontend", "Backend", "Tools"];

// ---------- variants ----------
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 15, scale: 0.9 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 24,
    },
  },
  exit: { opacity: 0, scale: 0.9, transition: { duration: 0.2 } },
};

// ---------- component ----------
export default function SkillsSection() {
  const [active, setActive] = useState<Category>("All");
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);

  // Filter skills
  const filtered =
    active === "All" ? skills : skills.filter((s) => s.category === active);

  // Update the sliding indicator position
  const updateIndicator = useCallback(() => {
    const idx = categories.indexOf(active);
    const btn = tabsRef.current[idx];
    if (btn) {
      setIndicatorStyle({
        left: btn.offsetLeft,
        width: btn.offsetWidth,
      });
    }
  }, [active]);

  useEffect(() => {
    // Initial update needs a slight delay to ensure fonts/layout are calculated
    const timer = setTimeout(() => updateIndicator(), 50);
    window.addEventListener("resize", updateIndicator);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", updateIndicator);
    };
  }, [updateIndicator]);

  return (
    <section className="pb-10 px-2 border-b border-zinc-400/60 overflow-hidden ">
      {/* Header */}
      <div className="flex flex-col gap-5 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-zinc-100">
            Tech Stack & Skills
          </h2>
          <p className="text-zinc-500 text-sm mt-1">
            Technologies I work with daily
          </p>
        </div>

        {/* Category Tabs with sliding indicator */}
        <div className="relative flex gap-1 text-sm bg-zinc-900/50 p-1.5 rounded-full border border-zinc-800/50 w-fit backdrop-blur-md">
          {/* Sliding indicator */}
          <div
            className="absolute top-1.5 bottom-1.5 rounded-full bg-zinc-800 shadow-sm border border-zinc-700/50 transition-all duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] z-0"
            style={{
              left: `${indicatorStyle.left}px`,
              width: `${indicatorStyle.width}px`,
            }}
          />
          {categories.map((cat, i) => (
            <button
              key={cat}
              ref={(el) => {
                tabsRef.current[i] = el;
              }}
              onClick={() => setActive(cat)}
              className={`relative z-10 px-5 py-2 rounded-full font-medium transition-all duration-300 cursor-pointer select-none ${
                active === cat
                  ? "text-zinc-100"
                  : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Skills Container — Flex Wrap (Capsule Style) */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        key={active} // Re-trigger animation when category changes
        className="flex flex-wrap items-center gap-3 md:gap-4 lg:max-w-4xl"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((skill) => (
            <SkillCard key={skill.name} skill={skill} />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

// ---------- Capsule Card ----------
function SkillCard({ skill }: { skill: Skill }) {
  const Icon = skill.icon;

  return (
    <motion.div
      layout
      variants={itemVariants}
      initial="hidden"
      animate="show"
      exit="exit"
      whileHover={{ y: -3, scale: 1.02 }}
      whileTap={{ scale: 0.96 }}
      className="group relative flex items-center gap-2.5 px-4 md:px-5 py-2.5 rounded-full border border-zinc-800/60 bg-zinc-900/30 backdrop-blur-md cursor-pointer select-none overflow-hidden transition-colors duration-300 hover:bg-zinc-800/50"
      onMouseEnter={(e) => {
        const el = e.currentTarget;
        el.style.borderColor = skill.color + "50";
        el.style.boxShadow = `0 4px 20px ${skill.shadow}, inset 0 0 15px ${skill.shadow.replace("0.35", "0.05")}`;
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget;
        el.style.borderColor = "";
        el.style.boxShadow = "";
      }}
    >
      {/* Subtle background glow on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-full pointer-events-none"
        style={{
          background: skill.color,
        }}
      />

      {/* Colored Icon that rotates on hover */}
      <div className="relative z-10 flex items-center justify-center">
        <Icon
          className="text-lg sm:text-xl transition-all duration-400 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:rotate-15 group-hover:drop-shadow-lg"
          style={{ color: skill.color }}
        />
      </div>

      {/* Label */}
      <span className="relative z-10 text-sm font-semibold text-zinc-300 group-hover:text-zinc-100 transition-colors duration-300 tracking-tight">
        {skill.name}
      </span>
    </motion.div>
  );
}
