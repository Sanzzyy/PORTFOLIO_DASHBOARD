"use client";
import SkillsSection from "@/components/SkillsSection";
import { useLanguage } from "@/context/LanguageContext";
import { motion, Variants } from "framer-motion";

// Animation Variants matching About page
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

export default function Home() {
  const { t } = useLanguage();

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={staggerContainer}
      className="space-y-12"
    >
      {/* BARIS 1: Hero / Sambutan */}
      <motion.section
        variants={fadeInUp}
        className="pb-10 border-b border-zinc-400/60 px-2"
      >
        <h1 className="text-3xl md:text-5xl font-bold text-zinc-100 mb-6 tracking-tight">
          {t("home.greeting")}{" "}
          <span className="text-emerald-500">Muhammad Sajid Izzulhaq</span>
        </h1>

        {/* Badge Area */}
        <div className="flex flex-wrap gap-3 mb-6">
          <span className="px-4 py-2 bg-zinc-900 text-zinc-300 text-sm font-medium rounded-full border border-zinc-800 flex items-center gap-2">
            {t("home.badges.location")}
          </span>
          <span className="px-4 py-2 bg-emerald-500/10 text-emerald-500 text-sm font-medium rounded-full border border-emerald-500/20 flex items-center gap-2">
            {t("home.badges.role")}
          </span>
        </div>

        {/* Description Area */}
        <p className="text-zinc-200 text-lg md:text-xl leading-relaxed max-w-7xl">
          {t("home.description")}
        </p>
      </motion.section>

      {/* BARIS 2: Skills Section */}
      <motion.section variants={fadeInUp}>
        <SkillsSection />
      </motion.section>

      {/* BARIS 3: Split Layout (Projects & Highlights) */}
      <motion.section variants={fadeInUp} className="pb-10 px-2">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Kolom Kiri: Featured Project */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-zinc-100">
                {t("home.featured_project")}
              </h2>
              <span className="text-sm text-emerald-500 cursor-pointer hover:underline">
                {t("home.view_all")}
              </span>
            </div>
            {/* Box Placeholder yang lebih tipis/transparan */}
            <div className="h-48 border-2 border-dashed border-zinc-800 rounded-xl flex items-center justify-center text-zinc-500 text-sm hover:border-emerald-500/30 transition-colors">
              [Highlight Card: Syzen Hotel / FinTrack]
            </div>
          </div>

          {/* Kolom Kanan: Recent Highlights / Activity */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-zinc-100">
                {t("home.recent_highlights")}
              </h2>
            </div>
            {/* Box Placeholder yang lebih tipis/transparan */}
            <div className="h-48 border-2 border-dashed border-zinc-800 rounded-xl flex flex-col items-center justify-center text-zinc-500 text-sm gap-2 hover:border-emerald-500/30 transition-colors">
              <span>[Latest TikTok Content Preview]</span>
              <span>- OR -</span>
              <span>[Recent GitHub Contribution Graph]</span>
            </div>
          </div>
        </div>
      </motion.section>
    </motion.div>
  );
}
