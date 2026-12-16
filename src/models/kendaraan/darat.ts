import type { ClassMeta } from '../types'
import { Kendaraan } from './Kendaraan'

export abstract class KendaraanDarat extends Kendaraan {
  static readonly meta: ClassMeta = {
    nama: 'Kendaraan Darat',
    abstrak: true,
    deskripsi: 'Kendaraan yang berjalan di atas jalan menggunakan roda.',
    fieldBaru: ['jumlahRoda', 'bermesin'],
  }

  readonly jumlahRoda: number
  readonly bermesin: boolean

  constructor(nama: string, kecepatanMaks: number, kapasitas: number, jumlahRoda: number, bermesin: boolean) {
    super(nama, kecepatanMaks, kapasitas)
    this.jumlahRoda = jumlahRoda
    this.bermesin = bermesin
  }

  bergerak(): string {
    return `${this.nama} melaju di jalan dengan ${this.jumlahRoda} roda.`
  }
}

export class Mobil extends KendaraanDarat {
  static readonly meta: ClassMeta = {
    nama: 'Mobil',
    deskripsi: 'Kendaraan darat beroda empat. Klakson dan cara bergeraknya diwarisi tanpa perubahan.',
    fieldBaru: ['jumlahPintu'],
  }

  readonly jumlahPintu = 4

  constructor() {
    super('Mobil', 180, 5, 4, true)
  }
}

export class Motor extends KendaraanDarat {
  static readonly meta: ClassMeta = {
    nama: 'Motor',
    deskripsi: 'Kendaraan darat beroda dua dengan klakson yang berbeda.',
  }

  constructor() {
    super('Motor', 120, 2, 2, true)
  }

  override klakson(): string {
    return 'Tet teeet!'
  }
}

export class Sepeda extends KendaraanDarat {
  static readonly meta: ClassMeta = {
    nama: 'Sepeda',
    deskripsi: 'Kendaraan darat tanpa mesin. Klakson dan cara bergeraknya di-override.',
  }

  constructor() {
    super('Sepeda', 25, 1, 2, false)
  }

  override bergerak(): string {
    return `${this.nama} dikayuh di jalan dengan ${this.jumlahRoda} roda.`
  }

  override klakson(): string {
    return 'Kring kring!'
  }
}

export class Truk extends KendaraanDarat {
  static readonly meta: ClassMeta = {
    nama: 'Truk',
    deskripsi: 'Kendaraan darat besar pengangkut barang, dengan klakson yang lebih keras.',
    fieldBaru: ['muatanMaksTon'],
  }

  /** Dalam ton. */
  readonly muatanMaksTon = 10

  constructor() {
    super('Truk', 100, 3, 6, true)
  }

  override klakson(): string {
    return 'Toooot!'
  }
}

export class Kereta extends KendaraanDarat {
  static readonly meta: ClassMeta = {
    nama: 'Kereta',
    deskripsi: 'Kendaraan darat yang berjalan di atas rel, jadi bergerak() di-override.',
    fieldBaru: ['jumlahGerbong'],
  }

  readonly jumlahGerbong = 8

  constructor() {
    super('Kereta', 160, 800, 64, true)
  }

  override bergerak(): string {
    return `${this.nama} melaju di atas rel dengan ${this.jumlahGerbong} gerbong.`
  }
}
