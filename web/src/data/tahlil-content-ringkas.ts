/**
 * Tahlil Ringkas — versi ringkas sesuai standar Tahlil & Doa Arwah Indonesia.
 *
 * Struktur: Pembuka (basmalah & syahadat) → Istighfar → 4 tawassul
 *   (masing-masing ditutup Al-Fatihah) → Al-Ikhlas ×3 → Al-Falaq
 *   → An-Nas (masing-masing ditutup lafal "Lâ ilâha illallâhu wallâhu akbar")
 *   → Al-Fatihah → Al-Baqarah 1–5 → Al-Baqarah 163 → Ayat Kursi
 *   → Tahlil & Wirid → Doa Tahlil → Penutup (Taqabbalallahu).
 *
 * Blok yang teksnya identik dengan versi lengkap dipakai ulang (reuse)
 * dari `tahlil-content.ts` lewat helper `sectionById`/`blockOf`, sehingga
 * perbaikan teks di satu tempat otomatis berlaku di kedua versi. Blok yang
 * spesifik versi ringkas didefinisikan langsung di file ini.
 *
 * Catatan standar: teks tawassul tidak menyebut organisasi tertentu agar
 * berlaku umum untuk majelis tahlil di Indonesia (sesuai MUI & kitab tahlil).
 */

import { tahlilSections, type ContentBlock, type Section } from "./tahlil-content";

export type TahlilMode = "ringkas" | "lengkap";

function sectionById(id: string): Section {
  const s = tahlilSections.find((sec) => sec.id === id);
  if (!s) throw new Error(`Section "${id}" tidak ditemukan di tahlil-content.ts`);
  return s;
}

function blockOf(sectionId: string, blockIndex: number): ContentBlock {
  const b = sectionById(sectionId).blocks[blockIndex];
  if (!b) throw new Error(`Block ${blockIndex} pada section "${sectionId}" tidak ditemukan`);
  return b;
}

/** Reuse section versi lengkap dengan identitas baru (id/nomor/judul). */
function reuse(sourceId: string, overrides: Partial<Section>): Section {
  return { ...sectionById(sourceId), ...overrides };
}

/* ------------------------------------------------------------------ */
/* Blok spesifik versi ringkas                                          */
/* ------------------------------------------------------------------ */

/** Lafal transisi setelah Al-Ikhlas / Al-Falaq / An-Nas (standar NU Online). */
const transisiBlock: ContentBlock = {
  arabic: "لَا إِلٰهَ إِلَّا اللّٰهُ وَاللّٰهُ أَكْبَرُ",
  transliteration: "Lâ ilâha illallâhu wallâhu akbar",
  translation: "Tiada Tuhan yang berhak disembah selain Allah, Allah Maha Besar.",
};

const transisiBlockWithNote: ContentBlock = {
  ...transisiBlock,
  note: "Dibaca setelah selesai Surah Al-Ikhlas, Al-Falaq, dan An-Nas.",
};

/** Sholawat kepada kekasih Allah — 2× (urutan wirid NU Online). */
const sholawatHabibikaX2: ContentBlock = {
  arabic:
    "اَللّٰهُمَّ صَلِّ عَلَى حَبِيْبِكَ سَيِّدِنَا مُحَمَّدٍ وَعَلَى اٰلِهِ وَصَحْبِهِ وَسَلِّمْ",
  transliteration:
    "Allâhumma shalli 'alâ habîbika sayyidinâ Muhammadin wa 'alâ âlihi wa shahbihi wa sallim (×2)",
  translation:
    "Ya Allah, limpahkanlah rahmat kepada kekasih-Mu, junjungan kami Nabi Muhammad, serta keluarga dan sahabatnya. (×2)",
  repeat: 2,
};

