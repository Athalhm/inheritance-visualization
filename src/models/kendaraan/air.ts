import type { ClassMeta } from '../types'
import { Kendaraan } from './Kendaraan'

export type JenisPerairan = 'laut' | 'sungai'

export abstract class KendaraanAir extends Kendaraan {
  static readonly meta: ClassMeta = {
    nama: 'Kendaraan Air',
    abstrak: true,
    deskripsi: 'Kendaraan yang mengapung dan bergerak di atas air.',
    fieldBaru: ['jenisPerairan'],
  }

  readonly jenisPerairan: JenisPerairan

  constructor(nama: string, kecepatanMaks: number, kapasitas: number, jenisPerairan: JenisPerairan) {
    super(nama, kecepatanMaks, kapasitas)
    this.jenisPerairan = jenisPerairan
  }

  bergerak(): string {
    return `${this.nama} berlayar di ${this.jenisPerairan}.`
  }

  override klakson(): string {
    return 'Tuuuuut!'
  }
}

export class Kapal extends KendaraanAir {
  static readonly meta: ClassMeta = {
    nama: 'Kapal',
    deskripsi: 'Kendaraan air besar untuk mengarungi laut.',
    fieldBaru: ['jumlahDek'],
  }

  readonly jumlahDek = 5

  constructor() {
    super('Kapal', 40, 2000, 'laut')
  }
}

export class Perahu extends KendaraanAir {
  static readonly meta: ClassMeta = {
    nama: 'Perahu',
    deskripsi: 'Kendaraan air kecil yang didayung, jadi bergerak() dan klakson() di-override.',
    fieldBaru: ['pakaiDayung'],
  }

  readonly pakaiDayung = true

  constructor() {
    super('Perahu', 8, 4, 'sungai')
  }

  override bergerak(): string {
    return `${this.nama} didayung menyusuri ${this.jenisPerairan}.`
  }

  override klakson(): string {
    return '(perahu tidak punya klakson)'
  }
}
