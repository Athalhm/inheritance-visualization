import { MathUtils } from 'three'

/** Jarak kamera ke bidang z = 0. */
export const CAMERA_Z = 10

/** Kotak panel dalam satuan dunia (pada z = 0) dan dalam piksel kanvas (untuk scissor). */
export interface KotakPanel {
  cx: number
  cy: number
  w: number
  h: number
  /** Piksel CSS relatif ke kanvas, titik asal kiri-bawah (format gl.setScissor). */
  px: { x: number; y: number; w: number; h: number }
}

/**
 * Baca posisi panel Hewan di layar dan ubah ke satuan dunia three.js.
 * Dibaca setiap frame sehingga ikut animasi lebar panel (hover, dibuka, ditutup).
 */
export function kotakPanel(panel: HTMLElement, canvas: HTMLElement, viewportWidth: number): KotakPanel {
  const p = panel.getBoundingClientRect()
  const c = canvas.getBoundingClientRect()
  const skala = viewportWidth / c.width // satuan dunia per piksel
  const kiri = p.left - c.left
  const atas = p.top - c.top
  return {
    cx: (kiri + p.width / 2 - c.width / 2) * skala,
    cy: (c.height / 2 - (atas + p.height / 2)) * skala,
    w: p.width * skala,
    h: p.height * skala,
    px: { x: kiri, y: c.height - (atas + p.height), w: p.width, h: p.height },
  }
}

/** Gerakkan `nilai` menuju `target` (0 atau 1) secara linear selama `durasi` detik. */
export function menuju(nilai: number, target: number, delta: number, durasi: number) {
  const langkah = delta / durasi
  return target > nilai ? Math.min(target, nilai + langkah) : Math.max(target, nilai - langkah)
}

/** Kurva halus 0..1 (cepat di awal, melambat di akhir). */
export function easeOutCubic(x: number) {
  return 1 - (1 - x) ** 3
}

export const { lerp, clamp } = MathUtils

/** Lama lompatan (detik). */
export const DURASI_LOMPAT = 0.7
/** Seberapa dekat ke kamera saat melompat (membuat model tampak membesar/"keluar layar"). */
export const Z_LOMPAT = 2
/** Jarak laju bawaan pada gerak 'maju', relatif terhadap tinggi panel. */
export const JARAK_MAJU = 0.2
/** Seberapa besar pembesaran pada gerak 'membesar' (0.12 = 12% lebih besar). */
export const PERBESAR = 0.12

/**
 * Keadaan satu scene (satu panel), diperbarui sekali per frame oleh `Pengendali`
 * dan dibaca oleh setiap `ModelPanel` di scene itu.
 */
export function buatAdegan(skalaDiam: number, gerak: 'lompat' | 'maju' | 'membesar' = 'lompat') {
  return {
    /** Posisi diam = slot × angka ini (1 = posisi diam sama dengan slot). */
    skalaDiam,
    /**
     * Gerak saat hover. 'lompat' = melompat dari posisi diam ke slot (hewan).
     * 'maju' = melaju lurus ke arah depan model masing-masing (kendaraan).
     * 'membesar' = seluruh deret membesar dari titik tengah-bawah panel (bangunan).
     */
    gerak,
    /** Progres lompat 0 (diam) .. 1 (puncak). */
    progres: 0,
    /** 0 = tampilan awal, 1 = panel dibuka penuh. */
    fokus: 0,
    kotak: null as KotakPanel | null,
    /** Rasio lebar/tinggi panel saat diam (belum di-hover/dibuka); dipakai saat panel dibuka penuh. */
    rasioDiam: 0.7,
    /** Titik tengah x panel (satuan dunia) saat diam; dipakai untuk koreksi arah saat panel dibuka penuh. */
    cxDiam: 0,
    /** `true` saat sedang hover (target lompat). */
    lompat: false,
    /** `true` begitu panel selesai melebar; klip animasi dibekukan di pose saat itu. */
    beku: false,
  }
}

export type Adegan = ReturnType<typeof buatAdegan>

/** Pengaturan tampilan satu model 3D di sebuah panel. */
export interface VisualModel {
  /** Nama class di hierarki (meta.nama). */
  kelas: string
  url: string
  /**
   * Posisi saat melompat keluar. Koordinat memakai ukuran panel:
   * x: -1 = tepi kiri, 1 = tepi kanan; y: -1 = tepi bawah, 1 = tepi atas.
   */
  slot: [number, number]
  /** Panjang sisi terpanjang model, relatif terhadap tinggi panel. */
  ukuran: number
  /** Putaran kiri-kanan (sumbu Y) dalam radian. Math.PI ≈ 3.14 = balik badan. */
  rotasiY: number
  /** Putaran menunduk-mendongak (sumbu X) dalam radian. */
  rotasiX?: number
  /**
   * Kemiringan di bidang layar (sumbu Z) dalam radian. Positif = berputar berlawanan arah jarum jam:
   * model yang menghadap kanan jadi mendongak; yang menghadap kiri pakai nilai negatif.
   */
  rotasiZ?: number
  /** Jarak tambahan ke arah kamera (satuan dunia, kamera di 10). Makin besar, makin dekat ke layar; negatif = mundur menjauh. */
  maju?: number
  /**
   * `true` = posisi diam tidak dibatasi tepi panel (kiri-kanan & atas-bawah), jadi model boleh
   * terpotong tepi panel. Bawaan: model digeser ke dalam agar utuh.
   */
  bebasTepi?: boolean
  /**
   * Khusus gerak 'maju': arah depan model di ruang model-nya sendiri (radian di sumbu Y:
   * 0 = +Z, π/2 = +X, π = −Z, −π/2 = −X). Kosong = sumbu terpanjang yang mengarah ke kamera.
   * Jika kendaraan melaju mundur, tambahkan/kurangi π.
   */
  arahDepan?: number
  /** Khusus gerak 'maju': jarak laju, relatif terhadap tinggi panel (bawaan JARAK_MAJU). */
  jarakMaju?: number
  /**
   * Khusus deret bangunan: tinggi bangunan relatif terhadap tinggi panel. `slot` & `ukuran`
   * dihitung otomatis dari nilai ini agar bangunan berdempetan.
   */
  tinggi?: number
  /** Khusus deret bangunan: nama class bangunan yang berdiri di depannya (bangunan ini tidak ikut deret). */
  belakang?: string
  /**
   * Khusus bangunan `belakang`: geser kiri-kanan dari tengah bangunan di depannya, dalam satuan
   * setengah lebar panel (seperti `slot`). Negatif = ke kiri.
   */
  geserX?: number
  /**
   * Khusus bangunan `belakang`: geser tambahan sebanyak kelipatan lebar bangunan itu sendiri
   * (seperti terlihat di layar). -1 = satu lebar ke kiri.
   */
  geserLebar?: number
  /**
   * Khusus deret bangunan: nama class bangunan yang ditempeli di sisi kirinya, pada kedalaman
   * yang sama (bangunan ini tidak ikut deret).
   */
  diKiri?: string
  /**
   * Klip animasi yang dipakai saat melompat. Saat hover, klip diputar dengan kecepatan aslinya dan
   * dibekukan begitu panel selesai melebar. Tanpa `klip`, model hanya melompat lewat kode.
   */
  klip?: {
    nama: string
    /**
     * Opsional. Jika diisi, klip mengikuti progres lompat (kecepatan asli) dari detik 0 dan
     * berhenti di detik `puncak`, tanpa menunggu panel selesai melebar.
     */
    puncak?: number
  }
}
