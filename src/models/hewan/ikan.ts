import type { ClassMeta } from '../types'
import { Vertebrata } from './vertebrata'

export type JenisAir = 'air tawar' | 'air laut'

export abstract class Ikan extends Vertebrata {
  static readonly meta: ClassMeta = {
    nama: 'Ikan',
    abstrak: true,
    deskripsi: 'Vertebrata berdarah dingin yang hidup di air dan bernapas dengan insang.',
    fieldBaru: ['jenisAir'],
  }

  readonly jenisAir: JenisAir

  constructor(nama: string, jenisAir: JenisAir) {
    super(nama, 0, 'berdarah dingin')
    this.jenisAir = jenisAir
  }

  bergerak(): string {
    return `${this.nama} berenang dengan sirip di ${this.jenisAir}.`
  }
}

/* ───────────────────────── Ikan Laut ───────────────────────── */

export abstract class IkanLaut extends Ikan {
  static readonly meta: ClassMeta = {
    nama: 'Ikan Laut',
    abstrak: true,
    deskripsi: 'Ikan yang hidup di laut. jenisAir diisi tetap "air laut", jadi turunannya cukup memberi nama.',
  }

  constructor(nama: string) {
    super(nama, 'air laut')
  }
}

export class Hiu extends IkanLaut {
  static readonly meta: ClassMeta = {
    nama: 'Hiu',
    deskripsi: 'Ikan pemangsa di laut.',
  }

  constructor() {
    super('Hiu')
  }

  bersuara(): string {
    return '(hiu tidak bersuara)'
  }
}

export class IkanBadut extends IkanLaut {
  static readonly meta: ClassMeta = {
    nama: 'Ikan Badut',
    deskripsi: 'Ikan laut kecil berwarna oranye yang tinggal di anemon.',
    fieldBaru: ['tinggalDiAnemon'],
  }

  readonly tinggalDiAnemon = true

  constructor() {
    super('Ikan Badut')
  }

  bersuara(): string {
    return '(ikan badut berbunyi klik pelan)'
  }
}

/* ───────────────────────── Ikan Air Tawar ───────────────────────── */

export abstract class IkanAirTawar extends Ikan {
  static readonly meta: ClassMeta = {
    nama: 'Ikan Air Tawar',
    abstrak: true,
    deskripsi: 'Ikan yang hidup di sungai, danau, atau kolam. jenisAir diisi tetap "air tawar".',
  }

  constructor(nama: string) {
    super(nama, 'air tawar')
  }
}

export class IkanMas extends IkanAirTawar {
  static readonly meta: ClassMeta = {
    nama: 'Ikan Mas',
    deskripsi: 'Ikan air tawar yang sering dipelihara.',
  }

  constructor() {
    super('Ikan Mas')
  }

  bersuara(): string {
    return 'Blub blub...'
  }
}

export class Lele extends IkanAirTawar {
  static readonly meta: ClassMeta = {
    nama: 'Lele',
    deskripsi: 'Ikan air tawar berkumis yang suka di dasar kolam. bergerak() di-override.',
    fieldBaru: ['berkumis'],
  }

  readonly berkumis = true

  constructor() {
    super('Lele')
  }

  bersuara(): string {
    return '(lele tidak bersuara)'
  }

  override bergerak(): string {
    return `${this.nama} berenang di dasar kolam sambil meraba dengan kumisnya.`
  }
}
