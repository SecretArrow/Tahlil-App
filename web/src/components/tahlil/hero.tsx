"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { heroInfo } from "@/data/tahlil-content";
import { type TahlilMode } from "@/data/tahlil-content-ringkas";
import { useTahlilMode } from "@/components/tahlil-mode-provider";

type CtaButton = {
  href: string;
  label: string;
  variant: "primary" | "secondary";
};

const modeCtas: Record<TahlilMode, CtaButton[]> = {
  ringkas: [
    { href: "#rk-tawassul-nabi", label: "Mulai", variant: "primary" },
    { href: "#rk-tahlil-wirid", label: "Tahlil", variant: "secondary" },
    { href: "#rk-doa-penutup", label: "Doa", variant: "secondary" },
  ],
  lengkap: [
    { href: "#pembuka-basmalah-syahadat", label: "Mulai", variant: "primary" },
    { href: "#tahlil-la-ilaha-illallah", label: "Tahlil", variant: "secondary" },
    { href: "#afdhaludz-dzikr", label: "Dzikir", variant: "secondary" },
    { href: "#doa-tahlil-pembuka-doa", label: "Doa", variant: "secondary" },
  ],
};

const modeDescriptions: Record<TahlilMode, string> = {
  ringkas:
    "Rangkaian ringkas tahlil dan doa arwah sesuai standar Tahlil & Doa Arwah Indonesia — tawassul, surat-surat pilihan, tahlil & wirid, hingga doa penutup.",
  lengkap: heroInfo.description,
};

const modeMeta: Record<TahlilMode, string> = {
  ringkas: "14 bagian — Tahlil & Doa Arwah (NU Online / MUI)",
  lengkap: "32 bagian — Kitab Tahlil Lengkap Malam Jumat",
};

const modeOptions = ["ringkas", "lengkap"] as const;

export function Hero() {
  const { mode, setMode } = useTahlilMode();

  const handleMode = (next: TahlilMode) => {
    if (next === mode) return;
    setMode(next);
    // Rangkaian bacaan berubah total — kembali ke atas agar user mulai
    // dari awal dengan daftar isi yang baru.
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-14 sm:pt-32 lg:pt-40 lg:pb-20">
      {/* Decorative background orbs */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="absolute -top-32 -right-24 h-72 w-72 rounded-full bg-emerald-500/15 blur-3xl dark:bg-emerald-500/20"
        />
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="absolute top-20 -left-20 h-72 w-72 rounded-full bg-amber-400/15 blur-3xl dark:bg-amber-400/15"
        />
      </div>

      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
        >
          {heroInfo.title}
        </motion.h1>

        {/* Subtitle (only when non-empty) */}
        {heroInfo.subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-3 text-lg font-medium text-primary sm:text-xl"
          >
            {heroInfo.subtitle}
          </motion.p>
        )}

        {/* Bismillah */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          dir="rtl"
          lang="ar"
          className="mt-6 font-arabic text-2xl leading-relaxed text-foreground sm:text-3xl"
        >
          {heroInfo.arabicBismillah}
        </motion.p>

        {/* Mode switch — Ringkas / Lengkap */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8"
        >
          <div
            role="tablist"
            aria-label="Mode bacaan tahlil"
            className="inline-flex items-center rounded-full border border-border bg-card/70 p-1 shadow-sm backdrop-blur"
          >
            {modeOptions.map((m) => (
              <button
                key={m}
                type="button"
                role="tab"
                aria-selected={mode === m}
                onClick={() => handleMode(m)}
                className={`rounded-full px-6 py-2 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  mode === m
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {m === "ringkas" ? "Ringkas" : "Lengkap"}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-muted-foreground">{modeMeta[mode]}</p>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mx-auto mt-4 max-w-2xl text-sm text-muted-foreground sm:text-base"
        >
          {modeDescriptions[mode]}
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          {modeCtas[mode].map((btn) => (
            <a
              key={btn.href}
              href={btn.href}
              className={
                btn.variant === "primary"
                  ? "inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-md transition-all hover:shadow-lg hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  : "inline-flex items-center justify-center rounded-full border border-border bg-card/60 px-6 py-3 text-sm font-semibold text-foreground backdrop-blur transition-all hover:bg-accent"
              }
            >
              {btn.label}
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
