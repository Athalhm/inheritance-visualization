import type { ClassMeta } from '../types'
import { Bangunan } from './Bangunan'

export abstract class Komersial extends Bangunan {
  static readonly meta: ClassMeta = {
    nama: 'Komersial',
    abstrak: true,
    deskripsi: 'Bangunan untuk kegiatan usaha. Jam operasionalnya tidak 24 jam, jadi di-override.',
    fieldBaru: ['jenisUsaha'],
  }

  readonly jenisUsaha: string

  constructor(nama: string, jumlahLantai: number, luas: number, jenisUsaha: string) {
    super(nama, jumlahLantai, luas)
    this.jenisUsaha = jenisUsaha
  }

  fungsi(): string {
    return `Tempat usaha di bidang ${this.jenisUsaha}.`
  }

  override jamOperasional(): string {
    return 'Setiap hari 08.00–21.00'
  }
}

export class Toko extends Komersial {
  static readonly meta: ClassMeta = {
    nama: 'Toko',
    deskripsi: 'Bangunan komersial untuk berjualan. Semua method diwarisi dari Komersial.',
  }

  constructor() {
    super('Toko', 1, 60, 'perdagangan eceran')
  }
}

export class Kantor extends Komersial {
  static readonly meta: ClassMeta = {
    nama: 'Kantor',
    deskripsi: 'Bangunan komersial untuk bekerja dengan jam kerja sendiri.',
    fieldBaru: ['jumlahRuangRapat'],
  }

  readonly jumlahRuangRapat = 8

  constructor() {
    super('Kantor', 10, 3000, 'perkantoran')
  }

  override jamOperasional(): string {
    return 'Senin–Jumat 08.00–17.00'
  }
}
