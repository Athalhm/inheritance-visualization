/**
 * PENGATURAN VISUAL KENDARAAN — ubah angka di sini untuk menyetel posisi, ukuran, dan arah hadap.
 * Cara termudah: buka http://localhost:5173/?setel, geser slider-nya, lalu klik "Salin pengaturan"
 * dan tempel hasilnya menggantikan array KENDARAAN_VISUAL di bawah.
 *
 * Koordinat `slot` memakai ukuran PANEL KENDARAAN:  x: -1 = tepi kiri,  1 = tepi kanan
 *                                                    y: -1 = tepi bawah, 1 = tepi atas
 * `slot` adalah posisi diam kendaraan di panel. Saat panel di-hover, setiap kendaraan melaju lurus
 * ke arah depannya sejauh `jarakMaju` (bawaan JARAK_MAJU = 0.2 × tinggi panel). Jika ada yang melaju mundur,
 * setel `arahDepan` (lihat ../bersama/ruang.ts).
 * Arti setiap properti: lihat `VisualModel` di ../bersama/ruang.ts.
 */
import type { VisualModel } from '../bersama/ruang'

export const KENDARAAN_VISUAL: readonly VisualModel[] = [
  // ── udara ──
  { kelas: 'Helikopter', url: '/models/kendaraan/helikopter.glb', slot: [-0.6, 0.54], ukuran: 0.29, rotasiY: 2.88, rotasiX: -0.09, bebasTepi: true, arahDepan: 3.14 },
  { kelas: 'Pesawat', url: '/models/kendaraan/pesawat.glb', slot: [0.02, 0.65], ukuran: 0.45, rotasiY: 0, rotasiX: -0.17, maju: -2 },
  { kelas: 'Kapal Udara', url: '/models/kendaraan/kapal-udara.glb', slot: [0.71, 0.54], ukuran: 0.3, rotasiY: 0.17, rotasiX: -0.09 },

  // ── air ──
  { kelas: 'Kapal', url: '/models/kendaraan/kapal.glb', slot: [0.01, 0.1], ukuran: 0.93, rotasiY: -1.57, maju: -8, jarakMaju: 0.35 },

  // ── darat ──
  { kelas: 'Truk', url: '/models/kendaraan/truk.glb', slot: [-0.57, -0.19], ukuran: 0.28, rotasiY: -0.09 },
  { kelas: 'Mobil', url: '/models/kendaraan/mobil.glb', slot: [0.01, -0.36], ukuran: 0.45, rotasiY: 0, rotasiX: 0.17 },
  { kelas: 'Kereta', url: '/models/kendaraan/kereta.glb', slot: [0.6, -0.18], ukuran: 0.81, rotasiY: 3.18 },
  { kelas: 'Motor', url: '/models/kendaraan/motor.glb', slot: [-0.44, -0.45], ukuran: 0.26, rotasiY: -1.83, rotasiX: 0.26 },
  { kelas: 'Sepeda', url: '/models/kendaraan/sepeda.glb', slot: [0.48, -0.43], ukuran: 0.26, rotasiY: 0.26, rotasiX: 0.26, maju: 1.5 },
]

/** Posisi diam = slot apa adanya. */
export const SKALA_DIAM = 1
