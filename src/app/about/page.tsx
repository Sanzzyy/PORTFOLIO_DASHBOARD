"use client";
import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import {
  Users,
  GraduationCap,
  Calendar,
  MapPin,
  User as UserIcon,
  ChevronDown,
  Briefcase,
  BookOpen,
} from "lucide-react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { MagicCard } from "@/components/MagicCard";
import Image from "next/image";

// Smooth fadeInUp animation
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

export default function AboutPage() {
  const { t, getTranslation } = useLanguage();
  const [showOrgDetail, setShowOrgDetail] = useState(false);

  const introDescription =
    getTranslation<string[]>("about.intro.description") || [];

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={staggerContainer}
      className="space-y-12"
    >
      {/* HEADER: Symmetric with Home and Projects */}
      <motion.section
        variants={fadeInUp}
        className="pb-10 border-b border-zinc-400/60 px-2"
      >
        <h1 className="text-3xl md:text-5xl font-bold text-zinc-200 mb-6 tracking-tight">
          {t("about.title")}
        </h1>
        <p className="text-zinc-200 mt-1">{t("about.subtitle")}</p>
      </motion.section>

      {/* BARIS 1: About Me Intro Description */}
      <motion.section
        variants={fadeInUp}
        className="pb-10 border-b border-zinc-400/60 px-2"
      >
        <h2 className="text-xl font-semibold text-zinc-200 mb-4 flex items-center gap-2">
          <UserIcon className="w-5 h-5 text-emerald-500" />
          {t("about.intro.title")}
        </h2>
        <div className="text-zinc-200 text-lg leading-relaxed max-w-4xl space-y-4">
          {Array.isArray(introDescription) ? (
            introDescription.map((para, i) => <p key={i}>{para}</p>)
          ) : (
            <p>{introDescription}</p>
          )}
        </div>
      </motion.section>

      {/* BARIS 2: Organizational Experience */}
      <motion.section
        variants={fadeInUp}
        className="pb-10 border-b border-zinc-400/60 px-2"
      >
        <h2 className="text-xl font-semibold text-zinc-200 mb-6 flex items-center gap-2">
          <Users className="w-5 h-5 text-emerald-500" />
          {t("about.organization_section.title")}
        </h2>

        <MagicCard>
          <div className="p-6 md:p-8">
            <div className="flex flex-col md:flex-row gap-6 md:gap-8">
              {/* Kiri: Gambar Organisasi */}
              <div className="shrink-0">
                <Image
                  src="/images/about/PROTEK.jpg"
                  alt="PROTEK Organization"
                  width={80}
                  height={80}
                  className="w-16 h-16 md:w-20 md:h-20 rounded-xl object-cover"
                />
              </div>

              {/* Kanan: Detail Konten */}
              <div className="flex flex-col justify-center flex-1 ">
                <h3 className="text-lg md:text-xl font-bold text-zinc-100 group-hover:text-emerald-400 transition-colors">
                  {t("about.organization_section.name")}
                </h3>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-3 text-sm text-zinc-500">
                  <span className="font-medium text-emerald-500 bg-emerald-500/10 px-2.5 py-0.5 rounded-md border border-emerald-500/20">
                    {t("about.organization_section.role")}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4" />{" "}
                    {t("about.organization_section.period")}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4" />{" "}
                    {t("about.organization_section.location")}
                  </span>
                </div>
                <p className="mt-4 text-zinc-400 leading-relaxed">
                  {t("about.organization_section.description")}
                </p>

                {/* View Detail Button */}
                <button
                  onClick={() => setShowOrgDetail(!showOrgDetail)}
                  className="mt-4 flex items-center gap-1.5 text-sm font-medium text-emerald-500 hover:text-emerald-400 transition-colors w-fit"
                >
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-300 ${
                      showOrgDetail ? "rotate-180" : ""
                    }`}
                  />
                  {showOrgDetail
                    ? t("about.organization_section.hide_detail")
                    : t("about.organization_section.view_detail")}
                </button>

                {/* Expandable Detail Section */}
                <AnimatePresence>
              {showOrgDetail && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className=" mt-6 pt-6 border-t border-zinc-800/60 grid grid-cols-1 xl:grid-cols-2 gap-8">
                    {/* Role Progression */}
                    <div>
                      <h4 className="text-sm font-semibold text-zinc-300 mb-4 flex items-center gap-2">
                        <Briefcase className="w-4 h-4 text-emerald-500" />
                        {t("about.organization_section.journey_title")}
                      </h4>
                      <div className="space-y-3">
                        {(
                          getTranslation<{ role: string; period: string }[]>(
                            "about.organization_section.journey",
                          ) || []
                        ).map((item, i, arr) => (
                          <div key={i} className="flex items-start gap-3">
                            <div className="flex flex-col items-center mt-1">
                              <div
                                className={`w-2.5 h-2.5 rounded-full ${
                                  i === arr.length - 1
                                    ? "bg-emerald-500"
                                    : "bg-zinc-600"
                                }`}
                              />
                              {i < arr.length - 1 && (
                                <div className="w-px h-6 bg-zinc-700 mt-1" />
                              )}
                            </div>
                            <div>
                              <p
                                className={`text-sm font-medium ${
                                  i === arr.length - 1
                                    ? "text-emerald-400"
                                    : "text-zinc-400"
                                }`}
                              >
                                {item.role}
                              </p>
                              <p className="text-xs text-zinc-600">
                                {item.period}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Skills Learned */}
                    <div>
                      <h4 className="text-sm font-semibold text-zinc-300 mb-4 flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-emerald-500" />
                        {t("about.organization_section.skills_title")}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {(
                          getTranslation<string[]>(
                            "about.organization_section.skills",
                          ) || []
                        ).map((skill, i) => (
                          <span
                            key={i}
                            className="px-3 py-1.5 text-xs font-medium bg-zinc-950 text-zinc-400 border border-zinc-800 rounded-lg"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </MagicCard>
      </motion.section>

      {/* BARIS 3: Education */}
      <motion.section variants={fadeInUp} className="pb-20 px-2">
        <h2 className="text-xl font-semibold text-zinc-200 mb-6 flex items-center gap-2">
          <GraduationCap className="w-5 h-5 text-emerald-500" />
          {t("about.education_section.title")}
        </h2>

        <div className="space-y-6">
          {/* University Journey */}
          <MagicCard>
            <div className="p-6 md:p-8">
              <div className="flex flex-col md:flex-row gap-6 md:gap-8">
                <div className="shrink-0">
                  <Image
                    src="/images/about/UTI.png"
                    alt="Universitas Teknokrat Indonesia"
                    width={80}
                    height={80}
                    className="w-16 h-16 md:w-20 md:h-20 rounded-xl object-cover"
                  />
                </div>
                <div className="flex flex-col justify-center flex-1">
                  <h3 className="text-lg md:text-xl font-bold text-zinc-100 group-hover:text-emerald-400 transition-colors">
                    {t("about.education_section.uni.name")}
                  </h3>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-3 text-sm text-zinc-500">
                    <span className="font-medium text-zinc-300 bg-zinc-800 px-2.5 py-0.5 rounded-md border border-zinc-700">
                      {t("about.education_section.uni.role")}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4" />{" "}
                      {t("about.education_section.uni.period")}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4" />{" "}
                      {t("about.education_section.uni.location")}
                    </span>
                  </div>
                  <p className="mt-4 text-zinc-400 leading-relaxed">
                    {t("about.education_section.uni.description")}
                  </p>
                </div>
              </div>
            </div>
          </MagicCard>

          {/* SMK Journey */}
          <MagicCard>
            <div className="p-6 md:p-8">
              <div className="flex flex-col md:flex-row gap-6 md:gap-8">
                <div className="shrink-0">
                  <Image
                    src="/images/about/SMKN4.png"
                    alt="SMK Negeri 1 Guntur"
                    width={80}
                    height={80}
                    className="w-16 h-16 md:w-20 md:h-20 rounded-xl object-cover"
                  />
                </div>
                <div className="flex flex-col justify-center flex-1">
                  <h3 className="text-lg md:text-xl font-bold text-zinc-100 group-hover:text-emerald-400 transition-colors">
                    {t("about.education_section.smk.name")}
                  </h3>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-3 text-sm text-zinc-500">
                    <span className="font-medium text-zinc-300 bg-zinc-800 px-2.5 py-0.5 rounded-md border border-zinc-700">
                      {t("about.education_section.smk.role")}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4" />{" "}
                      {t("about.education_section.smk.period")}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4" />{" "}
                      {t("about.education_section.smk.location")}
                    </span>
                  </div>
                  <p className="mt-4 text-zinc-400 leading-relaxed">
                    {t("about.education_section.smk.description")}
                  </p>
                </div>
              </div>
            </div>
          </MagicCard>
        </div>
      </motion.section>
    </motion.div>
  );
}
