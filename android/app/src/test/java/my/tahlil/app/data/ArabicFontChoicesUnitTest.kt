package my.tahlil.app.data

import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

/**
 * Guards the "Pilihan Font Arab" choices against duplicates — the user
 * explicitly requires that no font option appears more than once.
 *
 * Every ArabicStyleMode doubles as ONE font choice (six bundled fonts):
 * Amiri, Amiri Quran, Scheherazade New, Utsman Taha (KFGQPC), Noto Naskh,
 * Lateef. This test fails if any two choices ever collide on label,
 * storage key, or description opener — i.e. if a rename/regression makes
 * the picker show what looks like the same font twice.
 */
class ArabicFontChoicesUnitTest {

    @Test
    fun fontChoices_areExactlySix() {
        assertEquals(6, ArabicStyleMode.values().size)
    }

    @Test
    fun fontChoice_labels_areUnique() {
        val labels = ArabicStyleMode.values().map { it.label }
        assertEquals("duplicate font choice labels", labels.size, labels.distinct().size)
    }

    @Test
    fun fontChoice_storageKeys_areUnique() {
        val keys = ArabicStyleMode.values().map { it.storageKey }
        assertEquals("duplicate font storage keys", keys.size, keys.distinct().size)
    }

    @Test
    fun fontChoice_labels_leadWithDistinctFontNames() {
        // Each label must lead with a DISTINCT font name (format
        // "Nama Font — kategori") so no two choices look like duplicates
        // of the same font (e.g. two "Mushaf …" or three "Naskh …" entries).
        val fontNames = ArabicStyleMode.values().map { mode ->
            mode.label.substringBefore(" — ")
        }
        assertEquals("font names must be distinct", fontNames.size, fontNames.distinct().size)
        // …and the six bundled fonts must each appear exactly once.
        val expected = setOf("Amiri", "Amiri Quran", "Scheherazade New", "Utsman Taha", "Noto Naskh", "Lateef")
        assertEquals(expected, fontNames.toSet())
    }

    @Test
    fun fontChoice_descriptions_areUnique() {
        val descs = ArabicStyleMode.values().map { it.description }
        assertEquals("duplicate font descriptions", descs.size, descs.distinct().size)
    }

    @Test
    fun fontChoice_roundTrip_byStorageKey() {
        ArabicStyleMode.values().forEach { mode ->
            assertEquals(mode, ArabicStyleMode.fromStorageKey(mode.storageKey))
        }
        assertEquals(ArabicStyleMode.Quran, ArabicStyleMode.fromStorageKey(null))
        assertEquals(ArabicStyleMode.Quran, ArabicStyleMode.fromStorageKey("bogus"))
    }

    @Test
    fun modeTebal_isIndependentToggle() {
        // Bold must default OFF and be freely togglable — independent of
        // which font choice is active (except Naskhi's suggested preset).
        val s = ArabicStyleSettings.Default
        assertFalse(s.bold)
        val switched = s.copy(mode = ArabicStyleMode.Uthmani, bold = true)
        assertTrue(switched.bold)
        assertFalse(switched.copy(bold = false).bold)
    }
}
