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

/* ───────────────────────── Kendaraan Bermotor ───────────────────────── */

export type BahanBakar = 'bensin' | 'solar' | 'listrik'

export abstract class KendaraanBermotor extends KendaraanDarat {
  static readonly meta: ClassMeta = {
    nama: 'Kendaraan Bermotor',
    abstrak: true,
    deskripsi: 'Kendaraan darat bermesin. bermesin diisi tetap true dan ada field baru bahanBakar.',
    fieldBaru: ['bahanBakar'],
  }

  readonly bahanBakar: BahanBakar

  constructor(nama: string, kecepatanMaks: number, kapasitas: number, jumlahRoda: number, bahanBakar: BahanBakar) {
    super(nama, kecepatanMaks, kapasitas, jumlahRoda, true)
    this.bahanBakar = bahanBakar
  }

  /** Method baru yang langsung punya isi. */
  isiBahanBakar(): string {
    return this.bahanBakar === 'listrik'
      ? `${this.nama} diisi daya di stasiun pengisian listrik.`
      : `${this.nama} diisi ${this.bahanBakar} di SPBU.`
  }
}

export class Mobil extends KendaraanBermotor {
  static readonly meta: ClassMeta = {
    nama: 'Mobil',
    deskripsi: 'Kendaraan bermotor beroda empat. Klakson dan cara bergeraknya diwarisi tanpa perubahan.',
    fieldBaru: ['jumlahPintu'],
  }

  readonly jumlahPintu = 4

  constructor() {
    super('Mobil', 180, 5, 4, 'bensin')
  }
}

export class Motor extends KendaraanBermotor {
  static readonly meta: ClassMeta = {
    nama: 'Motor',
    deskripsi: 'Kendaraan bermotor beroda dua dengan klakson yang berbeda.',
  }

  constructor() {
    super('Motor', 120, 2, 2, 'bensin')
  }

  override klakson(): string {
    return 'Tet teeet!'
  }
}

export class Truk extends KendaraanBermotor {
  static readonly meta: ClassMeta = {
    nama: 'Truk',
    deskripsi: 'Kendaraan bermotor besar pengangkut barang, dengan klakson yang lebih keras.',
    fieldBaru: ['muatanMaksTon'],
  }

  /** Dalam ton. */
  readonly muatanMaksTon = 10

  constructor() {
    super('Truk', 100, 3, 6, 'solar')
  }

  override klakson(): string {
    return 'Toooot!'
  }
}

export class Bus extends KendaraanBermotor {
  static readonly meta: ClassMeta = {
    nama: 'Bus',
    deskripsi: 'Kendaraan bermotor pengangkut banyak penumpang. bergerak() di-override dengan super.',
    fieldBaru: ['punyaHalte'],
  }

  readonly punyaHalte = true

  constructor() {
    super('Bus', 100, 40, 6, 'solar')
  }

  override bergerak(): string {
    return `${super.bergerak()} Berhenti di setiap halte untuk menaikkan penumpang.`
  }
}

/* ───────────────────────── Kendaraan Tanpa Mesin ───────────────────────── */

export abstract class KendaraanTanpaMesin extends KendaraanDarat {
  static readonly meta: ClassMeta = {
    nama: 'Kendaraan Tanpa Mesin',
    abstrak: true,
    deskripsi: 'Kendaraan darat tanpa mesin. bermesin diisi tetap false dan bergerak() di-override.',
    fieldBaru: ['tenagaPenggerak'],
  }

  readonly tenagaPenggerak: 'manusia' | 'hewan'

  constructor(nama: string, kecepatanMaks: number, kapasitas: number, jumlahRoda: number, tenagaPenggerak: 'manusia' | 'hewan') {
    super(nama, kecepatanMaks, kapasitas, jumlahRoda, false)
    this.tenagaPenggerak = tenagaPenggerak
  }

  override bergerak(): string {
    return `${this.nama} digerakkan tenaga ${this.tenagaPenggerak} dengan ${this.jumlahRoda} roda.`
  }
}

export class Sepeda extends KendaraanTanpaMesin {
  static readonly meta: ClassMeta = {
    nama: 'Sepeda',
    deskripsi: 'Kendaraan tanpa mesin yang dikayuh. Klakson dan cara bergeraknya di-override.',
  }

  constructor() {
    super('Sepeda', 25, 1, 2, 'manusia')
  }

  override bergerak(): string {
    return `${this.nama} dikayuh di jalan dengan ${this.jumlahRoda} roda.`
  }

  override klakson(): string {
    return 'Kring kring!'
  }
}

export class Becak extends KendaraanTanpaMesin {
  static readonly meta: ClassMeta = {
    nama: 'Becak',
    deskripsi: 'Kendaraan tanpa mesin roda tiga untuk mengantar penumpang. Cara bergeraknya diwarisi.',
  }

  constructor() {
    super('Becak', 15, 2, 3, 'manusia')
  }

  override klakson(): string {
    return 'Kring! (bel becak)'
  }
}

export class Delman extends KendaraanTanpaMesin {
  static readonly meta: ClassMeta = {
    nama: 'Delman',
    deskripsi: 'Kereta kuda tradisional. Klakson diganti suara kuda.',
    fieldBaru: ['jumlahKuda'],
  }

  readonly jumlahKuda = 1

  constructor() {
    super('Delman', 20, 4, 2, 'hewan')
  }

  override klakson(): string {
    return 'Tuk tik tak! (derap kaki kuda)'
  }
}

/* ───────────────────────── Kendaraan Rel ───────────────────────── */

export abstract class KendaraanRel extends KendaraanDarat {
  static readonly meta: ClassMeta = {
    nama: 'Kendaraan Rel',
    abstrak: true,
    deskripsi: 'Kendaraan darat yang berjalan di atas rel, jadi bergerak() di-override.',
    fieldBaru: ['jumlahGerbong'],
  }

  readonly jumlahGerbong: number

  constructor(nama: string, kecepatanMaks: number, kapasitas: number, jumlahGerbong: number) {
    super(nama, kecepatanMaks, kapasitas, jumlahGerbong * 8, true)
    this.jumlahGerbong = jumlahGerbong
  }

  override bergerak(): string {
    return `${this.nama} melaju di atas rel dengan ${this.jumlahGerbong} gerbong.`
  }
}

export class Kereta extends KendaraanRel {
  static readonly meta: ClassMeta = {
    nama: 'Kereta',
    deskripsi: 'Kendaraan rel jarak jauh. Semua method diwarisi dari Kendaraan Rel.',
  }

  constructor() {
    super('Kereta', 160, 800, 8)
  }
}

export class Trem extends KendaraanRel {
  static readonly meta: ClassMeta = {
    nama: 'Trem',
    deskripsi: 'Kendaraan rel dalam kota yang berbagi jalan dengan mobil. bergerak() di-override dengan super.',
  }

  constructor() {
    super('Trem', 50, 150, 2)
  }

  override bergerak(): string {
    return `${super.bergerak()} Relnya tertanam di jalan raya kota.`
  }

  override klakson(): string {
    return 'Ting ting!'
  }
}
