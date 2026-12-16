import { MathUtils } from 'three'

/** Jarak kamera ke bidang z = 0. */
export const CAMERA_Z = 10

/** Kotak panel hijau dalam satuan dunia (pada z = 0) dan dalam piksel kanvas (untuk scissor). */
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

/** Keadaan bersama yang diperbarui sekali per frame oleh HewanScene dan dibaca oleh tiap hewan. */
export const adegan = {
  /** Progres lompat 0 (diam) .. 1 (puncak). */
  progres: 0,
  /** 0 = tampilan awal, 1 = panel dibuka penuh. */
  fokus: 0,
  kotak: null as KotakPanel | null,
  /** Rasio lebar/tinggi panel hijau saat diam (belum di-hover/dibuka); dipakai saat panel dibuka penuh. */
  rasioDiam: 0.7,
  /** `true` saat sedang hover/dibuka (target lompat). */
  lompat: false,
  /** `true` begitu panel selesai melebar; klip animasi dibekukan di pose saat itu. */
  beku: false,
}
