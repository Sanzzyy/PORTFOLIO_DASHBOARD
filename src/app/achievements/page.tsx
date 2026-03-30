"use client";
import React, { useState, useMemo } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Trophy, Search } from "lucide-react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import Image from "next/image";
import { MagicCard } from "@/components/MagicCard";
import { Certificates } from "@/data/certificates";

// Animation Variants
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

export default function AchievementsPage() {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredAchievements = useMemo(() => {
    return Certificates.filter((item) => {
      // Search Query Match
      const query = searchQuery.toLowerCase();
      const matchSearch =
        query === "" ||
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.tech.some((t) => t.toLowerCase().includes(query));

      return matchSearch;
    });
  }, [searchQuery]);

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={staggerContainer}
      className="space-y-12"
    >
      {/* HEADER */}
      <motion.section
        variants={fadeInUp}
        className="pb-10 border-b border-zinc-400/60 px-2"
      >
        <h1 className="text-3xl md:text-5xl font-bold text-zinc-100 mb-6 tracking-tight">
          {t("achievements.title") || "Certificates & Achievements"}
        </h1>
        <p className="text-zinc-200 mt-1 max-w-3xl leading-relaxed">
          {t("achievements.subtitle")}
        </p>
      </motion.section>

      {/* FILTER & SEARCH SECTION */}
      <motion.section variants={fadeInUp} className="px-2 space-y-6">
        {/* Search Bar */}
        <div className="relative max-w-md w-full">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-zinc-500" />
          </div>
          <input
            type="text"
            placeholder={t("achievements.search_placeholder")}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-zinc-900/50 border border-zinc-800 text-zinc-200 text-sm rounded-full focus:ring-emerald-500/50 focus:border-emerald-500 block pl-10 p-2.5 transition-all outline-none"
          />
        </div>
      </motion.section>

      {/* GRID SECTION */}
      <motion.section variants={fadeInUp} className="px-2 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="wait">
            {filteredAchievements.length > 0 ? (
              filteredAchievements.map((item, index) => (
                <motion.div
                  key={item.title + index}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25, delay: index * 0.05 }}
                  whileHover={{ y: -5 }}
                  className="h-full"
                >
                  <MagicCard className="h-full flex flex-col rounded-3xl!">
                    {/* Card Image Placeholder */}
                    <div className="aspect-4/3 w-full bg-zinc-950 border-b border-zinc-800/60 flex items-center justify-center relative overflow-hidden shrink-0 p-4">
                      <div className="absolute inset-0 bg-linear-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-10" />
                      {item.image ? (
                        <div className="relative w-full h-full rounded-lg overflow-hidden border border-zinc-800/50 group-hover:border-emerald-500/30 transition-colors">
                          <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                      ) : (
                        <Trophy className="w-12 h-12 text-zinc-700 group-hover:text-emerald-500/40 transition-all duration-500 group-hover:scale-110" />
                      )}
                    </div>

                    {/* Content Area */}
                    <div className="p-6 md:p-8 space-y-4 flex flex-col flex-1">
                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-[0.2em]">
                            Certificate
                          </span>
                        </div>
                        <h3 className="text-xl font-bold text-zinc-100 group-hover:text-emerald-400 transition-colors">
                          {item.title}
                        </h3>
                      </div>

                      <p className="text-zinc-400 text-sm leading-relaxed line-clamp-3">
                        {item.description}
                      </p>

                      {/* Tech Stack Labels */}
                      <div className="flex flex-wrap gap-2 pt-2 mt-auto">
                        {item.tech.map((techItem, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-1 text-[10px] font-medium bg-zinc-950 text-zinc-400 border border-zinc-800 rounded-md group-hover:border-zinc-700 transition-colors"
                          >
                            {techItem}
                          </span>
                        ))}
                      </div>
                    </div>
                  </MagicCard>
                </motion.div>
              ))
            ) : (
              // Empty State
              <motion.div
                key="empty-state"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="col-span-1 md:col-span-2 lg:col-span-3 flex flex-col items-center justify-center py-20 text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-6">
                  {searchQuery ? (
                    <Search className="w-8 h-8 text-emerald-500" />
                  ) : (
                    <Trophy className="w-8 h-8 text-emerald-500" />
                  )}
                </div>
                <h3 className="text-xl font-bold text-zinc-200 mb-2">
                  {searchQuery
                    ? t("achievements.empty_search")
                    : t("achievements.empty_state")}
                </h3>
                {searchQuery && (
                  <p className="text-zinc-500 max-w-sm">"{searchQuery}"</p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.section>
    </motion.div>
  );
}
