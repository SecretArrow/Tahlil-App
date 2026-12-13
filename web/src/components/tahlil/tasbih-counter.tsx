"use client";

import * as React from "react";
import { Check, Hash } from "lucide-react";

/**
 * Ambang gestur tekan-tahan (sesuai permintaan pengguna):
 *  - RESET_HOLD_MS (3 detik) → hitungan kembali ke 0
 *  - HIDE_HOLD_MS  (5 detik) → tombol menghilang
 *
 * Tombol yang disembunyikan muncul kembali setelah pengaturan "Tombol
 * Tasbih" dimatikan lalu dinyalakan kembali, atau saat halaman dimuat
 * ulang (state hitungan tidak disimpan permanen).
 */
const RESET_HOLD_MS = 3000;
const HIDE_HOLD_MS = 5000;

/**
 * TasbihCounter — tombol penghitung mengambang untuk bacaan berulang
 * (blok dengan `repeat > 1`: ×3, ×7, ×33, ×100).
 *
 * Interaksi:
 *  - Ketuk/klik          → hitungan bertambah 1 sampai target tercapai
 *                          (maksimal: tidak melewati target).
 *  - Tahan ±3 detik      → reset hitungan ke 0.
 *  - Tahan ±5 detik      → tombol menghilang.
 *
 * Tombol ini dirender tepat di bawah bacaan yang bersangkutan dan selalu
 * terlihat selama bacaan itu berada di layar — pasangan dari lencana "×N"
 * yang sudah ada di samping teks Arab.
 */
export function TasbihCounter({ target }: { target: number }) {
  const [count, setCount] = React.useState(0);
  const [hidden, setHidden] = React.useState(false);
  // 0 = tidak menekan, 1 = menahan (menuju reset), 2 = reset terjadi
  // (menuju sembunyi). Hanya untuk teks petunjuk saat menahan.
  const [phase, setPhase] = React.useState<0 | 1 | 2>(0);

  const resetTimer = React.useRef<number | null>(null);
  const hideTimer = React.useRef<number | null>(null);
  // Menandai bahwa satu gestur sudah selesai diproses — mencegah hitungan
  // ganda karena pada layar sentuh `pointerup` disusul `pointerleave`.
  const settled = React.useRef(false);
  const fired = React.useRef({ reset: false, hide: false });

  // Bersihkan timer saat komponen dilepas.
  React.useEffect(
    () => () => {
      if (resetTimer.current !== null) window.clearTimeout(resetTimer.current);
      if (hideTimer.current !== null) window.clearTimeout(hideTimer.current);
    },
    [],
  );

  const clearTimers = React.useCallback(() => {
    if (resetTimer.current !== null) {
      window.clearTimeout(resetTimer.current);
      resetTimer.current = null;
    }
    if (hideTimer.current !== null) {
      window.clearTimeout(hideTimer.current);
      hideTimer.current = null;
    }
  }, []);

  const vibrate = React.useCallback((pattern: number | number[]) => {
    if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
      try {
        navigator.vibrate(pattern);
      } catch {
        /* abaikan — sebagian browser tidak mendukung getaran */
      }
    }
  }, []);

  const startHold = React.useCallback(() => {
    settled.current = false;
    fired.current = { reset: false, hide: false };
    setPhase(1);
    resetTimer.current = window.setTimeout(() => {
      fired.current.reset = true;
      setCount(0);
      setPhase(2);
      vibrate(40);
    }, RESET_HOLD_MS);
    hideTimer.current = window.setTimeout(() => {
      fired.current.hide = true;
      clearTimers();
      setPhase(0);
      setHidden(true);
      vibrate([30, 60, 30]);
    }, HIDE_HOLD_MS);
  }, [clearTimers, vibrate]);

  const endHold = React.useCallback(
    (shouldCount: boolean) => {
      if (settled.current) return;
      settled.current = true;
      clearTimers();
      setPhase(0);
      // Hitungan hanya bertambah pada ketukan biasa (bukan hasil reset /
      // sembunyi, bukan jari yang bergeser keluar dari tombol).
      if (shouldCount && !fired.current.reset && !fired.current.hide) {
        setCount((c) => Math.min(c + 1, target));
        vibrate(10);
      }
    },
    [clearTimers, target, vibrate],
  );

  if (hidden) return null;
  const done = count >= target;

  return (
    <div className="relative flex flex-col items-end">
      <button
        type="button"
        aria-label={`Tombol tasbih: ${count} dari ${target}. Ketuk untuk menambah hitungan, tahan 3 detik untuk reset ke 0, tahan 5 detik untuk menyembunyikan tombol.`}
        onPointerDown={(e) => {
          // preventDefault menahan pemilihan teks / menu tekan-lama
          // bawaan browser saat pengguna menahan tombol ini.
          e.preventDefault();
          startHold();
        }}
        onPointerUp={() => endHold(true)}
        onPointerLeave={() => endHold(false)}
        onPointerCancel={() => endHold(false)}
        onKeyDown={(e) => {
          // Dukungan papan tombol: Enter/Spasi menambah hitungan sekali
          // (e.repeat diabaikan agar menahan tombol tidak menghitung pesat).
          if ((e.key === "Enter" || e.key === " ") && !e.repeat) {
            e.preventDefault();
            setCount((c) => Math.min(c + 1, target));
          }
        }}
        onContextMenu={(e) => e.preventDefault()}
        className={`inline-flex select-none items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-bold shadow-lg transition-all duration-200 active:scale-95 ${
          done
            ? "border-emerald-600 bg-emerald-600 text-white"
            : "border-primary/30 bg-card text-primary hover:bg-primary/10"
        } ${phase > 0 ? "ring-2 ring-amber-400 ring-offset-1 ring-offset-background" : ""}`}
        style={{
          touchAction: "manipulation",
          WebkitTouchCallout: "none",
          WebkitUserSelect: "none",
        }}
      >
        {done ? (
          <Check className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Hash className="h-4 w-4 opacity-70" aria-hidden="true" />
        )}
        <span className="tabular-nums">
          {count}/{target}
        </span>
      </button>
      {phase > 0 && (
        <span
          className="animate-pulse absolute -bottom-5 right-0 whitespace-nowrap rounded-full bg-muted/80 px-2 py-0.5 text-[10px] font-medium text-muted-foreground"
          role="status"
        >
          {phase === 1 ? "Tahan 3 dtk → reset ke 0" : "Lanjut tahan → 5 dtk: tombol hilang"}
        </span>
      )}
    </div>
  );
}
