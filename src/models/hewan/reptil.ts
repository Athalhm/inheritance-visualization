import type { ClassMeta } from '../types'
import { Vertebrata } from './vertebrata'

export abstract class Reptil extends Vertebrata {
  static readonly meta: ClassMeta = {
    nama: 'Reptil',
    abstrak: true,
    deskripsi: 'Vertebrata berdarah dingin dengan kulit bersisik.',
    fieldBaru: ['bersisik'],
  }

  readonly bersisik = true

  constructor(nama: string, jumlahKaki: number) {
    super(nama, jumlahKaki, 'berdarah dingin')
  }

  bergerak(): string {
    return `${this.nama} merayap dengan ${this.jumlahKaki} kaki.`
  }
}

/* ───────────────────────── Reptil Bersisik Lentur ───────────────────────── */

export abstract class Squamata extends Reptil {
  static readonly meta: ClassMeta = {
    nama: 'Bersisik Lentur',
    abstrak: true,
    deskripsi: 'Reptil (ordo Squamata) yang berganti kulit secara berkala. Menambahkan method baru bergantiKulit().',
  }

  bergantiKulit(): string {
    return `${this.nama} melepas kulit lamanya yang sudah sempit.`
  }
}

export class Ular extends Squamata {
  static readonly meta: ClassMeta = {
    nama: 'Ular',
    deskripsi: 'Reptil tanpa kaki, jadi bergerak() di-override.',
  }

  constructor() {
    super('Ular', 0)
  }

  bersuara(): string {
    return 'Ssssss!'
  }

  override bergerak(): string {
    return `${this.nama} bergerak meliuk-liuk tanpa kaki.`
  }
}

export class Kadal extends Squamata {
  static readonly meta: ClassMeta = {
    nama: 'Kadal',
    deskripsi: 'Reptil berkaki empat. Cara bergeraknya diwarisi dari Reptil.',
  }

  constructor() {
    super('Kadal', 4)
  }

  bersuara(): string {
    return '(kadal jarang bersuara)'
  }
}

/* ───────────────────────── Reptil Bertempurung ───────────────────────── */

export abstract class Testudines extends Reptil {
  static readonly meta: ClassMeta = {
    nama: 'Bertempurung',
    abstrak: true,
    deskripsi: 'Reptil (ordo Testudines) yang tubuhnya dilindungi tempurung keras. bergerak() di-override: semuanya lambat di darat.',
    fieldBaru: ['punyaTempurung'],
  }

  readonly punyaTempurung = true

  constructor(nama: string) {
    super(nama, 4)
  }

  override bergerak(): string {
    return `${this.nama} berjalan pelan sambil membawa tempurungnya.`
  }
}

export class KuraKura extends Testudines {
  static readonly meta: ClassMeta = {
    nama: 'Kura-kura',
    deskripsi: 'Reptil bertempurung yang hidup di darat. Semua method selain bersuara() diwarisi.',
  }

  constructor() {
    super('Kura-kura')
  }

  bersuara(): string {
    return 'Hsss... (desis pelan)'
  }
}

export class Penyu extends Testudines {
  static readonly meta: ClassMeta = {
    nama: 'Penyu',
    deskripsi: 'Reptil bertempurung yang hidup di laut, jadi bergerak() di-override lagi.',
  }

  constructor() {
    super('Penyu')
  }

  bersuara(): string {
    return '(penyu tidak bersuara)'
  }

  override bergerak(): string {
    return `${this.nama} berenang jauh dengan sirip depannya.`
  }
}
