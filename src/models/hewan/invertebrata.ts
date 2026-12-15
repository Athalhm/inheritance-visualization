import type { ClassMeta } from '../types'
import { Hewan } from './Hewan'

/* ───────────────────────── Invertebrata ───────────────────────── */

export abstract class Invertebrata extends Hewan {
  static readonly meta: ClassMeta = {
    nama: 'Invertebrata',
    abstrak: true,
    deskripsi: 'Hewan tanpa tulang belakang.',
    fieldBaru: ['punyaTulangBelakang'],
  }

  readonly punyaTulangBelakang = false

  /** Override + `super`, sama seperti Vertebrata tetapi dengan kalimat berbeda. */
  override info(): string {
    return `${super.info()} Tidak bertulang belakang.`
  }
}

/* ───────────────────────── Serangga ───────────────────────── */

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

export class Semut extends Serangga {
  static readonly meta: ClassMeta = {
    nama: 'Semut',
    deskripsi: 'Serangga pekerja yang tidak bisa terbang.',
  }

  constructor() {
    super('Semut', false)
  }

  bersuara(): string {
    return '(semut berkomunikasi lewat feromon, bukan suara)'
  }
}

export class Lebah extends Serangga {
  static readonly meta: ClassMeta = {
    nama: 'Lebah',
    deskripsi: 'Serangga penghasil madu yang bisa terbang.',
  }

  constructor() {
    super('Lebah', true)
  }

  bersuara(): string {
    return 'Bzzzzz!'
  }
}

/* ───────────────────────── Moluska ───────────────────────── */

export abstract class Moluska extends Invertebrata {
  static readonly meta: ClassMeta = {
    nama: 'Moluska',
    abstrak: true,
    deskripsi:
      'Invertebrata bertubuh lunak. Caranya bergerak terlalu beragam, jadi bergerak() tetap abstract di sini dan diserahkan ke turunannya.',
    fieldBaru: ['bertubuhLunak'],
  }

  readonly bertubuhLunak = true

  bersuara(): string {
    return `(${this.nama} tidak bersuara)`
  }
}

export class Siput extends Moluska {
  static readonly meta: ClassMeta = {
    nama: 'Siput',
    deskripsi: 'Moluska bercangkang yang bergerak lambat.',
    fieldBaru: ['punyaCangkang'],
  }

  readonly punyaCangkang = true

  constructor() {
    super('Siput', 0)
  }

  bergerak(): string {
    return `${this.nama} merayap pelan di atas lendirnya.`
  }
}

export class Gurita extends Moluska {
  static readonly meta: ClassMeta = {
    nama: 'Gurita',
    deskripsi: 'Moluska laut dengan 8 lengan.',
  }

  constructor() {
    super('Gurita', 8)
  }

  bergerak(): string {
    return `${this.nama} melesat dengan menyemprotkan air.`
  }
}

/* ───────────────────────── Arachnida ───────────────────────── */

export abstract class Arachnida extends Invertebrata {
  static readonly meta: ClassMeta = {
    nama: 'Arachnida',
    abstrak: true,
    deskripsi: 'Invertebrata berkaki 8, misalnya laba-laba dan kalajengking.',
    fieldBaru: ['bisaMembuatJaring'],
  }

  readonly bisaMembuatJaring: boolean

  constructor(nama: string, bisaMembuatJaring: boolean) {
    super(nama, 8)
    this.bisaMembuatJaring = bisaMembuatJaring
  }

  bergerak(): string {
    return `${this.nama} berjalan dengan 8 kaki.`
  }
}

export class LabaLaba extends Arachnida {
  static readonly meta: ClassMeta = {
    nama: 'Laba-laba',
    deskripsi: 'Arachnida yang membuat jaring untuk menangkap mangsa.',
  }

  constructor() {
    super('Laba-laba', true)
  }

  bersuara(): string {
    return '(laba-laba tidak bersuara)'
  }
}
