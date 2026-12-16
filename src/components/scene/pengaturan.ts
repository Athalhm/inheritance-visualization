import type { VisualModel } from './bersama/ruang'
import { CAHAYA, HEWAN_VISUAL } from './hewan/layout'
import { KENDARAAN_VISUAL } from './kendaraan/layout'

const salin = (daftar: readonly VisualModel[]) =>
  daftar.map((v): VisualModel => ({ ...v, slot: [...v.slot], rotasiX: v.rotasiX ?? 0, klip: v.klip && { ...v.klip } }))

/**
 * Salinan pengaturan yang bisa diubah saat aplikasi berjalan (oleh panel ?setel).
 * Scene membacanya setiap frame, jadi perubahan langsung terlihat tanpa reload.
 */
export const pengaturan = {
  hewan: salin(HEWAN_VISUAL),
  kendaraan: salin(KENDARAAN_VISUAL),
  cahaya: { ...CAHAYA },
  /** Paksa semua hewan dalam posisi lompat (untuk menyetel), `null` = ikuti hover. */
  paksaLompat: null as boolean | null,
}

const angka = (n: number) => Number(n.toFixed(2))

function daftarKeTeks(nama: string, daftar: readonly VisualModel[]): string[] {
  const baris = daftar.map((v) => {
    const bagian = [
      `kelas: '${v.kelas}'`,
      `url: '${v.url}'`,
      `slot: [${angka(v.slot[0])}, ${angka(v.slot[1])}]`,
      `ukuran: ${angka(v.ukuran)}`,
      `rotasiY: ${angka(v.rotasiY)}`,
      ...(v.rotasiX ? [`rotasiX: ${angka(v.rotasiX)}`] : []),
      ...(v.rotasiZ ? [`rotasiZ: ${angka(v.rotasiZ)}`] : []),
      ...(v.maju ? [`maju: ${angka(v.maju)}`] : []),
      ...(v.bebasTepi ? ['bebasTepi: true'] : []),
      ...(v.klip
        ? [`klip: { nama: '${v.klip.nama}'${v.klip.puncak !== undefined ? `, puncak: ${angka(v.klip.puncak)}` : ''} }`]
        : []),
    ]
    return `  { ${bagian.join(', ')} },`
  })
  return [`export const ${nama}: readonly VisualModel[] = [`, ...baris, ']']
}

/** Ubah pengaturan saat ini menjadi teks TypeScript siap tempel ke hewan/layout.ts dan kendaraan/layout.ts. */
export function pengaturanKeTeks(): string {
  const c = pengaturan.cahaya
  return [
    '// ── hewan/layout.ts ──',
    ...daftarKeTeks('HEWAN_VISUAL', pengaturan.hewan),
    '',
    `export const CAHAYA = { ambient: ${angka(c.ambient)}, depan: ${angka(c.depan)}, langit: ${angka(c.langit)} }`,
    '',
    '// ── kendaraan/layout.ts ──',
    ...daftarKeTeks('KENDARAAN_VISUAL', pengaturan.kendaraan),
  ].join('\n')
}
