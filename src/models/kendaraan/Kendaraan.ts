import type { ClassMeta } from '../types'

export abstract class Kendaraan {
  static readonly meta: ClassMeta = {
    nama: 'Kendaraan',
    abstrak: true,
    deskripsi:
      'Class paling atas. Semua kendaraan punya nama, kecepatan maksimum, dan kapasitas penumpang. Cara bergeraknya diserahkan ke turunannya.',
    fieldBaru: ['nama', 'kecepatanMaks', 'kapasitas'],
    methodAbstrak: ['bergerak'],
  }

  readonly nama: string
  /** Dalam km/jam. */
  readonly kecepatanMaks: number
  /** Jumlah penumpang. */
  readonly kapasitas: number

  constructor(nama: string, kecepatanMaks: number, kapasitas: number) {
    this.nama = nama
    this.kecepatanMaks = kecepatanMaks
    this.kapasitas = kapasitas
  }

  abstract bergerak(): string

  /** Implementasi default; turunan boleh meng-override. */
  klakson(): string {
    return 'Tin tin!'
  }

  info(): string {
    return `${this.nama} membawa ${this.kapasitas} orang dengan kecepatan maksimum ${this.kecepatanMaks} km/jam. ${this.bergerak()}`
  }
}
