package my.tahlil.app.ui.theme

import androidx.compose.ui.text.font.Font
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import my.tahlil.app.R
import my.tahlil.app.data.ArabicStyleMode

/**
 * Bundled Arabic font families (res/font/) — the same six choices as the
 * web app's "Pilihan Font Arab", so text renders identically on every
 * device instead of falling back to whatever naskh the OEM ships:
 *
 *  - Amiri (regular + bold)          → Standard mode (kitab-style naskh)
 *  - Amiri Quran (regular)            → Quran mode (Utsmani mushaf style)
 *  - Scheherazade New (reg + bold)    → Naskhi mode (school/traditional)
 *  - KFGQPC Uthman Taha Naskh (reg + bold)
 *                                      → Uthmani mode — the official King
 *                                        Fahd Complex mushaf font used by
 *                                        mushaf standar in Indonesia.
 *  - Noto Naskh Arabic (reg + bold)   → Noto mode (modern clean naskh)
 *  - Lateef (reg + bold)              → Lateef mode (school textbooks)
 */

val AmiriFamily = FontFamily(
    Font(R.font.amiri_regular, FontWeight.Normal),
    Font(R.font.amiri_bold, FontWeight.Bold),
)

val AmiriQuranFamily = FontFamily(
    Font(R.font.amiri_quran_regular, FontWeight.Normal),
)

val ScheherazadeFamily = FontFamily(
    Font(R.font.scheherazade_new_regular, FontWeight.Normal),
    Font(R.font.scheherazade_new_bold, FontWeight.Bold),
)

val UthmanTahaFamily = FontFamily(
    Font(R.font.uthman_taha_regular, FontWeight.Normal),
    Font(R.font.uthman_taha_bold, FontWeight.Bold),
)

val NotoNaskhFamily = FontFamily(
    Font(R.font.noto_naskh_arabic_regular, FontWeight.Normal),
    Font(R.font.noto_naskh_arabic_bold, FontWeight.Bold),
)

val LateefFamily = FontFamily(
    Font(R.font.lateef_regular, FontWeight.Normal),
    Font(R.font.lateef_bold, FontWeight.Bold),
)

/** Compose FontFamily for this mode — every mode maps to a bundled family. */
fun ArabicStyleMode.fontFamily(): FontFamily = when (this) {
    ArabicStyleMode.Standard -> AmiriFamily
    ArabicStyleMode.Quran -> AmiriQuranFamily
    ArabicStyleMode.Naskhi -> ScheherazadeFamily
    ArabicStyleMode.Uthmani -> UthmanTahaFamily
    ArabicStyleMode.Noto -> NotoNaskhFamily
    ArabicStyleMode.Lateef -> LateefFamily
}

/**
 * Whether the bundled family ships a REAL bold face. Amiri Quran has no
 * bold file — when the user enables "Mode Tebal" there, ArabicText.kt
 * emulates bold with a stroke overlay so the toggle works for every font.
 */
val ArabicStyleMode.hasBoldFace: Boolean
    get() = this != ArabicStyleMode.Quran
