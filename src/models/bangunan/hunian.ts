import type { ClassMeta } from '../types'
import { Bangunan } from './Bangunan'

export abstract class Hunian extends Bangunan {
  static readonly meta: ClassMeta = {
    nama: 'Hunian',
    abstrak: true,
    deskripsi: 'Bangunan untuk tempat tinggal.',
    fieldBaru: ['kapasitasPenghuni'],
  }

  readonly kapasitasPenghuni: number

  constructor(nama: string, jumlahLantai: number, luas: number, kapasitasPenghuni: number) {
    super(nama, jumlahLantai, luas)
    this.kapasitasPenghuni = kapasitasPenghuni
  }

  fungsi(): string {
    return `Tempat tinggal untuk ${this.kapasitasPenghuni} orang.`
  }
}

export class Rumah extends Hunian {
  static readonly meta: ClassMeta = {
    nama: 'Rumah',
    deskripsi: 'Hunian untuk satu keluarga.',
    fieldBaru: ['punyaHalaman'],
  }

  readonly punyaHalaman = true

  constructor() {
    super('Rumah', 2, 120, 5)
  }
}

export class Apartemen extends Hunian {
  static readonly meta: ClassMeta = {
    nama: 'Apartemen',
    deskripsi: 'Hunian bertingkat banyak. fungsi() di-override dengan memanggil super.fungsi().',
    fieldBaru: ['jumlahUnit'],
  }

  readonly jumlahUnit = 200

  constructor() {
    super('Apartemen', 20, 8000, 600)
  }

  override fungsi(): string {
    return `${super.fungsi()} Terbagi menjadi ${this.jumlahUnit} unit.`
  }
}
