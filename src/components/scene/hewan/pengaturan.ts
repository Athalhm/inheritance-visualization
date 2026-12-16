import { CAHAYA, HEWAN_VISUAL, type HewanVisual } from './layout'

/**
 * Salinan pengaturan yang bisa diubah saat aplikasi berjalan (oleh panel ?setel).
 * Scene membacanya setiap frame, jadi perubahan langsung terlihat tanpa reload.
 */
export const pengaturan = {
  hewan: HEWAN_VISUAL.map(
    (v): HewanVisual => ({ ...v, slot: [...v.slot], rotasiX: v.rotasiX ?? 0, klip: v.klip && { ...v.klip } }),
  ),
  cahaya: { ...CAHAYA },
  /** Paksa semua hewan dalam posisi lompat (untuk menyetel), `null` = ikuti hover. */
  paksaLompat: null as boolean | null,
}

const angka = (n: number) => Number(n.toFixed(2))

/** Ubah pengaturan saat ini menjadi teks TypeScript siap tempel ke layout.ts. */
export function pengaturanKeTeks(): string {
  const baris = pengaturan.hewan.map((v) => {
    const bagian = [
      `kelas: '${v.kelas}'`,
      `url: '${v.url}'`,
      `slot: [${angka(v.slot[0])}, ${angka(v.slot[1])}]`,
      `ukuran: ${angka(v.ukuran)}`,
      `rotasiY: ${angka(v.rotasiY)}`,
      ...(v.rotasiX ? [`rotasiX: ${angka(v.rotasiX)}`] : []),
      ...(v.rotasiZ ? [`rotasiZ: ${angka(v.rotasiZ)}`] : []),
      ...(v.maju ? [`maju: ${angka(v.maju)}`] : []),
      ...(v.klip
        ? [`klip: { nama: '${v.klip.nama}'${v.klip.puncak !== undefined ? `, puncak: ${angka(v.klip.puncak)}` : ''} }`]
        : []),
    ]
    return `  { ${bagian.join(', ')} },`
  })
  const c = pengaturan.cahaya
  return [
    'export const HEWAN_VISUAL: readonly HewanVisual[] = [',
    ...baris,
    ']',
    '',
    `export const CAHAYA = { ambient: ${angka(c.ambient)}, depan: ${angka(c.depan)}, langit: ${angka(c.langit)} }`,
  ].join('\n')
}