/** Sholawat penutup wirid — "wa bârik wa sallim ajma'în" (standar NU Online). */
const sholawatHabibikaBarik: ContentBlock = {
  arabic:
    "اَللّٰهُمَّ صَلِّ عَلَى حَبِيْبِكَ سَيِّدِنَا مُحَمَّدٍ وَعَلَى اٰلِهِ وَصَحْبِهِ وَبَارِكْ وَسَلِّمْ أَجْمَعِيْنَ",
  transliteration:
    "Allâhumma shalli 'alâ habîbika sayyidinâ Muhammadin wa 'alâ âlihi wa shahbihi wa bârik wa sallim ajma'în",
  translation:
    "Ya Allah, limpahkanlah rahmat kepada kekasih-Mu, junjungan kami Nabi Muhammad, serta keluarga dan sahabatnya; limpahkanlah pula berkah dan keselamatan kepada mereka seluruhnya.",
};

/**
 * Doa "Allâhumma taqabbal..." versi NU Online — dipecah menjadi dua
 * block agar mudah dibedakan saat membaca:
 *  1. `doaTaqabbalBlock` — penyampaian pahala bacaan kepada Nabi,
 *     para nabi, wali, sahabat, ulama, ..., ditutup khususan kepada
 *     Syekh Abdul Qadir Al-Jilani.
 *  2. `doaTawassulArwahBlock` — tawassul kepada arwah (block terpisah):
 *     slot nama arwah (rûhi ___) disebut DULU — sesuai urutan versi
 *     lengkap — lalu ahlil-qubûri, bapak/ibu, kakek/nenek, dan majelis
 *     yang berkumpul.
 * Penyebutan nama arwah (rûhi ___) tetap dimasukkan agar konsisten
 * dengan versi lengkap — nama arwah disebut di dua tempat: Tawassul
 * Arwah Khusus (seksi 6) dan di sini pada doa.
 */
const doaTaqabbalBlock: ContentBlock = {
  arabic:
    "اَللّٰهُمَّ تَقَبَّلْ وَأَوْصِلْ ثَوَابَ مَا قَرَأْنَاهُ مِنَ الْقُرْآنِ الْعَظِيْمِ وَمَا هَلَّلْنَا وَمَا سَبَّحْنَا وَمَا اسْتَغْفَرْنَا وَمَا صَلَّيْنَا عَلَى سَيِّدِنَا مُحَمَّدٍ صَلَّى اللّٰهُ عَلَيْهِ وَسَلَّمَ هَدِيَّةً وَاصِلَةً وَرَحْمَةً نَازِلَةً وَبَرَكَةً شَامِلَةً إِلَى حَضْرَةِ حَبِيْبِنَا وَشَفِيْعِنَا وَقُرَّةِ أَعْيُنِنَا سَيِّدِنَا وَمَوْلَانَا مُحَمَّدٍ صَلَّى اللّٰهُ عَلَيْهِ وَسَلَّمَ، وَإِلَى جَمِيْعِ إِخْوَانِهِ مِنَ الْأَنْبِيَاءِ وَالْمُرْسَلِيْنَ وَالْأَوْلِيَاءِ وَالشُّهَدَاءِ وَالصَّالِحِيْنَ وَالصَّحَابَةِ وَالتَّابِعِيْنَ وَالْعُلَمَاءِ الْعَامِلِيْنَ وَالْمُصَنِّفِيْنَ الْمُخْلِصِيْنَ وَجَمِيْعِ الْمُجَاهِدِيْنَ فِيْ سَبِيْلِ اللّٰهِ رَبِّ الْعٰلَمِيْنَ وَالْمَلَائِكَةِ الْمُقَرَّبِيْنَ، خُصُوْصًا إِلَى سَيِّدِنَا الشَّيْخِ عَبْدِ الْقَادِرِ الْجِيْلَانِيْ رَضِيَ اللّٰهُ عَنْهُ",
  transliteration:
    "Allâhumma taqabbal wa aushil tsawâba mâ qara'nâhu minal-qur'ânil-'azhîm, wa mâ hallalnâ, wa mâ sabbahnâ, wa mastaghfarnâ, wa mâ shallainâ 'alâ sayyidinâ Muhammadin shallallâhu 'alaihi wa sallam, hadiyyatan wâshilatan, wa rahmatan nâzilatan, wa barakatan syâmilatan, ilâ hadhrati habîbinâ wa syafî'inâ wa qurrati a'yuninâ, sayyidinâ wa maulânâ Muhammadin shallallâhu 'alaihi wa sallam, wa ilâ jamî'i ikhwânihi minal-anbiyâ'i wal-mursalîn, wal-auliyâ'i wasy-syuhadâ'i wash-shâlihîn, wash-shahâbati wat-tâbi'în, wal-'ulamâ'il-'âmilîn, wal-mushannifînal-mukhlishîn, wa jamî'il-mujâhidîna fî sabîlillâhi rabbil-'âlamîn, wal-malâ'ikatil-muqarrabîn, khusûshan ilâ sayyidinâsy-syaikh 'Abdil-Qâdir al-Jîlânî radhiyallâhu 'anhu",
  translation:
    "Ya Allah, terimalah dan sampaikanlah pahala Al-Qur'an yang agung yang telah kami baca, tahlil kami, tasbih kami, istighfar kami, dan sholawat kami kepada junjungan kami Nabi Muhammad ﷺ, sebagai hadiah yang tersambung, rahmat yang turun, dan berkah yang menyeluruh, kepada kekasih kami, pemberi syafaat kami, dan penyejuk mata kami, junjungan dan pemimpin kami Nabi Muhammad ﷺ, kepada semua saudara beliau dari kalangan para nabi dan rasul, para wali, para syuhada, orang-orang saleh, para sahabat, para tabi'in, para ulama yang mengamalkan ilmunya, para pengarang yang ikhlas, semua pejuang di jalan Allah Tuhan semesta alam, dan para malaikat yang dekat kepada Allah, khususnya kepada junjungan kami Syekh Abdul Qadir Al-Jailani — semoga Allah meridhainya.",
};

