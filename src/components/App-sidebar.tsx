"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, User, Code2, Video, Trophy, Mail, Download } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Import komponen dari hasil instalasi Animate UI kamu
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/animate-ui/components/radix/sidebar";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import LanguageToggle from "@/components/LanguageToggle";

const navItems = [
  { key: "home", path: "/", icon: Home },
  { key: "about", path: "/about", icon: User },
  { key: "creations", path: "/creations", icon: Video },
  { key: "projects", path: "/projects", icon: Code2 },
  { key: "achievements", path: "/achievements", icon: Trophy },
];

export default function AppSidebar() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const badgeTexts = [t("sidebar.badge.collaborate"), t("sidebar.badge.hire")];
  const [textIndex, setTextIndex] = useState(0);

  // Efek untuk mengganti teks secara otomatis setiap 3 detik
  useEffect(() => {
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % badgeTexts.length);
    }, 3000);

    return () => clearInterval(interval); // Bersihkan interval saat komponen di-unmount
  }, []);
  return (
    <Sidebar variant="floating" collapsible="icon">
      {/* Bagian Header / Logo */}
      <SidebarHeader className="p-4 border-b border-zinc-800/50">
        <div className="flex flex-col items-center gap-2">
          <Image
            src={"/images/foto_me.jpeg"}
            alt="foto_me"
            width={100}
            height={100}
            className="rounded-full"
          ></Image>
          <h2 className="text-xl font-bold tracking-tight text-zinc-100">
            Muhammad Sajid Izzulhaq
          </h2>
          {/* Style Badge Profesional & Animasi Dinamis */}
          <motion.div
            layout="size"
            className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-full bg-emerald-950/40 text-emerald-400 border border-emerald-500/20 shadow-[0_0_15px_-3px_rgba(16,185,129,0.15)]"
          >
            {/* Animasi Dot Online (Berkedip) */}
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>

            {/* Teks Animasi */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={textIndex}
                initial={{ y: 15, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 15, opacity: 0 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="whitespace-nowrap" // PENTING: Mencegah teks terpotong ke bawah
              >
                {badgeTexts[textIndex]}
              </motion.span>
            </AnimatePresence>
          </motion.div>
          {/* Language Switcher Section */}
          <LanguageToggle />
        </div>
      </SidebarHeader>

      {/* Bagian Menu Utama */}
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-zinc-500">
            Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => {
                const isActive = pathname === item.path;
                const menuName = t(`sidebar.nav.${item.key}`);
                return (
                  <SidebarMenuItem key={item.path}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      tooltip={menuName}
                    >
                      <Link
                        href={item.path}
                        className={`transition-colors ${
                          isActive
                            ? "text-emerald-500 hover:text-emerald-400"
                            : "text-zinc-400 hover:text-zinc-100"
                        }`}
                      >
                        <item.icon className="w-4 h-4" />
                        <span>{menuName}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* Bagian Footer / Links & CV */}
      <SidebarFooter className="p-4 border-t border-zinc-800/50 space-y-4">
        <div className="flex items-center justify-center gap-4">
          <Link
            href="https://github.com"
            target="_blank"
            className="text-zinc-500 hover:text-emerald-500 transition-colors"
          >
            <FaGithub className="w-5 h-5" />
          </Link>
          <Link
            href="https://linkedin.com"
            target="_blank"
            className="text-zinc-500 hover:text-emerald-500 transition-colors"
          >
            <FaLinkedin className="w-5 h-5" />
          </Link>
          <Link
            href="mailto:email@example.com"
            className="text-zinc-500 hover:text-emerald-500 transition-colors"
          >
            <Mail className="w-5 h-5" />
          </Link>
        </div>
        <button className="w-full flex items-center justify-center gap-2 bg-zinc-100 hover:bg-white text-zinc-900 px-4 py-2 rounded-lg font-semibold text-sm transition-colors duration-200">
          <Download className="w-4 h-4" />
          <span>{t("sidebar.download_cv")}</span>
        </button>
      </SidebarFooter>
    </Sidebar>
  );
}
