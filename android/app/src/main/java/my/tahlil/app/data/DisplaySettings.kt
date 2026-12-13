package my.tahlil.app.data

import kotlinx.serialization.Serializable

/**
 * Auto-scroll mode — Continuous (smooth pixel-by-pixel) or Block
 * (jump section-by-section). Mirrors the web app's autoScrollMode.
 */
@Serializable
enum class AutoScrollMode(val storageKey: String, val label: String) {
    Continuous("continuous", "Terus-menerus"),
    Block("block", "Per Blok");

    companion object {
        fun fromStorageKey(key: String?): AutoScrollMode =
            values().firstOrNull { it.storageKey == key } ?: Continuous
    }
}

/**
 * Position of the tasbih counter buttons (per user request: "mau di kiri,
 * tengah atau kanan atau sesuai di dekat kalimat yang diulang").
 * Mirrors the web's `tasbihPosition`:
 *  - [Left]   → di kiri bawah blok bacaan.
 *  - [Center] → di tengah bawah blok bacaan.
 *  - [Right]  → di kanan bawah blok bacaan (penempatan awal — default).
 *  - [Near]   → menempel pada kalimat Arab yang diulang: tepat di bawah
 *               kotak teks Arab (di atas transliterasi/terjemahan),
 *               sejajar ujung kalimat RTL tempat lencana "×N" berada.
 */
@Serializable
enum class TasbihPosition(val storageKey: String, val label: String) {
    Left("left", "Kiri"),
    Center("center", "Tengah"),
    Right("right", "Kanan"),
    Near("near", "Dekat Kalimat");

    companion object {
        fun fromStorageKey(key: String?): TasbihPosition =
            values().firstOrNull { it.storageKey == key } ?: Right
    }
}

/**
 * Display toggles for the prayer book.
 *
 * - arabic:           Show/hide the Arabic verse text.
 * - transliteration:  Show/hide the Latin transliteration.
 * - translation:      Show/hide the Indonesian translation.
 * - punctuateArabic:  When true, inserts Arabic commas (،) before " وَ"
 *                     connectors — mirroring the punctuation already present
 *                     in the Indonesian translation. Quran verses (with ۝ or
 *                     ۩ marks) are never modified.
 * - splitArabicLines: When true (default), Arabic text WITHOUT ayah marks
 *                     is broken into lines at Arabic commas (،) and Latin
 *                     periods (.) so each clause gets its own line. When
 *                     false, the text flows as a single paragraph and wraps
 *                     naturally. Ayah-marked verses always keep their
 *                     per-verse lines either way.
 * - colorizeArabic:   When true, each Arabic word is rendered in one of two
 *                     alternating shades so consecutive words are visually
 *                     distinguishable. Ignored while [tajwid] is on (rule
 *                     colors take precedence) — same as the web.
 * - tajwid:           When true, tajwid recitation rules detected by
 *                     [my.tahlil.app.util.TajwidUtil.analyzeTajwid]
 *                     (Izhar, Ikhfa, Idgham, Iqlab, Ghunnah, Qalqalah) are
 *                     highlighted with per-rule colors. Default OFF.
 * - waqafColor:       When true, letters whose reading CHANGES when the
 *                     reciter stops (waqaf bil iskan, mad aridh lissukun,
 *                     mad iwadh) are highlighted in blue (#1B51D0 light
 *                     theme / #7B9DFF dark) at natural stopping points
 *                     (clause delimiters, verse ends, text end). Detected
 *                     by [my.tahlil.app.util.WaqafUtil.analyzeWaqaf].
 *                     Independent of [tajwid] — when both are on, the waqaf
 *                     blue only fills segments NOT already colored by a
 *                     tajwid rule. The original text is never modified.
 *                     Default OFF.
 * - tasbihCounter:    Master toggle for the tasbih (dhikr counter) buttons.
 *                     When true (default), a small floating counter button is
 *                     rendered under every reading block with
 *                     `repeat > 1` (×3, ×7, ×33, ×100). Tap increments the
 *                     count 1..N; hold ~3s resets to 0; hold ~5s hides that
 *                     button (all buttons come back when the setting is
 *                     toggled off & on, or on the next app launch).
 *                     Mirrors the web's `tasbihCounter`.
 * - tasbihPosition:   Where the tasbih counter buttons sit — Kiri/Tengah/
 *                     Kanan below the whole reading block, or "Dekat
 *                     Kalimat" hugging the repeated Arabic phrase itself
 *                     (directly under the Arabic text box, above the
 *                     transliteration, aligned with the "×N" badge).
 *                     See [TasbihPosition]. Default [TasbihPosition.Right]
 *                     (the original placement). Mirrors the web's
 *                     `tasbihPosition`.
 * - keepScreenOn:     When true, the device screen stays awake while the app
 *                     is in the foreground (FLAG_KEEP_SCREEN_ON). Default
 *                     OFF so users don't drain their battery accidentally.
 * - autoScrollEnabled: Master toggle for the auto-scroll (Gulir Otomatis)
 *                     feature. When false (default), the start/pause FAB is
 *                     NOT rendered on the reading screens. When true, a
 *                     small FAB appears at the bottom-right of the reading
 *                     view; tap it to start/stop scrolling, tap the reading
 *                     surface to pause/resume.
 * - autoScrollMode:   Continuous (smooth pixel-by-pixel) or Block
 *                     (jump section-by-section). Mirrors the web's
 *                     `autoScrollMode`. Default Continuous.
 * - autoScrollSpeed:  Dimensionless speed (0.1–25). Higher = faster.
 *                     In Continuous mode the engine derives px/sec from
 *                     this; in Block mode it derives the delay between
 *                     jumps. Default 3.0.
 * - autoScrollSectionPauseSec:
 *                     Seconds the auto-scroll holds at each new section
 *                     card before continuing (0 = no pause; UI offers
 *                     0 / 2 / 5 / 10). Only meaningful in Continuous mode.
 *                     Default 0.
 *
 * All toggles default to true except [punctuateArabic], [colorizeArabic],
 * [tajwid], [waqafColor], [keepScreenOn], and [autoScrollEnabled], matching
 * the web app's defaults. [splitArabicLines] defaults to true because
 * per-clause lines are the traditional tahlil book layout.
 */
@Serializable
data class DisplayToggles(
    val arabic: Boolean = true,
    val transliteration: Boolean = true,
    val translation: Boolean = true,
    val punctuateArabic: Boolean = false,
    val splitArabicLines: Boolean = true,
    val colorizeArabic: Boolean = false,
    val tajwid: Boolean = false,
    val waqafColor: Boolean = false,
    val tasbihCounter: Boolean = true,
    val tasbihPosition: TasbihPosition = TasbihPosition.Right,
    val keepScreenOn: Boolean = false,
    val autoScrollEnabled: Boolean = false,
    val autoScrollMode: AutoScrollMode = AutoScrollMode.Continuous,
    val autoScrollSpeed: Float = 3.0f,
    val autoScrollSectionPauseSec: Int = 0,
) {
    companion object {
        val Default = DisplayToggles()

        /** Valid range of [autoScrollSpeed] — shared by UI slider & persistence. */
        val AUTO_SCROLL_SPEED_RANGE = 0.1f..25f

        /** Choices (seconds) offered for [autoScrollSectionPauseSec]. */
        val AUTO_SCROLL_PAUSE_CHOICES = intArrayOf(0, 2, 5, 10)
    }
}
