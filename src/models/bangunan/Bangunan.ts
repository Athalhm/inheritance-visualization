import type { ClassMeta } from '../types'

export abstract class Bangunan {
  static readonly meta: ClassMeta = {
    nama: 'Bangunan',
    abstrak: true,
    deskripsi:
      'Class paling atas. Semua bangunan punya nama, jumlah lantai, dan luas. Fungsinya berbeda-beda sehingga diserahkan ke turunannya.',
    fieldBaru: ['nama', 'jumlahLantai', 'luas'],
    methodAbstrak: ['fungsi'],
  }

  readonly nama: string
  readonly jumlahLantai: number
  /** Dalam m². */
  readonly luas: number

  constructor(nama: string, jumlahLantai: number, luas: number) {
    this.nama = nama
    this.jumlahLantai = jumlahLantai
    this.luas = luas
  }

  abstract fungsi(): string

  /** Implementasi default; turunan boleh meng-override. */
  jamOperasional(): string {
    return 'Buka 24 jam'
  }

  info(): string {
    return `${this.nama} memiliki ${this.jumlahLantai} lantai dengan luas ${this.luas.toLocaleString('id-ID')} m². ${this.fungsi()}`
  }
}
