/**
 * PENGATURAN VISUAL HEWAN — ubah angka di sini untuk menyetel posisi, ukuran, dan arah hadap.
 * Cara termudah: buka http://localhost:5173/?setel, geser slider-nya, lalu klik "Salin pengaturan"
 * dan tempel hasilnya menggantikan array HEWAN_VISUAL di bawah.
 *
 * Koordinat `slot` memakai ukuran PANEL HIJAU:  x: -1 = tepi kiri,  1 = tepi kanan
 *                                                y: -1 = tepi bawah, 1 = tepi atas
 * x > 1 berarti hewan melompat menembus tepi kanan, masuk ke panel Kendaraan.
 */
export interface HewanVisual {
  /** Nama class di hierarki (meta.nama). */
  kelas: string
  url: string
  /** Posisi saat melompat keluar (lihat koordinat di atas). */
  slot: [number, number]
  /** Panjang sisi terpanjang model, relatif terhadap tinggi panel. */
  ukuran: number
  /** Putaran kiri-kanan (sumbu Y) dalam radian. Math.PI ≈ 3.14 = balik badan. */
  rotasiY: number
  /** Putaran menunduk-mendongak (sumbu X) dalam radian. */
  rotasiX?: number
  /**
   * Klip animasi yang dipakai saat melompat. Klip diputar dari detik 0 sampai detik `puncak`,
   * lalu berhenti (statis) di situ. Tanpa `klip`, hewan hanya melompat lewat kode.
   */
  klip?: { nama: string; puncak: number }
}

export const HEWAN_VISUAL: readonly HewanVisual[] = [
  // ── tetap di dalam panel hijau, melompat maju ke arah kamera ──
  { kelas: 'Hiu', url: '/models/hewan/hiu.glb', slot: [-0.55, 0.72], ukuran: 0.22, rotasiY: -1.2, klip: { nama: 'Armature|Swim', puncak: 0.3 } },
  { kelas: 'Elang', url: '/models/hewan/elang.glb', slot: [-0.05, 0.86], ukuran: 0.25, rotasiY: 2.74 },
  { kelas: 'Lebah', url: '/models/hewan/lebah.glb', slot: [0.3, 0.7], ukuran: 0.1, rotasiY: 3.64 },
  { kelas: 'Gurita', url: '/models/hewan/gurita.glb', slot: [-0.65, 0.15], ukuran: 0.18, rotasiY: 2.64 },
  { kelas: 'Kucing', url: '/models/hewan/kucing.glb', slot: [0, -0.05], ukuran: 0.33, rotasiY: 0.7 },
  { kelas: 'Penguin', url: '/models/hewan/penguin.glb', slot: [-0.7, -0.42], ukuran: 0.17, rotasiY: -0.5 },
  { kelas: 'Ular', url: '/models/hewan/ular.glb', slot: [-0.55, -0.66], ukuran: 0.17, rotasiY: -0.7, klip: { nama: 'SnakeArmature|Snake_Jump', puncak: 0.58 } },
  { kelas: 'Kura-kura', url: '/models/hewan/kura-kura.glb', slot: [0.05, -0.6], ukuran: 0.17, rotasiY: 0.3 },

  // ── kolom kanan: menembus ke panel Kendaraan ──
  { kelas: 'Paus', url: '/models/hewan/paus.glb', slot: [1.3, 0.62], ukuran: 0.3, rotasiY: 1.2, klip: { nama: 'Armature|Swim', puncak: 0.7 } },
  { kelas: 'Katak', url: '/models/hewan/katak.glb', slot: [1.25, 0.28], ukuran: 0.12, rotasiY: 0.7, klip: { nama: 'FrogArmature|Frog_Jump', puncak: 0.42 } },
  { kelas: 'Kuda', url: '/models/hewan/kuda.glb', slot: [1.35, -0.1], ukuran: 0.3, rotasiY: 0.9, klip: { nama: 'Jump_toIdle', puncak: 0.7 } },
  { kelas: 'Anjing', url: '/models/hewan/anjing.glb', slot: [1.2, -0.55], ukuran: 0.21, rotasiY: 0.7, klip: { nama: 'Gallop_Jump', puncak: 0.45 } },
]

/** Seberapa jauh posisi diam ditarik ke dalam panel (0.6 = 60% dari slot). */
export const SKALA_DIAM = 0.6
/** Saat panel dibuka penuh: slot dikali angka ini lalu dibatasi ±BATAS_FOKUS agar tetap di dalam layar. */
export const SKALA_FOKUS = 0.8
export const BATAS_FOKUS = 0.88
/** Lama lompatan (detik). */
export const DURASI_LOMPAT = 0.7
/** Seberapa dekat ke kamera saat melompat (membuat hewan tampak membesar/"keluar layar"). */
export const Z_LOMPAT = 2

/** Pencahayaan default (bisa disetel di ?setel). */
export const CAHAYA = { ambient: 2.5, depan: 2, langit: 0.8 }