/**
 * Tawassul kepada arwah — block terpisah dari doa taqabbal agar mudah
 * dibedakan. Urutan mengikuti versi lengkap: slot nama arwah (rûhi ___)
 * disebut DULU, baru ahlil-qubûri, bapak/ibu, kakek/nenek, dan terakhir
 * majelis yang berkumpul.
 */
const doaTawassulArwahBlock: ContentBlock = {
  arabic:
    "ثُمَّ خُصُوْصًا إِلَى رُوْحِ ______، وَرُوْحِ ______، وَرُوْحِ ______، وَإِلَى أَرْوَاحِ جَمِيْعِ أَهْلِ الْقُبُوْرِ مِنَ الْمُسْلِمِيْنَ وَالْمُسْلِمَاتِ وَالْمُؤْمِنِيْنَ وَالْمُؤْمِنَاتِ مِنْ مَشَارِقِ الْأَرْضِ إِلَى مَغَارِبِهَا بَرِّهَا وَبَحْرِهَا، خُصُوْصًا إِلَى اٰبَائِنَا وَأُمَّهَاتِنَا وَأَجْدَادِنَا وَجَدَّاتِنَا، وَخُصُوْصًا إِلَى مَنِ اجْتَمَعْنَا هٰهُنَا بِسَبَبِهِ وَلِأَجْلِهِ",
  transliteration:
    "Tsumma khusûshan ilâ rûhi ______, wa rûhi ______, wa rûhi ______, wa ilâ arwâhi jamî'i ahlil-qubûri minal-muslimîna wal-muslimâti wal-mu'minîna wal-mu'minâti min masyâriqil-ardhi ilâ maghâribihâ barrihâ wa bahrihâ, khusûshan ilâ âbâ'inâ wa ummahâtinâ wa ajdâdinâ wa jaddâtinâ, wa khusûshan ilâ man ijtama'nâ hâhunâ bisababihi wa li ajlih",
  translation:
    "Kemudian khususnya kepada roh ______, dan roh ______, dan roh ______ (sebutkan nama arwah yang dituju pada bagian ______), dan kepada arwah semua ahli kubur dari kaum Muslimin dan Muslimat, Mukminin dan Mukminat, dari timur bumi sampai baratnya, di darat maupun di laut, khususnya bapak-bapak kami, ibu-ibu kami, kakek-kakek dan nenek-nenek kami, dan khususnya kepada orang yang menjadi sebab kami berkumpul di sini dan untuk keperluannya.",
  note: "Sebutkan nama arwah yang dituju pada bagian ______ (dapat diisi hingga tiga arwah). Nama arwah juga disebut pada Tawassul Arwah Khusus.",
};

