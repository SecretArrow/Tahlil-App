"use client";

import * as React from "react";
import { type TahlilMode } from "@/data/tahlil-content-ringkas";

type TahlilModeContextValue = {
  mode: TahlilMode;
  setMode: (mode: TahlilMode) => void;
};

const TahlilModeContext = React.createContext<TahlilModeContextValue>({
  mode: "ringkas",
  setMode: () => {},
});

const STORAGE_KEY = "tahlil-mode";

/**
 * Mode bacaan Tahlil: "ringkas" (default — standar Tahlil & Doa Arwah
 * Indonesia, 14 seksi) atau "lengkap" (32 seksi, kitab tahlil malam Jumat).
 * Pilihan dipersist di localStorage sehingga user kembali ke mode terakhir.
 */
export function TahlilModeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = React.useState<TahlilMode>("ringkas");

  // Muat pilihan tersimpan setelah mount (hindari hydration mismatch).
  React.useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "ringkas" || saved === "lengkap") setModeState(saved);
    } catch {
      // localStorage bisa tidak tersedia (private mode) — pakai default.
    }
  }, []);

  const setMode = React.useCallback((next: TahlilMode) => {
    setModeState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Gagal simpan tidak fatal — mode tetap berubah untuk sesi ini.
    }
  }, []);

  const value = React.useMemo(() => ({ mode, setMode }), [mode, setMode]);

  return <TahlilModeContext.Provider value={value}>{children}</TahlilModeContext.Provider>;
}

export function useTahlilMode() {
  return React.useContext(TahlilModeContext);
}
