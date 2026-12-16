import type { ClassMeta } from '../types'
import { Invertebrata } from './invertebrata'

export abstract class Serangga extends Invertebrata {
  static readonly meta: ClassMeta = {
    nama: 'Serangga',
    abstrak: true,
    deskripsi: 'Invertebrata yang selalu berkaki 6, jadi jumlahKaki tidak perlu diisi oleh turunannya.',
    fieldBaru: ['bisaTerbang'],
  }

  readonly bisaTerbang: boolean

  constructor(nama: string, bisaTerbang: boolean) {
    super(nama, 6)
    this.bisaTerbang = bisaTerbang
  }

  bergerak(): string {
    return this.bisaTerbang
      ? `${this.nama} terbang dengan sayap tipisnya.`
      : `${this.nama} berjalan dengan 6 kaki.`
  }
}

/* ───────────────────────── Serangga Bersayap ───────────────────────── */

export abstract class SeranggaBersayap extends Serangga {
  static readonly meta: ClassMeta = {
    nama: 'Serangga Bersayap',
    abstrak: true,
    deskripsi: 'Serangga yang bisa terbang. bisaTerbang diisi tetap true, dan ada field baru jumlahSayap.',
    fieldBaru: ['jumlahSayap'],
  }

  readonly jumlahSayap = 4

  constructor(nama: string) {
    super(nama, true)
  }
}

export class Lebah extends SeranggaBersayap {
  static readonly meta: ClassMeta = {
    nama: 'Lebah',
    deskripsi: 'Serangga penghasil madu yang bisa terbang.',
  }

  constructor() {
    super('Lebah')
  }

  bersuara(): string {
    return 'Bzzzzz!'
  }
}

export class KupuKupu extends SeranggaBersayap {
  static readonly meta: ClassMeta = {
    nama: 'Kupu-kupu',
    deskripsi: 'Serangga bersayap lebar dan berwarna. bergerak() di-override.',
  }

  constructor() {
    super('Kupu-kupu')
  }

  bersuara(): string {
    return '(kupu-kupu tidak bersuara)'
  }

  override bergerak(): string {
    return `${this.nama} terbang melayang dari bunga ke bunga.`
  }
}

/* ───────────────────────── Serangga Tak Bersayap ───────────────────────── */

export abstract class SeranggaTakBersayap extends Serangga {
  static readonly meta: ClassMeta = {
    nama: 'Serangga Tak Bersayap',
    abstrak: true,
    deskripsi: 'Serangga yang tidak bisa terbang. bisaTerbang diisi tetap false.',
  }

  constructor(nama: string) {
    super(nama, false)
  }
}

export class Semut extends SeranggaTakBersayap {
  static readonly meta: ClassMeta = {
    nama: 'Semut',
    deskripsi: 'Serangga pekerja yang tidak bisa terbang.',
  }

  constructor() {
    super('Semut')
  }

  bersuara(): string {
    return '(semut berkomunikasi lewat feromon, bukan suara)'
  }
}

export class Kutu extends SeranggaTakBersayap {
  static readonly meta: ClassMeta = {
    nama: 'Kutu',
    deskripsi: 'Serangga kecil yang pandai melompat. bergerak() di-override.',
  }

  constructor() {
    super('Kutu')
  }

  bersuara(): string {
    return '(kutu tidak bersuara)'
  }

  override bergerak(): string {
    return `${this.nama} melompat sangat jauh dibanding ukuran tubuhnya.`
  }
}
