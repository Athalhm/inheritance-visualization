/**
 * Metadata yang dimiliki SETIAP class di hierarki (lewat `static readonly meta`).
 *
 * Kenapa perlu metadata?
 * - Nama class (`Kucing.name`) bisa berubah saat build produksi (minify), jadi nama disimpan manual.
 * - `abstract` dan method abstract hanya ada di TypeScript; setelah dikompilasi ke JavaScript
 *   informasi itu hilang, jadi dicatat di sini agar bisa ditampilkan.
 */
export interface ClassMeta {
  /** Nama class untuk ditampilkan. */
  nama: string
  /** `true` jika class ini `abstract` (tidak bisa dibuat objeknya dengan `new`). */
  abstrak?: boolean
  /** Penjelasan singkat class ini. */
  deskripsi: string
  /** Field yang DIPERKENALKAN di class ini (bukan warisan dari parent). */
  fieldBaru?: readonly string[]
  /** Method yang dideklarasikan `abstract` di class ini. */
  methodAbstrak?: readonly string[]
}

/** Tipe umum untuk semua class di hierarki (abstract maupun konkret). */
export type AnyClass = (abstract new (...args: never[]) => object) & { readonly meta: ClassMeta }

export type DomainId = 'hewan' | 'kendaraan' | 'bangunan'

export interface Domain {
  id: DomainId
  label: string
  deskripsi: string
  /** Class paling atas dari domain ini. */
  root: AnyClass
  /** Semua class dalam domain ini (termasuk root). */
  classes: readonly AnyClass[]
}