/** Doa "Rabbanâ arinâl-haqqa..." versi NU Online (gabungan 3 permintaan). */
const doaRabbanaArinalHaqqaBlock: ContentBlock = {
  arabic:
    "رَبَّنَا أَرِنَا الْحَقَّ حَقًّا وَارْزُقْنَا اتِّبَاعَهُ، وَأَرِنَا الْبَاطِلَ بَاطِلًا وَارْزُقْنَا اجْتِنَابَهُ، رَبَّنَا اٰتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْاٰخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
  transliteration:
    "Rabbanâ arinâl-haqqa haqqan warzuqnat-tibâ'ah, wa arinâl-bâthila bâthilan warzuqnaj-tinâbah. Rabbanâ âtinâ fid-dunyâ hasanatan wa fil-âkhirati hasanatan wa qinâ 'adzâban-nâr",
  translation:
    "Ya Tuhan kami, tunjukkanlah kami kebenaran dengan jelas dan anugerahkanlah kemampuan untuk mengikutinya; tunjukkanlah kami yang batil dengan jelas dan anugerahkanlah kemampuan untuk menjauhinya. Ya Tuhan kami, berilah kami kebaikan di dunia dan kebaikan di akhirat, dan peliharalah kami dari siksa api neraka.",
};

/** Penutup doa: Subhâna rabbika + Al-Fatihah (terjemahan versi ringkas). */
const doaSubhanaRabbikaBlock: ContentBlock = {
  arabic: blockOf("doa-tahlil-ampunan-ahli-kubur", 4).arabic ?? "",
  transliteration: blockOf("doa-tahlil-ampunan-ahli-kubur", 4).transliteration,
  translation:
    "Maha Suci Tuhanmu, Tuhan Yang Maha Perkasa, dari apa yang mereka sifatkan. Dan kesejahteraan dilimpahkan kepada para rasul. Dan segala puji bagi Allah, Tuhan semesta alam. Dilanjutkan membaca Surah Al-Fatihah.",
};

/* ------------------------------------------------------------------ */
/* Rangkaian Tahlil Ringkas — 16 seksi                                  */
/* ------------------------------------------------------------------ */

