"use client";

import * as React from "react";
import {
  ArabicStyleSettings,
  ArabicStyleMode,
  defaultArabicSettings,
  arabicStyleModes,
} from "@/data/arabic-style";
import { COOKIE_KEYS, getCookie, setCookie } from "@/lib/cookies/client";

type Ctx = {
  settings: ArabicStyleSettings;
  setMode: (mode: ArabicStyleMode) => void;
  setBold: (v: boolean) => void;
  setFontSize: (v: number) => void;
  setLineHeight: (v: number) => void;
  setBodyLineHeight: (v: number) => void;
  setWordSpacing: (v: number) => void;
  setLetterSpacing: (v: number) => void;
  setAlign: (a: ArabicStyleSettings["align"]) => void;
  reset: () => void;
};

const ArabicStyleContext = React.createContext<Ctx | null>(null);

function parseStored(raw: string | null): ArabicStyleSettings {
  if (!raw) return defaultArabicSettings;
  try {
    const parsed = JSON.parse(raw) as Partial<ArabicStyleSettings>;
    // Migrate from the pre-fix default values: lineHeight 2.1 (way too
    // loose within an ayah) and bodyLineHeight 0.3em (way too tight
    // between ayah blocks). If a user has these EXACT old defaults
    // stored — i.e. they never meaningfully customized the spacing —
    // swap them for the new defaults (1.6 / 0.8em) so they get the
    // fixed hierarchy automatically. Users with any other value keep
    // their explicit choice.
    const isOldLineHeightDefault =
      typeof parsed.lineHeight === "number" && parsed.lineHeight === 2.1;
    const isOldBodyLineHeightDefault =
      typeof parsed.bodyLineHeight === "number" && parsed.bodyLineHeight === 0.3;
    if (isOldLineHeightDefault) parsed.lineHeight = defaultArabicSettings.lineHeight;
    if (isOldBodyLineHeightDefault) parsed.bodyLineHeight = defaultArabicSettings.bodyLineHeight;
    // Valid mode keys — kept in one place so the new font modes
    // (uthmani/noto/lateef) are accepted by both parser copies.
    const isValidMode =
      parsed.mode === "standard" ||
      parsed.mode === "quran" ||
      parsed.mode === "naskhi" ||
      parsed.mode === "uthmani" ||
      parsed.mode === "noto" ||
      parsed.mode === "lateef";
    // MIGRATION (bold): before the "Mode Tebal" toggle existed, the CSS
    // class .font-arabic-naskhi hard-coded font-weight: 700, so Naskhi
    // users saw bold text. Cookies written by that version have no `bold`
    // field — default those Naskhi users to bold so their look is
    // preserved after the hardcode is removed.
    const legacyNaskhiNoBold = parsed.mode === "naskhi" && parsed.bold === undefined;
    return {
      mode: isValidMode && parsed.mode ? parsed.mode : "quran",
      bold:
        typeof parsed.bold === "boolean"
          ? parsed.bold
          : legacyNaskhiNoBold
            ? true
            : defaultArabicSettings.bold,
      fontSize:
        typeof parsed.fontSize === "number" && parsed.fontSize >= 1.2 && parsed.fontSize <= 3.5
          ? parsed.fontSize
          : defaultArabicSettings.fontSize,
      lineHeight:
        typeof parsed.lineHeight === "number" &&
        parsed.lineHeight >= 1.4 &&
        parsed.lineHeight <= 3.5
          ? parsed.lineHeight
          : defaultArabicSettings.lineHeight,
      bodyLineHeight:
        typeof parsed.bodyLineHeight === "number" &&
        parsed.bodyLineHeight >= 0 &&
        parsed.bodyLineHeight <= 1.5
          ? parsed.bodyLineHeight
          : defaultArabicSettings.bodyLineHeight,
      wordSpacing:
        typeof parsed.wordSpacing === "number" &&
        parsed.wordSpacing >= 0 &&
        parsed.wordSpacing <= 0.6
          ? parsed.wordSpacing
          : defaultArabicSettings.wordSpacing,
      letterSpacing:
        typeof parsed.letterSpacing === "number" &&
        parsed.letterSpacing >= 0 &&
        parsed.letterSpacing <= 0.2
          ? parsed.letterSpacing
          : defaultArabicSettings.letterSpacing,
      align:
        parsed.align === "smart" ||
        parsed.align === "justify" ||
        parsed.align === "right" ||
        parsed.align === "center"
          ? parsed.align
          : defaultArabicSettings.align,
    };
  } catch {
    return defaultArabicSettings;
  }
}

