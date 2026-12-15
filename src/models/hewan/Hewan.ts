import type { ClassMeta } from '../types'

export type SuhuTubuh = 'berdarah panas' | 'berdarah dingin'

export abstract class Hewan {
  static readonly meta: ClassMeta = {
    nama: 'Hewan',
    abstrak: true,
    deskripsi:
      'Class paling atas. Semua hewan punya nama dan jumlah kaki, dan semuanya bisa bersuara serta bergerak, tetapi caranya berbeda-beda sehingga diserahkan ke turunannya.',
    fieldBaru: ['nama', 'jumlahKaki'],
    methodAbstrak: ['bersuara', 'bergerak'],
  }

  readonly nama: string
  readonly jumlahKaki: number

  constructor(nama: string, jumlahKaki: number) {
    this.nama = nama
    this.jumlahKaki = jumlahKaki
  }

  /** Setiap hewan WAJIB menjelaskan suaranya sendiri. */
  abstract bersuara(): string

  /** Setiap hewan WAJIB menjelaskan cara bergeraknya sendiri. */
  abstract bergerak(): string

  /** Method biasa: memakai `bergerak()` milik class turunan (polymorphism). */
  info(): string {
    return `${this.nama} memiliki ${this.jumlahKaki} kaki. ${this.bergerak()}`
  }
}
