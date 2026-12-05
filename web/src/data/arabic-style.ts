export type ArabicStyleMode = "standard" | "quran" | "naskhi" | "uthmani" | "noto" | "lateef";

export type ArabicStyleSettings = {
  mode: ArabicStyleMode;
  /**
   * "Mode Tebal" — render the Arabic text bold (font-weight 700).
   * Fonts with a bundled bold face (Amiri, Scheherazade New, Uthman Taha,
   * Noto Naskh, Lateef) use the real bold file; Amiri Quran has no bold
   * face so browsers draw synthetic bold. Toggle lives in Pengaturan →
   * Tipografi and can be disabled again at any time.
   */
  bold: boolean;
  fontSize: number; // rem
  lineHeight: number; // unitless — Arabic text line-height (within a single ayah/clause line)
  /**
   * Extra gap (em) BETWEEN Arabic sentences (ayah lines / comma-split
   * clause lines). This is the user-adjustable "Jarak Antar Kalimat"
   * slider in Pengaturan Teks Arab → Tipografi. It controls the
   * breathing room between one Arabic kalimat and the next, NOT the
   * line-height of the Latin transliteration / Indonesian translation
   * (those use their own sensible default line-height).
   */
  bodyLineHeight: number; // em — extra gap between Arabic kalimat lines
  wordSpacing: number; // em
  letterSpacing: number; // em — space BETWEEN letters within a word
  /**
   * Text alignment for the Arabic block.
   *  - "smart"     : Adaptive — Quran verses (with ۝/۩) are right-aligned
   *                  (Mushaf convention), other text (dua, dzikir) is
   *                  justified for a cleaner block reading. Short
   *                  single-line phrases are unaffected by justify.
   *  - "right"     : Always right-aligned (default Arabic reading direction).
   *  - "justify"   : Always justified (both edges neat).
   *  - "center"    : Always centered.
   */
  align: "smart" | "right" | "justify" | "center";
};

export const defaultArabicSettings: ArabicStyleSettings = {
  mode: "quran",
  bold: false,
  fontSize: 1.75,
  // Tight within-ayah line height — when an ayah wraps across multiple
  // lines, those wrapped lines must read as ONE continuous sentence,
  // not as separate paragraphs. 1.6 is close to Mushaf line spacing.
  // The BETWEEN-ayah gap is controlled separately by bodyLineHeight.
  lineHeight: 1.6,
  // Generous gap BETWEEN ayah/clause blocks so verse boundaries are
  // visually obvious. Must be larger than the within-ayah line spacing
  // (1.6 * fontSize ≈ 0.6em per line, so 0.8em between blocks is clearly
  // more) — inverting this (tight between-block, loose within-line)
  // made different ayat look like one sentence.
  bodyLineHeight: 0.8,
  wordSpacing: 0.05,
  letterSpacing: 0,
  align: "smart",
};

export const arabicStyleModes: Record<
  ArabicStyleMode,
  {
    label: string;
    description: string;
    fontFamily: string;
    cssClass: string;
    /** Suggested defaults when user switches to this mode (only applied if they haven't customized) */
    suggested?: Partial<ArabicStyleSettings>;
  }
> = {
  standard: {
    label: "Amiri — Naskh Klasik (Arab Standar)",
    description:
      "Tampilan sederhana, bersih, dan harakat konvensional. Font: Amiri — readability tinggi untuk teks sehari-hari.",
    fontFamily: "var(--font-arabic), 'Amiri', 'Scheherazade New', serif",
    cssClass: "font-arabic",
  },
  quran: {
    label: "Amiri Quran — Gaya Mushaf (Utsmani)",
    description:
      "Karakter Naskhi khas mushaf, bentuk sambungan huruf, ligatur, harakat, dan tanda baca Al-Qur'an yang lebih autentik. Font: Amiri Quran.",
    fontFamily: "var(--font-arabic-quran), 'Amiri Quran', 'Scheherazade New', serif",
    cssClass: "font-arabic-quran",
  },
  naskhi: {
    label: "Scheherazade New — Naskh Tradisional",
    description:
      "Font Naskh tradisional (Scheherazade New), dengan struktur huruf horizontal lurus tanpa ligatur Utsmani, harakat lengkap, dan spasi antarbaris renggang agar setiap huruf & harakatnya jelas.",
    fontFamily: "var(--font-arabic-naskh), 'Scheherazade New', 'Amiri', serif",
    cssClass: "font-arabic-naskhi",
    suggested: {
      fontSize: 2.0,
      lineHeight: 1.8,
      wordSpacing: 0.18,
      letterSpacing: 0.03,
      align: "right",
      // Naskh tradisional dipakai untuk belajar — tebal bawaan agar huruf
      // tipis Scheherazade tetap tegas (menggantikan font-weight 700 yang
      // sebelumnya dikodekan langsung di CSS .font-arabic-naskhi).
      bold: true,
    },
  },
  uthmani: {
    label: "Utsman Taha — Mushaf Standar Indonesia",
    description:
      "KFGQPC Utsman Taha Naskh — font resmi Kompleks Cetakan Al-Qur'an Raja Fahd (Madinah) yang dipakai mushaf standar di Indonesia dan dunia. Bentuk huruf, harakat, dan tajwid paling akrab di mata jamaah majelis tahlil.",
    fontFamily: "var(--font-arabic-uthmani), 'KFGQPC Uthman Taha Naskh', 'Amiri Quran', serif",
    cssClass: "font-arabic-uthmani",
  },
  noto: {
    label: "Noto Naskh — Naskh Modern",
    description:
      "Noto Naskh Arabic — naskh modern yang bersih dan tegas, standar aplikasi resmi dan bahan ajar digital bahasa Arab. Sangat terbaca di layar kecil HP.",
    fontFamily: "var(--font-arabic-noto), 'Noto Naskh Arabic', 'Lateef', serif",
    cssClass: "font-arabic-noto",
  },
  lateef: {
    label: "Lateef — Naskh Ringan (Sekolah)",
    description:
      "Lateef (SIL) — naskh ringan khas buku pelajaran bahasa Arab di sekolah dan madrasah. Huruf sederhana, cocok untuk latihan membaca harakat.",
    fontFamily: "var(--font-arabic-lateef), 'Lateef', 'Scheherazade New', serif",
    cssClass: "font-arabic-lateef",
  },
};
