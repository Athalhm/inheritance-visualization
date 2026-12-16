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

/* ───────────────────────── Hunian Tapak ───────────────────────── */

export abstract class HunianTapak extends Hunian {
  static readonly meta: ClassMeta = {
    nama: 'Hunian Tapak',
    abstrak: true,
    deskripsi: 'Hunian yang berdiri langsung di atas tanahnya sendiri. Menambahkan field punyaHalaman.',
    fieldBaru: ['punyaHalaman'],
  }

  readonly punyaHalaman = true
}

export class Rumah extends HunianTapak {
  static readonly meta: ClassMeta = {
    nama: 'Rumah',
    deskripsi: 'Hunian tapak untuk satu keluarga. Semua method diwarisi.',
  }

  constructor() {
    super('Rumah', 2, 120, 5)
  }
}

export class Vila extends HunianTapak {
  static readonly meta: ClassMeta = {
    nama: 'Vila',
    deskripsi: 'Hunian tapak untuk berlibur. fungsi() di-override dengan memanggil super.fungsi().',
    fieldBaru: ['punyaKolamRenang'],
  }

  readonly punyaKolamRenang = true

  constructor() {
    super('Vila', 2, 400, 10)
  }

  override fungsi(): string {
    return `${super.fungsi()} Biasanya disewa untuk liburan.`
  }
}

/* ───────────────────────── Hunian Vertikal ───────────────────────── */

export abstract class HunianVertikal extends Hunian {
  static readonly meta: ClassMeta = {
    nama: 'Hunian Vertikal',
    abstrak: true,
    deskripsi: 'Hunian bertingkat yang terbagi menjadi banyak unit. fungsi() di-override dengan super.',
    fieldBaru: ['jumlahUnit', 'adaLift'],
  }

  readonly jumlahUnit: number
  readonly adaLift: boolean

  constructor(nama: string, jumlahLantai: number, luas: number, kapasitasPenghuni: number, jumlahUnit: number) {
    super(nama, jumlahLantai, luas, kapasitasPenghuni)
    this.jumlahUnit = jumlahUnit
    this.adaLift = jumlahLantai > 4
  }

  override fungsi(): string {
    return `${super.fungsi()} Terbagi menjadi ${this.jumlahUnit} unit.`
  }
}

export class Apartemen extends HunianVertikal {
  static readonly meta: ClassMeta = {
    nama: 'Apartemen',
    deskripsi: 'Hunian vertikal bertingkat banyak. Semua method diwarisi dari Hunian Vertikal.',
  }

  constructor() {
    super('Apartemen', 20, 8000, 600, 200)
  }
}

export class RumahSusun extends HunianVertikal {
  static readonly meta: ClassMeta = {
    nama: 'Rumah Susun',
    deskripsi: 'Hunian vertikal sederhana yang terjangkau. Karena hanya 4 lantai, adaLift bernilai false.',
  }

  constructor() {
    super('Rumah Susun', 4, 3000, 400, 96)
  }
}
