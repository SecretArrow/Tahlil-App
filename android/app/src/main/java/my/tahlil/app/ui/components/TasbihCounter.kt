package my.tahlil.app.ui.components

import android.view.HapticFeedbackConstants
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.LocalView
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch

/**
 * Ambang gestur tekan-tahan (sesuai permintaan pengguna):
 *  - [RESET_HOLD_MS] (3 detik) → hitungan kembali ke 0
 *  - [HIDE_HOLD_MS]  (5 detik) → tombol menghilang
 */
private const val RESET_HOLD_MS = 3000L
private const val HIDE_HOLD_MS = 5000L

/**
 * TasbihCounter — tombol penghitung mengambang untuk bacaan berulang
 * (blok dengan `repeat > 1`: ×3, ×7, ×33, ×100).
 *
 * Interaksi:
 *  - Ketuk          → hitungan bertambah 1 sampai target tercapai
 *                    (maksimal: tidak melewati target).
 *  - Tahan ±3 detik → reset hitungan ke 0.
 *  - Tahan ±5 detik → tombol menghilang.
 *
 * [alignment] mengatur sisi perataan internal (pil + teks petunjuk)
 * mengikuti posisi tempat tombol ditempatkan — dipakai SectionCard
 * untuk mode Kiri/Tengah/Kanan/"Dekat Kalimat".
 *
 * Tombol yang disembunyikan muncul kembali setelah pengaturan "Tombol
 * Tasbih" dimatikan lalu dinyalakan kembali (parameter [enabled] dipakai
 * sebagai input rememberSaveable — pergantian nilainya me-reset state),
 * atau saat aplikasi dibuka ulang. Hitungan bertahan melewati scroll
 * LazyColumn dan rotasi layar.
 *
 * Padanan web: `web/src/components/tahlil/tasbih-counter.tsx`.
 */
@Composable
fun TasbihCounter(
    target: Int,
    enabled: Boolean = true,
    alignment: Alignment.Horizontal = Alignment.End,
    modifier: Modifier = Modifier,
) {
    // enabled sebagai input rememberSaveable: saat pengaturan dimatikan
    // lalu dinyalakan lagi, state (termasuk "hidden") di-reset sehingga
    // semua tombol yang pernah disembunyikan muncul kembali — sama dengan
    // perilaku komponen web yang di-remount.
    var count by rememberSaveable(enabled) { mutableIntStateOf(0) }
    var hidden by rememberSaveable(enabled) { mutableStateOf(false) }
    // Fase tekan-tahan: 0 = tidak menekan, 1 = menahan (menuju reset),
    // 2 = reset sudah terjadi (menuju sembunyi). State UI sementara —
    // tidak perlu disaveable.
    var holdPhase by remember { mutableIntStateOf(0) }

    val view = LocalView.current
    val scope = rememberCoroutineScope()

    if (hidden) return

    val done = count >= target
    val accent = MaterialTheme.colorScheme.primary
    val pillBg = if (done) accent else accent.copy(alpha = 0.10f)
    val pillBorder = if (done) accent.copy(alpha = 0.60f) else accent.copy(alpha = 0.30f)
    val pillText = if (done) MaterialTheme.colorScheme.onPrimary else accent

    Column(modifier = modifier, horizontalAlignment = alignment) {
        Box(
            modifier = Modifier
                // Shadow diletakkan SEBELUM clip/background — urutan yang
                // benar agar bayangan mengikuti bentuk pil, tidak menutupi
                // latar kartu (lihat catatan pada SectionCard).
                .shadow(4.dp, RoundedCornerShape(50))
                .clip(RoundedCornerShape(50))
                .background(pillBg)
                .border(1.dp, pillBorder, RoundedCornerShape(50))
                .pointerInput(target) {
                    detectTapGestures(
                        onPress = {
                            holdPhase = 1
                            var resetFired = false
                            var hideFired = false
                            val holdJob = scope.launch {
                                delay(RESET_HOLD_MS)
                                resetFired = true
                                count = 0
                                holdPhase = 2
                                view.performHapticFeedback(
                                    HapticFeedbackConstants.LONG_PRESS,
                                )
                                delay(HIDE_HOLD_MS - RESET_HOLD_MS)
                                hideFired = true
                                holdPhase = 0
                                hidden = true
                            }
                            try {
                                val released = tryAwaitRelease()
                                // Hitungan hanya bertambah pada ketukan biasa
                                // (gestur tidak dibatalkan, bukan hasil reset /
                                // sembunyi, dan target belum tercapai).
                                if (released && !resetFired && !hideFired && count < target) {
                                    count++
                                    view.performHapticFeedback(
                                        HapticFeedbackConstants.CLOCK_TICK,
                                    )
                                }
                            } finally {
                                // Batalkan timer reset/sembunyi jika jari
                                // diangkat (atau gestur dibatalkan sistem)
                                // sebelum ambang tercapai.
                                holdJob.cancel()
                                holdPhase = 0
                            }
                        },
                    )
                }
                .semantics {
                    contentDescription =
                        "Tombol tasbih: $count dari $target. Ketuk untuk menambah hitungan, " +
                            "tahan 3 detik untuk reset ke 0, tahan 5 detik untuk menyembunyikan tombol."
                }
                .padding(horizontal = 14.dp, vertical = 8.dp),
        ) {
            Text(
                text = if (done) "✓ $count/$target" else "$count/$target",
                style = MaterialTheme.typography.labelLarge.copy(
                    fontWeight = FontWeight.Bold,
                ),
                color = pillText,
            )
        }

        // Ruang petunjuk tekan-tahan — selalu dialokasikan agar kemunculan
        // teks tidak menggeser tata letak di bawahnya.
        Box(modifier = Modifier.height(16.dp), contentAlignment = Alignment.Center) {
            if (holdPhase > 0) {
                Text(
                    text = if (holdPhase == 1) {
                        "Tahan 3 dtk → reset ke 0"
                    } else {
                        "Lanjut tahan → 5 dtk: tombol hilang"
                    },
                    style = MaterialTheme.typography.labelSmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                )
            }
        }
    }
}
