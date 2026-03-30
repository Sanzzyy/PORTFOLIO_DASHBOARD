"use client";
import React, { useState, useMemo } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { ExternalLink, Code2 } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { motion, AnimatePresence, Variants } from "framer-motion";
import Image from "next/image";
import { MagicCard } from "@/components/MagicCard";

// Animation Variants matching other pages
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const staggerContainer: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

interface Project {
  title: string;
  typeId: string;
  categoryId: string;
  type: string;
  description: string;
  tech: string[];
  link: string;
  github: string;
  image?: string;
}

export default function ProjectsPage() {
  const { t, getTranslation } = useLanguage();
  const [activeType, setActiveType] = useState("all");
  const [activeCategory, setActiveCategory] = useState("all");

  const projects = getTranslation<Project[]>("projects.list") || [];
  const filters = getTranslation<any>("projects.filters") || {};

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchType = activeType === "all" || project.typeId === activeType;
      const matchCategory =
        activeCategory === "all" ||
        (Array.isArray(project.categoryId)
          ? project.categoryId.includes(activeCategory)
          : project.categoryId === activeCategory);
      return matchType && matchCategory;
    });
  }, [projects, activeType, activeCategory]);

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={staggerContainer}
      className="space-y-12"
    >
      {/* HEADER: Symmetric with Home and About */}
      <motion.section
        variants={fadeInUp}
        className="pb-10 border-b border-zinc-400/60 px-2"
      >
        <h1 className="text-3xl md:text-5xl font-bold text-zinc-100 mb-6 tracking-tight">
          {t("projects.title")}
        </h1>
        <p className="text-zinc-200 mt-1 max-w-3xl leading-relaxed">
          {t("projects.subtitle")}
        </p>
      </motion.section>

      {/* FILTER SECTION */}
      <motion.section variants={fadeInUp} className="px-2 space-y-6">
        {/* Filter Type */}
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em] mr-2">
            Type:
          </span>
          <button
            onClick={() => setActiveType("all")}
            className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-all ${
              activeType === "all"
                ? "bg-emerald-500 text-emerald-950 border-emerald-500"
                : "bg-zinc-900/50 text-zinc-400 border-zinc-800 hover:border-zinc-700"
            }`}
          >
            {filters.all}
          </button>
          {filters.types &&
            Object.entries(filters.types).map(([id, label]: any) => (
              <button
                key={id}
                onClick={() => setActiveType(id)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-all ${
                  activeType === id
                    ? "bg-emerald-500 text-emerald-950 border-emerald-500"
                    : "bg-zinc-900/50 text-zinc-400 border-zinc-800 hover:border-zinc-700"
                }`}
              >
                {label}
              </button>
            ))}
        </div>

        {/* Filter Category */}
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em] mr-2">
            Category:
          </span>
          <button
            onClick={() => setActiveCategory("all")}
            className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-all ${
              activeCategory === "all"
                ? "bg-emerald-500 text-emerald-950 border-emerald-500"
                : "bg-zinc-900/50 text-zinc-400 border-zinc-800 hover:border-zinc-700"
            }`}
          >
            {filters.all}
          </button>
          {filters.categories &&
            Object.entries(filters.categories).map(([id, label]: any) => (
              <button
                key={id}
                onClick={() => setActiveCategory(id)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-all ${
                  activeCategory === id
                    ? "bg-emerald-500 text-emerald-950 border-emerald-500"
                    : "bg-zinc-900/50 text-zinc-400 border-zinc-800 hover:border-zinc-700"
                }`}
              >
                {label}
              </button>
            ))}
        </div>
      </motion.section>

      {/* GRID SECTION */}
      <motion.section variants={fadeInUp} className="px-2 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="wait">
            {filteredProjects.length > 0 ? (
              filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, delay: index * 0.05 }}
                whileHover={{ y: -5 }}
                className="h-full"
              >
                <MagicCard className="h-full flex flex-col rounded-3xl!">
                  {/* Card Image */}
                  <div className="aspect-video w-full bg-zinc-950 border-b border-zinc-800/60 flex items-center justify-center relative overflow-hidden shrink-0">
                    <div className="absolute inset-0 bg-linear-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-10" />
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    ) : (
                      <Code2 className="w-12 h-12 text-zinc-700 group-hover:text-emerald-500/40 transition-all duration-500 group-hover:scale-110" />
                    )}
                  </div>

                  {/* Content Area */}
                  <div className="p-6 md:p-8 space-y-4 flex flex-col flex-1">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <div className="flex gap-2">
                        <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-[0.2em]">
                          {project.type}
                        </span>
                        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em]">
                          •{" "}
                          {Array.isArray(project.categoryId)
                            ? project.categoryId
                                .map((c: string) => filters.categories?.[c] || c)
                                .join(" & ")
                            : filters.categories?.[project.categoryId] ||
                              project.categoryId}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-zinc-500 hover:text-zinc-100 transition-colors"
                          title="View Source Code"
                        >
                          <FaGithub className="w-5 h-5" />
                        </a>
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-zinc-500 hover:text-zinc-100 transition-colors"
                          title="Visit Live Demo"
                        >
                          <ExternalLink className="w-5 h-5" />
                        </a>
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-zinc-100 group-hover:text-emerald-400 transition-colors">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-zinc-400 text-sm leading-relaxed line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tech Stack Labels */}
                  <div className="flex flex-wrap gap-2 pt-2 mt-auto">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 text-[10px] font-medium bg-zinc-950 text-zinc-400 border border-zinc-800 rounded-md group-hover:border-zinc-700 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                </MagicCard>
              </motion.div>
              ))
            ) : (
              <motion.div
                key="empty-state"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="col-span-1 md:col-span-2 flex flex-col items-center justify-center py-20 text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-6">
                  <Code2 className="w-8 h-8 text-emerald-500" />
                </div>
                <h3 className="text-xl font-bold text-zinc-200 mb-2">
                  {t("projects.empty_state")}
                </h3>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.section>
    </motion.div>
  );
}
