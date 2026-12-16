/**
 * PENGATURAN VISUAL BANGUNAN — bangunan berdiri berdempetan dalam satu deret, urut kiri → kanan
 * sesuai urutan array di bawah, rata bawah, di tengah panel.
 *
 * `slot` dan `ukuran` TIDAK perlu disetel: keduanya dihitung otomatis setiap frame (TataDeret.tsx)
 * dari `tinggi` (tinggi bangunan relatif terhadap tinggi panel). Proporsi asli model dijaga; lalu
 * seluruh deret diperbesar/diperkecil bersama agar pas mengisi lebar panel.
 * Arti properti lain: lihat `VisualModel` di ../bersama/ruang.ts.
 */
import type { VisualModel } from "../bersama/ruang";

/** `rotasiY`: putaran kiri-kanan dalam radian (positif = ke kanan, negatif = ke kiri). */
const deret = (
  kelas: string,
  url: string,
  tinggi: number,
  rotasiY = 0,
): VisualModel => ({
  kelas,
  url,
  tinggi,
  rotasiY,
  bebasTepi: true,
  // diisi otomatis oleh TataDeret
  slot: [0, 0],
  ukuran: 0,
});

export const BANGUNAN_VISUAL: readonly VisualModel[] = [
  // tinggi diukur dari sketsa tata letak
  // Kantor & Apartemen tidak ikut deret: Apartemen berdiri di belakang Rumah Sakit, digeser ke kiri
  // 0.1 lalu setengah lebar apartemen lagi; Kantor menempel di kirinya pada kedalaman yang sama.
  { ...deret("Kantor", "/models/bangunan/kantor.glb", 0.5, 3.14), diKiri: "Apartemen" },
  { ...deret("Apartemen", "/models/bangunan/apartemen.glb", 0.47), belakang: "Rumah Sakit", geserX: -0.1, geserLebar: -0.5, maju: -3 },
  deret("Toko", "/models/bangunan/toko.glb", 0.39),
  deret("Rumah Sakit", "/models/bangunan/rumah-sakit.glb", 0.44, -1.57),
];

/** Seberapa jauh bangunan `belakang` dimundurkan dari deret depan (satuan dunia, kamera di 10). */
export const JARAK_BELAKANG = 2;

/** Jarak garis dasar deret dari tepi bawah panel, relatif terhadap tinggi panel. */
export const JARAK_DASAR = 0.2;
/** Ruang minimum di atas bangunan tertinggi, relatif terhadap tinggi panel. */
export const JARAK_ATAS = 0.04;
/** Bagian lebar panel yang diisi deret (deret diperbesar/diperkecil agar pas selebar ini). */
export const LEBAR_MAKS = 0.99;
/**
 * Pengali ukuran seluruh deret setelah dipaskan ke lebar panel (1 = pas selebar panel).
 * Di atas 1, deret lebih lebar/tinggi dari panel dan bagian yang keluar terpotong tepi panel saat diam.
 */
export const SKALA_DERET = 2;
