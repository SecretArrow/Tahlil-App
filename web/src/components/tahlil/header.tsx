"use client";

import * as React from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, Moon, BookOpen, X, Type, Eye } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { getTahlilSections, type TahlilMode } from "@/data/tahlil-content-ringkas";
import { useTahlilMode } from "@/components/tahlil-mode-provider";

/** Item nav desktop — kurasi per mode agar label tidak duplikat. */
const navItems: Record<TahlilMode, { id: string; label: string }[]> = {
  ringkas: [
    { id: "rk-pembuka", label: "Pembuka" },
    { id: "rk-tawassul-nabi", label: "Tawassul" },
    { id: "rk-surah-al-ikhlas", label: "Ikhlas" },
    { id: "rk-surah-al-falaq", label: "Falaq" },
    { id: "rk-surah-an-nas", label: "Nas" },
    { id: "rk-surah-al-fatihah", label: "Fatihah" },
    { id: "rk-tahlil-wirid", label: "Tahlil" },
  ],
  lengkap: [
    { id: "pembuka-basmalah-syahadat", label: "Pembuka" },
    { id: "tawassul-nabi", label: "Tawassul" },
    { id: "surah-al-ikhlas", label: "Ikhlas" },
    { id: "ayat-kursi", label: "Ayat Kursi" },
    { id: "tahlil-la-ilaha-illallah", label: "Tahlil" },
    { id: "doa-tahlil-pembuka-doa", label: "Doa" },
  ],
};

type HeaderProps = {
  onOpenNav: () => void;
  onOpenArabicStyle: () => void;
  onOpenDisplay: () => void;
};

export function Header({ onOpenNav, onOpenArabicStyle, onOpenDisplay }: HeaderProps) {
  const { mode } = useTahlilMode();
  const sections = getTahlilSections(mode);
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = React.useState(false);
  const [activeId, setActiveId] = React.useState<string>("");

  useMotionValueEvent(scrollY, "change", (v) => {
    setScrolled(v > 24);
  });

  // Track active section — re-run saat mode berganti (set seksi berubah).
  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 },
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [mode, sections]);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass border-b border-border/60 shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-foreground transition-opacity hover:opacity-80"
        >
          <motion.span
            initial={{ rotate: -180, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white shadow-md dark:from-emerald-500 dark:to-teal-600"
          >
            <BookOpen className="h-5 w-5" strokeWidth={2.2} />
          </motion.span>
          <div className="flex flex-col leading-none">
            <span className="font-semibold tracking-tight">Tahlil</span>
            <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              {mode === "ringkas" ? "Tahlil Ringkas" : "Tahlil Lengkap"}
            </span>
          </div>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1.5">
          {navItems[mode].map(({ id, label }) => {
            const s = sections.find((sec) => sec.id === id);
            if (!s) return null;
            const isActive = activeId === s.id;
            return (
              <a
                key={s.id}
                href={`#${s.id}`}
                className={`group flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[13px] font-medium transition-all duration-200 ${
                  isActive
                    ? "border-primary/30 bg-primary/10 text-primary shadow-sm"
                    : "border-border/60 bg-background/40 text-muted-foreground hover:border-primary/30 hover:bg-accent hover:text-foreground"
                }`}
              >
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold leading-none transition-colors ${
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground group-hover:bg-primary/15 group-hover:text-primary"
                  }`}
                >
                  {s.number}
                </span>
                <span>{label}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenDisplay}
            aria-label="Pengaturan tampilan bacaan"
            title="Tampilan bacaan"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background/80 backdrop-blur-md transition-colors hover:bg-accent"
          >
            <Eye className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={onOpenArabicStyle}
            aria-label="Pengaturan tampilan teks"
            title="Pengaturan tampilan teks (Arab, Latin, terjemahan)"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background/80 backdrop-blur-md transition-colors hover:bg-accent"
          >
            <Type className="h-5 w-5" />
          </button>
          <ThemeToggle />
          <button
            type="button"
            onClick={onOpenNav}
            aria-label="Buka daftar isi"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background/80 backdrop-blur-md transition-colors hover:bg-accent"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>
    </motion.header>
  );
}

export function MobileNav({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { mode, setMode } = useTahlilMode();
  const sections = getTahlilSections(mode);
  return (
    <motion.div
      initial={false}
      animate={{ x: open ? 0 : "100%" }}
      transition={{ type: "spring", stiffness: 320, damping: 34 }}
      className="fixed inset-y-0 right-0 z-[70] w-[82%] max-w-sm glass border-l border-border shadow-2xl"
      aria-hidden={!open}
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-border p-4">
          <div>
            <p className="font-semibold">Daftar Isi</p>
            <p className="text-xs text-muted-foreground">{sections.length} bagian</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup daftar isi"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-accent"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto p-3">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              onClick={onClose}
              className="flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-accent"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                {s.number}
              </span>
              <span className="flex flex-col">
                <span className="text-sm font-medium leading-tight">{s.title}</span>
                {s.subtitle && (
                  <span className="text-xs text-muted-foreground leading-tight mt-0.5">
                    {s.subtitle}
                  </span>
                )}
              </span>
            </a>
          ))}
        </nav>
        <div className="border-t border-border p-4">
          <div className="mb-3">
            <p className="mb-1.5 text-center text-[11px] uppercase tracking-wide text-muted-foreground">
              Mode Bacaan
            </p>
            <div className="flex items-center rounded-full border border-border bg-card p-1">
              {(["ringkas", "lengkap"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  className={`flex-1 rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                    mode === m
                      ? "bg-primary text-primary-foreground shadow"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {m === "ringkas" ? "Ringkas" : "Lengkap"}
                </button>
              ))}
            </div>
          </div>
          <p className="text-center text-xs text-muted-foreground">
            Sumber: {mode === "ringkas" ? "Tahlil & Doa Arwah — NU Online / MUI" : "Salik Channel"}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
