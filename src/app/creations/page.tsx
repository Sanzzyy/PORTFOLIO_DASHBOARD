"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Play, ExternalLink } from "lucide-react";
import { motion, Variants } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { MagicCard } from "@/components/MagicCard";

// ==========================================
// ANIMATION VARIANTS
// ==========================================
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

// ==========================================
// DATA KONTEN TIKTOK
// ==========================================
const TIKTOK_VIDEOS = [
  {
    id: 1,
    thumbnail: "/images/creations/content_1.png", // Isi dengan path gambar "/images/tiktok-1.jpg"
    url: "https://tiktok.com/@username/video/12345",
    views: "12.5K",
    title: "content_1",
  },
  {
    id: 2,
    thumbnail: "/images/creations/content_2.png",
    url: "https://tiktok.com/@username/video/12345",
    views: "8.2K",
    title: "content_2",
  },
  {
    id: 3,
    thumbnail: "/images/creations/content_3.png",
    url: "https://tiktok.com/@username/video/12345",
    views: "45.1K",
    title: "content_3",
  },
  {
    id: 4,
    thumbnail: "/images/creations/content_4.png",
    url: "https://tiktok.com/@username/video/12345",
    views: "100K+",
    title: "content_4",
  },
  {
    id: 5,
    thumbnail: "/images/creations/content_5.png",
    url: "https://tiktok.com/@username/video/12345",
    views: "5.4K",
    title: "content_5",
  },
  {
    id: 6,
    thumbnail: "/images/creations/content_6.png",
    url: "https://tiktok.com/@username/video/12345",
    views: "5.4K",
    title: "content_6",
  },
];

export default function CreationsPage() {
  const { t } = useLanguage();

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={staggerContainer}
      className="space-y-12"
    >
      {/* HEADER HALAMAN */}
      <motion.section
        variants={fadeInUp}
        className="pb-10 border-b border-zinc-400/60 px-2"
      >
        <h1 className="text-3xl md:text-5xl font-bold text-zinc-100 mb-6 tracking-tight">
          {t("creations.title") || "Creations"}
        </h1>
        <p className="text-zinc-200 mt-1 max-w-3xl leading-relaxed">
          {t("creations.subtitle")}
        </p>
      </motion.section>

      {/* GRID KONTEN TIKTOK (Sesuai dengan Grid Projects) */}
      <motion.section variants={fadeInUp} className="px-2 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {TIKTOK_VIDEOS.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.25, delay: index * 0.05 }}
              whileHover={{ y: -5 }}
              className="h-full"
            >
              <MagicCard className="h-full flex flex-col p-1.5 rounded-3xl! overflow-hidden group">
                <Link
                  href={video.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col h-full relative"
                >
                  {/* Area Thumbnail (Rasio 5:7) */}
                  <div className="relative aspect-5/7 w-full rounded-2xl bg-zinc-950 overflow-hidden flex items-center justify-center border border-zinc-800/50 group-hover:border-emerald-500/30 transition-colors">
                    {video.thumbnail ? (
                      <Image
                        src={video.thumbnail}
                        alt={video.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110 group-hover:opacity-80"
                      />
                    ) : (
                      // Placeholder Keren jika thumbnail belum ada
                      <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 to-zinc-950 flex flex-col items-center justify-center text-zinc-700 group-hover:text-emerald-500/50 transition-colors">
                        <Play className="w-12 h-12 mb-2" />
                        <span className="text-xs font-medium uppercase tracking-widest">
                          No Thumbnail
                        </span>
                      </div>
                    )}

                    {/* Overlay Hitam Transparan saat di-hover */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="bg-emerald-500 text-zinc-950 flex items-center justify-center w-14 h-14 rounded-full transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 shadow-[0_0_20px_rgba(16,185,129,0.4)]">
                        <Play className="w-6 h-6 fill-current ml-1" />
                      </div>
                    </div>

                    {/* Icon External Link (Pojok Kanan Atas) */}
                    <div className="absolute top-3 right-3 bg-black/40 backdrop-blur-md p-2 rounded-xl border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                      <ExternalLink className="w-4 h-4 text-emerald-400" />
                    </div>
                  </div>
                </Link>
              </MagicCard>
            </motion.div>
          ))}
        </div>
      </motion.section>
    </motion.div>
  );
}
