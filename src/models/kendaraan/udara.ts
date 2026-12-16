import type { ClassMeta } from '../types'
import { Kendaraan } from './Kendaraan'

export abstract class KendaraanUdara extends Kendaraan {
  static readonly meta: ClassMeta = {
    nama: 'Kendaraan Udara',
    abstrak: true,
    deskripsi:
      'Kendaraan yang terbang. Menambahkan method abstract baru, lepasLandas(), yang wajib diisi oleh turunannya.',
    fieldBaru: ['ketinggianMaks'],
    methodAbstrak: ['lepasLandas'],
  }

  /** Dalam meter. */
  readonly ketinggianMaks: number

  constructor(nama: string, kecepatanMaks: number, kapasitas: number, ketinggianMaks: number) {
    super(nama, kecepatanMaks, kapasitas)
    this.ketinggianMaks = ketinggianMaks
  }

  abstract lepasLandas(): string

  bergerak(): string {
    return `${this.nama} terbang hingga ketinggian ${this.ketinggianMaks.toLocaleString('id-ID')} m.`
  }
}

/* ───────────────────────── Pesawat Bersayap ───────────────────────── */

export abstract class PesawatBersayap extends KendaraanUdara {
  static readonly meta: ClassMeta = {
    nama: 'Pesawat Bersayap',
    abstrak: true,
    deskripsi: 'Kendaraan udara bersayap tetap. Sudah mengisi lepasLandas() dengan cara default: lewat landasan pacu.',
    fieldBaru: ['panjangSayap'],
  }

  /** Dalam meter. */
  readonly panjangSayap: number

  constructor(nama: string, kecepatanMaks: number, kapasitas: number, ketinggianMaks: number, panjangSayap: number) {
    super(nama, kecepatanMaks, kapasitas, ketinggianMaks)
    this.panjangSayap = panjangSayap
  }

  lepasLandas(): string {
    return `${this.nama} berlari kencang di landasan pacu lalu naik ke udara.`
  }
}

export class Pesawat extends PesawatBersayap {
  static readonly meta: ClassMeta = {
    nama: 'Pesawat',
    deskripsi: 'Pesawat bersayap bermesin jet. Cara lepas landasnya diwarisi.',
    fieldBaru: ['jumlahMesin'],
  }

  readonly jumlahMesin = 2

  constructor() {
    super('Pesawat', 900, 180, 12000, 36)
  }
}

export class Glider extends PesawatBersayap {
  static readonly meta: ClassMeta = {
    nama: 'Glider',
    deskripsi: 'Pesawat bersayap tanpa mesin. lepasLandas() dan klakson() di-override.',
  }

  constructor() {
    super('Glider', 200, 2, 3000, 15)
  }

  override lepasLandas(): string {
    return `${this.nama} ditarik pesawat lain ke udara, lalu dilepas dan meluncur memanfaatkan angin.`
  }

  override klakson(): string {
    return '(glider melayang tanpa suara)'
  }
}

/* ───────────────────────── Pesawat Rotor ───────────────────────── */

export abstract class PesawatRotor extends KendaraanUdara {
  static readonly meta: ClassMeta = {
    nama: 'Pesawat Rotor',
    abstrak: true,
    deskripsi: 'Kendaraan udara berbaling-baling yang bisa naik tegak lurus dan melayang di tempat.',
    fieldBaru: ['jumlahBaling'],
  }

  readonly jumlahBaling: number

  constructor(nama: string, kecepatanMaks: number, kapasitas: number, ketinggianMaks: number, jumlahBaling: number) {
    super(nama, kecepatanMaks, kapasitas, ketinggianMaks)
    this.jumlahBaling = jumlahBaling
  }

  lepasLandas(): string {
    return `${this.nama} naik vertikal dengan ${this.jumlahBaling} baling-baling.`
  }

  override klakson(): string {
    return 'Wop wop wop! (suara baling-baling)'
  }
}

export class Helikopter extends PesawatRotor {
  static readonly meta: ClassMeta = {
    nama: 'Helikopter',
    deskripsi: 'Pesawat rotor dengan baling-baling besar di atasnya. Semua method diwarisi.',
  }

  constructor() {
    super('Helikopter', 260, 6, 3000, 1)
  }
}

export class Drone extends PesawatRotor {
  static readonly meta: ClassMeta = {
    nama: 'Drone',
    deskripsi: 'Pesawat rotor kecil tanpa awak yang dikendalikan dari jauh. Kapasitasnya 0 penumpang.',
    fieldBaru: ['dikendalikanJarakJauh'],
  }

  readonly dikendalikanJarakJauh = true

  constructor() {
    super('Drone', 70, 0, 500, 4)
  }

  override klakson(): string {
    return 'Ngiiiing! (dengung drone)'
  }
}

/* ───────────────────────── Lebih Ringan dari Udara ───────────────────────── */

export abstract class LebihRinganDariUdara extends KendaraanUdara {
  static readonly meta: ClassMeta = {
    nama: 'Lebih Ringan dari Udara',
    abstrak: true,
    deskripsi: 'Kendaraan udara berbalon besar yang naik karena isinya lebih ringan dari udara.',
    fieldBaru: ['jenisGas'],
  }

  readonly jenisGas: string

  constructor(nama: string, kecepatanMaks: number, kapasitas: number, ketinggianMaks: number, jenisGas: string) {
    super(nama, kecepatanMaks, kapasitas, ketinggianMaks)
    this.jenisGas = jenisGas
  }

  lepasLandas(): string {
    return `${this.nama} melayang naik perlahan karena balonnya berisi ${this.jenisGas}.`
  }
}

export class KapalUdara extends LebihRinganDariUdara {
  static readonly meta: ClassMeta = {
    nama: 'Kapal Udara',
    deskripsi: 'Balon besar bermesin yang bisa dikemudikan. Cara lepas landasnya diwarisi.',
  }

  constructor() {
    super('Kapal Udara', 130, 20, 2000, 'gas helium')
  }
}

export class BalonUdara extends LebihRinganDariUdara {
  static readonly meta: ClassMeta = {
    nama: 'Balon Udara',
    deskripsi: 'Balon berisi udara panas tanpa mesin. bergerak() di-override: arahnya mengikuti angin.',
  }

  constructor() {
    super('Balon Udara', 20, 4, 1000, 'udara panas')
  }

  override bergerak(): string {
    return `${this.nama} terbawa angin hingga ketinggian ${this.ketinggianMaks.toLocaleString('id-ID')} m.`
  }
}
