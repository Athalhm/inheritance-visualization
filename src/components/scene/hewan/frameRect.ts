import { MathUtils } from 'three'

/** Jarak kamera ke bidang frame (z = 0). */
export const CAMERA_Z = 10

/**
 * Ukuran & posisi frame (dalam satuan dunia pada z = 0).
 * `fokus` 0 = tampilan awal (frame lebih kecil dari panel, sedikit naik agar tidak menutupi label),
 * 1 = panel dibuka penuh (frame hampir selebar layar).
 */
export function frameRect(viewport: { width: number; height: number }, fokus: number) {
  return {
    cx: 0,
    cy: MathUtils.lerp(0.06, 0, fokus) * viewport.height,
    w: MathUtils.lerp(0.7, 0.97, fokus) * viewport.width,
    h: MathUtils.lerp(0.68, 0.94, fokus) * viewport.height,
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
