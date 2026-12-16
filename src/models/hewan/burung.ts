import type { ClassMeta } from '../types'
import { Vertebrata } from './vertebrata'

export abstract class Burung extends Vertebrata {
  static readonly meta: ClassMeta = {
    nama: 'Burung',
    abstrak: true,
    deskripsi: 'Vertebrata berkaki dua dan bersayap. Cara bergeraknya bergantung pada field bisaTerbang.',
    fieldBaru: ['bisaTerbang'],
  }

  readonly bisaTerbang: boolean

  constructor(nama: string, bisaTerbang: boolean) {
    super(nama, 2, 'berdarah panas')
    this.bisaTerbang = bisaTerbang
  }

  bergerak(): string {
    return this.bisaTerbang
      ? `${this.nama} terbang dengan mengepakkan sayap.`
      : `${this.nama} berjalan dengan 2 kaki.`
  }
}

/* ───────────────────────── Burung Pemangsa ───────────────────────── */

export abstract class BurungPemangsa extends Burung {
  static readonly meta: ClassMeta = {
    nama: 'Burung Pemangsa',
    abstrak: true,
    deskripsi: 'Burung yang berburu dengan cakar tajam. Semuanya bisa terbang, jadi bisaTerbang diisi tetap.',
    fieldBaru: ['cakarTajam'],
  }

  readonly cakarTajam = true

  constructor(nama: string) {
    super(nama, true)
  }
}

export class Elang extends BurungPemangsa {
  static readonly meta: ClassMeta = {
    nama: 'Elang',
    deskripsi: 'Burung pemangsa yang terbang tinggi di siang hari.',
  }

  constructor() {
    super('Elang')
  }

  bersuara(): string {
    return 'Kiiiik!'
  }
}

export class BurungHantu extends BurungPemangsa {
  static readonly meta: ClassMeta = {
    nama: 'Burung Hantu',
    deskripsi: 'Burung pemangsa malam hari. bergerak() di-override dengan memanggil super.bergerak().',
  }

  constructor() {
    super('Burung Hantu')
  }

  bersuara(): string {
    return 'Uhuu uhuu!'
  }

  override bergerak(): string {
    return `${super.bergerak()} Kepakannya hampir tanpa suara.`
  }
}

/* ───────────────────────── Burung Air ───────────────────────── */

export abstract class BurungAir extends Burung {
  static readonly meta: ClassMeta = {
    nama: 'Burung Air',
    abstrak: true,
    deskripsi: 'Burung yang pandai berenang. Menambahkan method baru berenang().',
    fieldBaru: ['kakiBerselaput'],
  }

  readonly kakiBerselaput = true

  berenang(): string {
    return `${this.nama} mendayung air dengan kakinya yang berselaput.`
  }
}

export class Penguin extends BurungAir {
  static readonly meta: ClassMeta = {
    nama: 'Penguin',
    deskripsi: 'Burung air yang tidak bisa terbang, jadi bergerak() di-override.',
  }

  constructor() {
    super('Penguin', false)
  }

  bersuara(): string {
    return 'Kwaak kwaak!'
  }

  override bergerak(): string {
    return `${this.nama} berjalan tertatih di darat dan berenang lincah di air.`
  }
}

export class Bebek extends BurungAir {
  static readonly meta: ClassMeta = {
    nama: 'Bebek',
    deskripsi: 'Burung air yang bisa terbang. Semua method selain bersuara() diwarisi.',
  }

  constructor() {
    super('Bebek', true)
  }

  bersuara(): string {
    return 'Kwek kwek!'
  }
}