// Initial settings passed from the server (read from cookie in layout.tsx).
// When provided, this is used as the initial useState value so SSR and
// first client render agree — no hydration mismatch, no flicker.
const SERVER_INITIAL: ArabicStyleSettings | null =
  typeof window !== "undefined" ? parseStored(getCookie(COOKIE_KEYS.arabicStyle)) : null;

export function ArabicStyleProvider({
  children,
  initialSettings,
}: {
  children: React.ReactNode;
  initialSettings?: ArabicStyleSettings;
}) {
  // Prefer server-passed initial (cookie-based); fall back to client cookie;
  // fall back to defaults. SSR renders with `initialSettings` so the markup
  // matches the very first client render.
  const [settings, setSettings] = React.useState<ArabicStyleSettings>(
    () => initialSettings ?? SERVER_INITIAL ?? defaultArabicSettings,
  );

  // Write to cookie every time settings change.
  const persist = React.useCallback((next: ArabicStyleSettings) => {
    const value = JSON.stringify(next);
    // 1. Immediate local cookie write (no network round-trip)
    setCookie(COOKIE_KEYS.arabicStyle, value);
    // 2. Fire-and-forget POST to /api/settings so the server-side cookie
    //    is also updated (next reload SSR sees the new value).
    if (typeof fetch !== "undefined") {
      void fetch("/api/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          key: "arabicStyle",
          value,
        }),
        keepalive: true,
      }).catch(() => {
        /* silent — local cookie already covers us */
      });
    }
  }, []);

  const update = React.useCallback(
    (partial: Partial<ArabicStyleSettings>) => {
      setSettings((prev) => {
        const next = { ...prev, ...partial };
        persist(next);
        return next;
      });
    },
    [persist],
  );

  // Cross-tab sync via the `storage` event (covers localStorage writes from
  // other tabs — we don't use localStorage here, but we keep this so a future
  // migration is painless). Cookies are tab-scoped, so cross-tab sync relies
  // on the storage event not firing — which is fine.
  React.useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === COOKIE_KEYS.arabicStyle && e.newValue) {
        setSettings(parseStored(e.newValue));
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const value = React.useMemo<Ctx>(
    () => ({
      settings,
      setMode: (mode) => {
        const suggested = arabicStyleModes[mode].suggested;
        if (suggested) {
          update({ mode, ...suggested });
        } else {
          update({ mode });
        }
      },
      setBold: (bold) => update({ bold }),
      setFontSize: (fontSize) => update({ fontSize }),
      setLineHeight: (lineHeight) => update({ lineHeight }),
      setBodyLineHeight: (bodyLineHeight) => update({ bodyLineHeight }),
      setWordSpacing: (wordSpacing) => update({ wordSpacing }),
      setLetterSpacing: (letterSpacing) => update({ letterSpacing }),
      setAlign: (align) => update({ align }),
      reset: () => update(defaultArabicSettings),
    }),
    [settings, update],
  );

  return <ArabicStyleContext.Provider value={value}>{children}</ArabicStyleContext.Provider>;
}

export function useArabicStyle() {
  const ctx = React.useContext(ArabicStyleContext);
  if (!ctx) {
    throw new Error("useArabicStyle must be used within ArabicStyleProvider");
  }
  return ctx;
}
