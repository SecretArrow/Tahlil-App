package my.tahlil.app.data

import kotlinx.serialization.Serializable

/**
 * Arabic font style mode — matches the six font choices in the web app
 * ("Pilihan Font Arab"). All fonts are bundled in res/font/ so the app
 * renders identically on every device (no reliance on system fonts):
 *  - Standard:  Amiri — clean naskh of classical kitab printing.
 *  - Quran:     Amiri Quran — Utsmani mushaf style.
 *  - Naskhi:    Scheherazade New — traditional school naskh (bold suggested).
 *  - Uthmani:   KFGQPC Uthman Taha Naskh — the official font of the King
 *               Fahd Complex mushaf used across Indonesia ("mushaf standar").
 *  - Noto:      Noto Naskh Arabic — modern clean naskh for digital use.
 *  - Lateef:    Lateef (SIL) — light naskh of Arabic school textbooks.
 */
@Serializable
enum class ArabicStyleMode(val storageKey: String, val label: String, val description: String) {
    Standard(
        storageKey = "standard",
        label = "Amiri — Naskh Klasik (Arab Standar)",
        description = "Font Amiri — naskh klasik kitab: tampilan sederhana, bersih, dan harakat konvensional. Readability tinggi untuk teks sehari-hari."
    ),
    Quran(
        storageKey = "quran",
        label = "Amiri Quran — Gaya Mushaf (Utsmani)",
        description = "Font Amiri Quran — karakter Naskhi khas mushaf, bentuk sambungan huruf, ligatur, harakat, dan tanda baca Al-Qur'an yang lebih autentik."
    ),
    Naskhi(
        storageKey = "naskhi",
        label = "Scheherazade New — Naskh Tradisional",
        description = "Font Scheherazade New (SIL) — struktur huruf horizontal lurus tanpa ligatur Utsmani, harakat lengkap, dan spasi antarbaris renggang."
    ),
    Uthmani(
        storageKey = "uthmani",
        label = "Utsman Taha — Mushaf Standar Indonesia",
        description = "Font KFGQPC Utsman Taha Naskh — resmi Kompleks Cetakan Al-Qur'an Raja Fahd (Madinah), dipakai mushaf standar Indonesia & dunia. Paling akrab di mata jamaah majelis tahlil."
    ),
    Noto(
        storageKey = "noto",
        label = "Noto Naskh — Naskh Modern",
        description = "Font Noto Naskh Arabic — naskh modern bersih dan tegas, standar aplikasi resmi dan bahan ajar digital bahasa Arab. Sangat terbaca di layar HP."
    ),
    Lateef(
        storageKey = "lateef",
        label = "Lateef — Naskh Ringan (Sekolah)",
        description = "Font Lateef (SIL) — naskh ringan khas buku pelajaran bahasa Arab di sekolah/madrasah; huruf sederhana untuk latihan membaca harakat."
    );

    companion object {
        fun fromStorageKey(key: String?): ArabicStyleMode =
            values().firstOrNull { it.storageKey == key } ?: Quran
    }
}

/** Alignment for Arabic text — right-aligned (Mushaf style), justified, centered,
 *  or Smart (adaptive: Quran verses → Right, dua/dzikir → Justify). */
@Serializable
enum class ArabicAlign(val storageKey: String, val label: String) {
    Smart("smart", "Smart (Adaptif)"),
    Right("right", "Kanan"),
    Justify("justify", "Rata Kanan-Kiri"),
    Center("center", "Tengah");

    companion object {
        fun fromStorageKey(key: String?): ArabicAlign =
            values().firstOrNull { it.storageKey == key } ?: Smart
    }
}

/**
 * Full Arabic typography settings — font family/mode plus numerical layout
 * knobs that the user controls with sliders on the Settings screen.
 *
 * `bold` is the "Mode Tebal" toggle: renders the Arabic text with the
 * family's bold face (all bundled families except Amiri Quran have one;
 * Amiri Quran bold is emulated with a stroke overlay in ArabicText so the
 * toggle works for EVERY font). It can be enabled/disabled at any time.
 *
 * Besides the Arabic-text knobs, this also carries [bodyLineHeight]: the
 * EXTRA gap (in em) BETWEEN Arabic kalimat/sentences (ayah lines &
 * comma-split clause lines). It is NOT applied to the Latin transliteration
 * or Indonesian translation text — those use Material3's bodyMedium default
 * line-height. The slider is in the “Tipografi Arab” section on Settings.
 */
@Serializable
data class ArabicStyleSettings(
    val mode: ArabicStyleMode = ArabicStyleMode.Quran,
    val bold: Boolean = false,
    val fontSize: Float = 1.75f,        // rem (mapped to sp via scale)
    // Tight within-ayah line height — wrapped lines inside a single
    // ayah/clause must read as one continuous sentence, not as separate
    // paragraphs. 1.6 is close to Mushaf line spacing. The BETWEEN-ayah
    // gap is controlled separately by bodyLineHeight.
    val lineHeight: Float = 1.6f,       // unitless multiplier (Arabic line-height within a single ayah/clause)
    // Generous gap BETWEEN ayah/clause blocks so verse boundaries are
    // visually obvious. Must be larger than the within-ayah line spacing
    // — inverting this (tight between-block, loose within-line) made
    // different ayat look like one sentence.
    val bodyLineHeight: Float = 0.8f,   // em — extra gap between Arabic kalimat/sentences
    val wordSpacing: Float = 0.05f,     // em
    val letterSpacing: Float = 0f,      // em
    val align: ArabicAlign = ArabicAlign.Smart,
) {
    companion object {
        val Default = ArabicStyleSettings()

        // Slider ranges — kept here so the UI and persistence use the same bounds.
        val FONT_SIZE_RANGE = 1.0f..3.0f
        val LINE_HEIGHT_RANGE = 1.4f..3.5f
        val BODY_LINE_HEIGHT_RANGE = 0f..1.5f  // em — extra gap between Arabic kalimat lines
        val WORD_SPACING_RANGE = 0f..0.5f
        val LETTER_SPACING_RANGE = 0f..0.1f

        /** Suggested defaults when the user switches to Naskhi mode. */
        val NaskhiSuggested = ArabicStyleSettings(
            mode = ArabicStyleMode.Naskhi,
            bold = true,
            fontSize = 2.0f,
            lineHeight = 1.8f,
            wordSpacing = 0.18f,
            letterSpacing = 0.03f,
            align = ArabicAlign.Smart,
        )

        /**
         * Base font size (sp) of the Latin/translation body text — Material3's
         * `bodyMedium`. The Latin/translation Text composables now use
         * Material3's default lineHeight (no bodyLineHeight multiplier) —
         * bodyLineHeight is repurposed as the Arabic sentence gap.
         */
        const val BODY_FONT_SIZE_SP = 14f
    }
}
