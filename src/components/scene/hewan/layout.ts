/**
 * PENGATURAN VISUAL HEWAN — ubah angka di sini untuk menyetel posisi, ukuran, dan arah hadap.
 *
 * Koordinat `slot` memakai ukuran frame:  x: -1 = tepi kiri,  1 = tepi kanan
 *                                          y: -1 = tepi bawah, 1 = tepi atas
 * Nilai sedikit di luar ±1 berarti hewan menembus garis frame.
 */
export interface HewanVisual {
  /** Nama class di hierarki (meta.nama). */
  kelas: string
  url: string
  /** Posisi saat melompat keluar frame (lihat koordinat di atas). */
  slot: readonly [number, number]
  /** Panjang sisi terpanjang model, relatif terhadap tinggi frame. */
  ukuran: number
  /** Putaran sumbu Y dalam radian agar model menghadap ke arah yang bagus (coba ubah per 0.3). */
  rotasiY: number
  /**
   * Klip animasi yang dipakai saat melompat. Klip diputar dari detik 0 sampai detik `puncak`,
   * lalu berhenti (statis) di situ. Tanpa `klip`, hewan hanya melompat lewat kode.
   */
  klip?: { nama: string; puncak: number }
}

export const HEWAN_VISUAL: readonly HewanVisual[] = [
  // ── baris atas ──
  { kelas: 'Hiu', url: '/models/hewan/hiu.glb', slot: [-1.0, 0.65], ukuran: 0.32, rotasiY: -1.2, klip: { nama: 'Armature|Swim', puncak: 0.3 } },
  { kelas: 'Elang', url: '/models/hewan/elang.glb', slot: [-0.12, 0.8], ukuran: 0.36, rotasiY: -0.4 },
  { kelas: 'Lebah', url: '/models/hewan/lebah.glb', slot: [0.28, 0.62], ukuran: 0.14, rotasiY: 0.5 },
  { kelas: 'Paus', url: '/models/hewan/paus.glb', slot: [1.0, 0.6], ukuran: 0.42, rotasiY: 1.2, klip: { nama: 'Armature|Swim', puncak: 0.7 } },

  // ── baris tengah ──
  { kelas: 'Gurita', url: '/models/hewan/gurita.glb', slot: [-1.05, 0.02], ukuran: 0.26, rotasiY: -0.5 },
  { kelas: 'Kucing', url: '/models/hewan/kucing.glb', slot: [0, -0.12], ukuran: 0.5, rotasiY: 0 },
  { kelas: 'Katak', url: '/models/hewan/katak.glb', slot: [1.1, 0.2], ukuran: 0.17, rotasiY: 0.7, klip: { nama: 'FrogArmature|Frog_Jump', puncak: 0.42 } },
  { kelas: 'Kuda', url: '/models/hewan/kuda.glb', slot: [1.1, -0.18], ukuran: 0.42, rotasiY: 0.9, klip: { nama: 'Jump_toIdle', puncak: 1.02 } },

  // ── baris bawah ──
  { kelas: 'Penguin', url: '/models/hewan/penguin.glb', slot: [-1.0, -0.6], ukuran: 0.24, rotasiY: -0.5 },
  { kelas: 'Ular', url: '/models/hewan/ular.glb', slot: [-0.85, -0.95], ukuran: 0.24, rotasiY: -0.7, klip: { nama: 'SnakeArmature|Snake_Jump', puncak: 0.58 } },
  { kelas: 'Kura-kura', url: '/models/hewan/kura-kura.glb', slot: [0.05, -1.0], ukuran: 0.24, rotasiY: 0.3 },
  { kelas: 'Anjing', url: '/models/hewan/anjing.glb', slot: [0.85, -0.85], ukuran: 0.3, rotasiY: 0.7, klip: { nama: 'Gallop_Jump', puncak: 0.45 } },
]

/** Seberapa jauh posisi diam ditarik ke dalam frame (0.6 = 60% dari slot). */
export const SKALA_DIAM = 0.6
/** Posisi saat panel dibuka penuh, agar semua hewan tetap di dalam layar. */
export const SKALA_FOKUS = 0.8
/** Lama lompatan (detik). */
export const DURASI_LOMPAT = 0.7
/** Kedalaman: hewan diam berada di belakang garis frame, hewan melompat di depannya. */
export const Z_DIAM = -1.5
export const Z_LOMPAT = 1.5
