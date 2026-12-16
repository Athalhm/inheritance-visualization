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

/* ───────────────────────── Kapal Bermesin ───────────────────────── */

export abstract class KapalBermesin extends KendaraanAir {
  static readonly meta: ClassMeta = {
    nama: 'Kapal Bermesin',
    abstrak: true,
    deskripsi: 'Kendaraan air yang digerakkan mesin. Menambahkan field tenagaMesin.',
    fieldBaru: ['tenagaMesin'],
  }

  /** Dalam tenaga kuda (HP). */
  readonly tenagaMesin: number

  constructor(nama: string, kecepatanMaks: number, kapasitas: number, jenisPerairan: JenisPerairan, tenagaMesin: number) {
    super(nama, kecepatanMaks, kapasitas, jenisPerairan)
    this.tenagaMesin = tenagaMesin
  }
}

export class Kapal extends KapalBermesin {
  static readonly meta: ClassMeta = {
    nama: 'Kapal',
    deskripsi: 'Kapal bermesin besar untuk mengarungi laut.',
    fieldBaru: ['jumlahDek'],
  }

  readonly jumlahDek = 5

  constructor() {
    super('Kapal', 40, 2000, 'laut', 20000)
  }
}

export class KapalSelam extends KapalBermesin {
  static readonly meta: ClassMeta = {
    nama: 'Kapal Selam',
    deskripsi: 'Kapal bermesin yang bisa menyelam. Menambahkan method baru menyelam() dan meng-override bergerak().',
    fieldBaru: ['kedalamanMaks'],
  }

  /** Dalam meter. */
  readonly kedalamanMaks = 300

  constructor() {
    super('Kapal Selam', 40, 100, 'laut', 8000)
  }

  menyelam(): string {
    return `${this.nama} mengisi tangki pemberat dengan air lalu menyelam hingga ${this.kedalamanMaks} m.`
  }

  override bergerak(): string {
    return `${this.nama} melaju di bawah permukaan ${this.jenisPerairan}.`
  }
}

export class Speedboat extends KapalBermesin {
  static readonly meta: ClassMeta = {
    nama: 'Speedboat',
    deskripsi: 'Kapal bermesin kecil yang sangat cepat. bergerak() di-override dengan super.',
  }

  constructor() {
    super('Speedboat', 90, 8, 'laut', 300)
  }

  override bergerak(): string {
    return `${super.bergerak()} Melompati ombak dengan kecepatan tinggi.`
  }

  override klakson(): string {
    return 'Tet tet!'
  }
}

/* ───────────────────────── Perahu Tradisional ───────────────────────── */

export abstract class PerahuTradisional extends KendaraanAir {
  static readonly meta: ClassMeta = {
    nama: 'Perahu Tradisional',
    abstrak: true,
    deskripsi: 'Kendaraan air kecil tanpa mesin yang didayung. bergerak() dan klakson() di-override.',
    fieldBaru: ['pakaiDayung'],
  }

  readonly pakaiDayung = true

  override bergerak(): string {
    return `${this.nama} didayung menyusuri ${this.jenisPerairan}.`
  }

  override klakson(): string {
    return `(${this.nama} tidak punya klakson)`
  }
}

export class Perahu extends PerahuTradisional {
  static readonly meta: ClassMeta = {
    nama: 'Perahu',
    deskripsi: 'Perahu tradisional kayu. Semua method diwarisi dari Perahu Tradisional.',
  }

  constructor() {
    super('Perahu', 8, 4, 'sungai')
  }
}

export class Kano extends PerahuTradisional {
  static readonly meta: ClassMeta = {
    nama: 'Kano',
    deskripsi: 'Perahu ramping untuk satu-dua orang. bergerak() di-override dengan super.',
  }

  constructor() {
    super('Kano', 10, 2, 'sungai')
  }

  override bergerak(): string {
    return `${super.bergerak()} Dayungnya berbilah satu dan dikayuh bergantian kiri-kanan.`
  }
}