export const tahlilSectionsRingkas: Section[] = [
  // 1. Pembuka — Basmalah dan Syahadat (identik versi lengkap)
  reuse("pembuka-basmalah-syahadat", { id: "rk-pembuka", number: 1 }),

  // 2. Istighfar (identik versi lengkap)
  reuse("istighfar", { id: "rk-istighfar", number: 2 }),

  // 3. Tawassul Hadhoroh Pertama — Nabi Muhammad ﷺ
  reuse("tawassul-nabi", { id: "rk-tawassul-nabi", number: 3 }),

  // 4. Tawassul Kedua — para nabi, wali, Syekh Abdul Qadir Al-Jailani
  reuse("tawassul-kedua", { id: "rk-tawassul-kedua", number: 4 }),

  // 5. Tawassul Ketiga — semua ahli kubur
  reuse("tawassul-ahli-kubur", { id: "rk-tawassul-ahli-kubur", number: 5 }),

  // 6. Tawassul Arwah Khusus — sebutkan nama arwah yang dituju
  reuse("tawassul-khusus-arwah", {
    id: "rk-tawassul-arwah",
    number: 6,
    title: "Tawassul Arwah Khusus",
    subtitle: "Kepada arwah yang dikirimi tahlil (sebutkan nama)",
  }),

  // 7. Al-Ikhlas ×3 + lafal transisi
  {
    id: "rk-surah-al-ikhlas",
    number: 7,
    title: "Surah Al-Ikhlas",
    subtitle: "Surat ke-112, dibaca 3×",
    type: "surah",
    blocks: [blockOf("surah-al-ikhlas", 0), transisiBlockWithNote],
  },

  // 8. Al-Falaq + lafal transisi
  {
    id: "rk-surah-al-falaq",
    number: 8,
    title: "Surah Al-Falaq",
    subtitle: "Surat ke-113 — berlindung dari kejahatan makhluk",
    type: "surah",
    blocks: [blockOf("surah-al-falaq", 0), transisiBlock],
  },

  // 9. An-Nas + lafal transisi
  {
    id: "rk-surah-an-nas",
    number: 9,
    title: "Surah An-Nas",
    subtitle: "Surat ke-114 — berlindung dari bisikan setan",
    type: "surah",
    blocks: [blockOf("surah-an-nas", 0), transisiBlock],
  },

  // 10. Al-Fatihah — dibaca berjamaah
  reuse("surah-al-fatihah", { id: "rk-surah-al-fatihah", number: 10 }),

  // 11. Al-Baqarah 1–5
  reuse("al-baqarah-1-5", { id: "rk-al-baqarah-1-5", number: 11 }),

  // 12. Al-Baqarah 163
  reuse("al-baqarah-163", { id: "rk-al-baqarah-163", number: 12 }),

  // 13. Ayat Kursi
  reuse("ayat-kursi", { id: "rk-ayat-kursi", number: 13 }),

  // 14. Tahlil & Wirid
  {
    id: "rk-tahlil-wirid",
    number: 14,
    title: "Tahlil dan Wirid",
    subtitle: "Istighfar, afdhaludz dzikr, tahlil 100×, tasbih, dan sholawat",
    type: "tahlil",
    blocks: [
      // Astaghfirullâhal-'azhîm ×3
      blockOf("istighfar-sholawat-pengantar-tahlil", 0),
      // Afdhaludz-dzikr + tiga kalimat hayyun
      blockOf("afdhaludz-dzikr", 0),
      blockOf("afdhaludz-dzikr", 1),
      blockOf("afdhaludz-dzikr", 2),
      // Lâ ilâha illallâh ×100
      blockOf("tahlil-la-ilaha-illallah", 0),
      // Sholawat pendek ×2
      blockOf("sholawat-pendek-setelah-tahlil", 0),
      // Subhânallâhi 'adada mâ khalaqallâh ×7
      blockOf("dua-kalimat-ar-rahman", 1),
      // Subhânallâhi wa bi hamdih, subhânallâhil-'azhîm ×33
      blockOf("dua-kalimat-ar-rahman", 2),
      // Sholawat habibika ×2 + wa bârik wa sallim ajma'în
      sholawatHabibikaX2,
      sholawatHabibikaBarik,
    ],
  },

  // 15. Doa Tahlil — pembuka doa, penyampaian pahala, ampunan, penutup
  {
    id: "rk-doa-penutup",
    number: 15,
    title: "Doa Tahlil",
    subtitle: "Pembuka doa, penyampaian pahala, ampunan ahli kubur, dan penutup",
    type: "doa",
    blocks: [
      // A'ûdzu billâhi ... + Allâhumma shalli 'alâ sayyidinâ Muhammadin wa 'alâ âlih
      blockOf("doa-tahlil-pembuka-doa", 0),
      blockOf("doa-tahlil-pembuka-doa", 1),
      // Allâhumma taqabbal ... (versi NU Online) — block 1: penyampaian pahala bacaan
      doaTaqabbalBlock,
      // Tsumma khusûshan ilâ rûhi ... — block 2: tawassul arwah
      // (nama arwah disebut dulu, sesuai urutan versi lengkap)
      doaTawassulArwahBlock,
      // Allâhummaghfir lahum warhamhum ... (ampunan ahli kubur)
      blockOf("doa-tahlil-ampunan-ahli-kubur", 0),
      // Rabbanâ arinâl-haqqa haqqan ... (versi NU Online)
      doaRabbanaArinalHaqqaBlock,
      // Subhâna rabbika ... Al-Fâtihah
      doaSubhanaRabbikaBlock,
    ],
  },

  // 16. Penutup — Taqabbalallahu minnâ wa minkum
  reuse("salam-penutup", {
    id: "rk-penutup",
    number: 16,
    title: "Penutup — Taqabbalallahu",
    subtitle: "Doa mengakhiri majelis tahlil",
  }),
];

/** Ambil daftar seksi sesuai mode bacaan. */
export function getTahlilSections(mode: TahlilMode): Section[] {
  return mode === "ringkas" ? tahlilSectionsRingkas : tahlilSections;
}
