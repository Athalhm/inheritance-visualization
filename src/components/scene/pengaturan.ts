import { JARAK_MAJU, type VisualModel } from './bersama/ruang'
import { BANGUNAN_VISUAL } from './bangunan/layout'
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
  bangunan: salin(BANGUNAN_VISUAL),
  cahaya: { ...CAHAYA },
  /** Paksa semua model dalam posisi bergerak (untuk menyetel), `null` = ikuti hover. */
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
      ...(v.arahDepan !== undefined ? [`arahDepan: ${angka(v.arahDepan)}`] : []),
      ...(v.jarakMaju !== undefined && v.jarakMaju !== JARAK_MAJU ? [`jarakMaju: ${angka(v.jarakMaju)}`] : []),
      ...(v.klip
        ? [`klip: { nama: '${v.klip.nama}'${v.klip.puncak !== undefined ? `, puncak: ${angka(v.klip.puncak)}` : ''} }`]
        : []),
    ]
    return `  { ${bagian.join(', ')} },`
  })
  return [`export const ${nama}: readonly VisualModel[] = [`, ...baris, ']']
}

/** Teks deret bangunan: hanya tinggi & putaran (slot/ukuran dihitung otomatis). */
function bangunanKeTeks(): string[] {
  return [
    'export const BANGUNAN_VISUAL: readonly VisualModel[] = [',
    ...pengaturan.bangunan.map(
      (v) =>
      {
        const ekstra = [
          ...(v.belakang ? [`belakang: '${v.belakang}'`] : []),
          ...(v.geserX ? [`geserX: ${angka(v.geserX)}`] : []),
          ...(v.geserLebar ? [`geserLebar: ${angka(v.geserLebar)}`] : []),
          ...(v.diKiri ? [`diKiri: '${v.diKiri}'`] : []),
          ...(v.belakang && v.maju !== undefined ? [`maju: ${angka(v.maju)}`] : []),
        ]
        const dasar = `deret('${v.kelas}', '${v.url}', ${angka(v.tinggi ?? 0.5)}${v.rotasiY ? `, ${angka(v.rotasiY)}` : ''})`
        const isi = ekstra.length ? `{ ...${dasar}, ${ekstra.join(', ')} }` : dasar
        return `  ${isi},${v.rotasiX ? ` // rotasiX: ${angka(v.rotasiX)}` : ''}`
      },
    ),
    ']',
  ]
}

/** Ubah pengaturan saat ini menjadi teks TypeScript siap tempel ke file layout.ts tiap domain. */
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
    '',
    '// ── bangunan/layout.ts ──',
    ...bangunanKeTeks(),
  ].join('\n')
}
