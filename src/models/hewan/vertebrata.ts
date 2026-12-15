import type { ClassMeta } from '../types'
import { Hewan, type SuhuTubuh } from './Hewan'

/* ───────────────────────── Vertebrata ───────────────────────── */

export abstract class Vertebrata extends Hewan {
  static readonly meta: ClassMeta = {
    nama: 'Vertebrata',
    abstrak: true,
    deskripsi: 'Hewan bertulang belakang. Menambahkan informasi tulang belakang dan suhu tubuh.',
    fieldBaru: ['punyaTulangBelakang', 'suhuTubuh'],
  }

  readonly punyaTulangBelakang = true
  readonly suhuTubuh: SuhuTubuh

  constructor(nama: string, jumlahKaki: number, suhuTubuh: SuhuTubuh) {
    super(nama, jumlahKaki)
    this.suhuTubuh = suhuTubuh
  }

  /** Override + `super`: memakai info() milik Hewan lalu menambahkan kalimat baru. */
  override info(): string {
    return `${super.info()} Bertulang belakang dan ${this.suhuTubuh}.`
  }
}

/* ───────────────────────── Mamalia ───────────────────────── */

export abstract class Mamalia extends Vertebrata {
  static readonly meta: ClassMeta = {
    nama: 'Mamalia',
    abstrak: true,
    deskripsi: 'Vertebrata berdarah panas yang menyusui anaknya. Sudah punya cara bergerak default: berjalan.',
    fieldBaru: ['menyusui'],
  }

  readonly menyusui = true

  constructor(nama: string, jumlahKaki: number) {
    super(nama, jumlahKaki, 'berdarah panas')
  }

  bergerak(): string {
    return `${this.nama} berjalan dengan ${this.jumlahKaki} kaki.`
  }
}

export class Kucing extends Mamalia {
  static readonly meta: ClassMeta = {
    nama: 'Kucing',
    deskripsi: 'Mamalia darat. Cara bergeraknya diwarisi apa adanya dari Mamalia.',
  }

  constructor() {
    super('Kucing', 4)
  }

  bersuara(): string {
    return 'Meong!'
  }
}

export class Paus extends Mamalia {
  static readonly meta: ClassMeta = {
    nama: 'Paus',
    deskripsi: 'Mamalia laut. Tidak berjalan, jadi bergerak() milik Mamalia di-override.',
  }

  constructor() {
    super('Paus', 0)
  }

  bersuara(): string {
    return 'Uuuuuunggg~ (nyanyian paus)'
  }

  override bergerak(): string {
    return `${this.nama} berenang dengan mengibaskan ekornya.`
  }
}

export class Kuda extends Mamalia {
  static readonly meta: ClassMeta = {
    nama: 'Kuda',
    deskripsi: 'Mamalia darat yang kuat berlari. bergerak() milik Mamalia di-override.',
  }

  constructor() {
    super('Kuda', 4)
  }

  bersuara(): string {
    return 'Hiiiieeeh!'
  }

  override bergerak(): string {
    return `${this.nama} berlari kencang (gallop) dengan ${this.jumlahKaki} kaki.`
  }
}

export class Anjing extends Mamalia {
  static readonly meta: ClassMeta = {
    nama: 'Anjing',
    deskripsi: 'Mamalia darat yang setia. Cara bergeraknya diwarisi dari Mamalia, sama seperti Kucing.',
  }

  constructor() {
    super('Anjing', 4)
  }

  bersuara(): string {
    return 'Guk guk!'
  }
}

/* ───────────────────────── Burung ───────────────────────── */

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

export class Elang extends Burung {
  static readonly meta: ClassMeta = {
    nama: 'Elang',
    deskripsi: 'Burung pemangsa yang bisa terbang.',
  }

  constructor() {
    super('Elang', true)
  }

  bersuara(): string {
    return 'Kiiiik!'
  }
}

export class Penguin extends Burung {
  static readonly meta: ClassMeta = {
    nama: 'Penguin',
    deskripsi: 'Burung yang tidak bisa terbang, jadi bergerak() di-override.',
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

/* ───────────────────────── Reptil ───────────────────────── */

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

export class Ular extends Reptil {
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

export class KuraKura extends Reptil {
  static readonly meta: ClassMeta = {
    nama: 'Kura-kura',
    deskripsi: 'Reptil bercangkang. Class konkret juga boleh menambah field baru.',
    fieldBaru: ['punyaCangkang'],
  }

  readonly punyaCangkang = true

  constructor() {
    super('Kura-kura', 4)
  }

  bersuara(): string {
    return 'Hsss... (desis pelan)'
  }
}

/* ───────────────────────── Ikan ───────────────────────── */

export abstract class Ikan extends Vertebrata {
  static readonly meta: ClassMeta = {
    nama: 'Ikan',
    abstrak: true,
    deskripsi: 'Vertebrata berdarah dingin yang hidup di air dan bernapas dengan insang.',
    fieldBaru: ['jenisAir'],
  }

  readonly jenisAir: 'air tawar' | 'air laut'

  constructor(nama: string, jenisAir: 'air tawar' | 'air laut') {
    super(nama, 0, 'berdarah dingin')
    this.jenisAir = jenisAir
  }

  bergerak(): string {
    return `${this.nama} berenang dengan sirip di ${this.jenisAir}.`
  }
}

export class Hiu extends Ikan {
  static readonly meta: ClassMeta = {
    nama: 'Hiu',
    deskripsi: 'Ikan pemangsa di laut.',
  }

  constructor() {
    super('Hiu', 'air laut')
  }

  bersuara(): string {
    return '(hiu tidak bersuara)'
  }
}

export class IkanMas extends Ikan {
  static readonly meta: ClassMeta = {
    nama: 'Ikan Mas',
    deskripsi: 'Ikan air tawar yang sering dipelihara.',
  }

  constructor() {
    super('Ikan Mas', 'air tawar')
  }

  bersuara(): string {
    return 'Blub blub...'
  }
}

/* ───────────────────────── Amfibi ───────────────────────── */

export abstract class Amfibi extends Vertebrata {
  static readonly meta: ClassMeta = {
    nama: 'Amfibi',
    abstrak: true,
    deskripsi: 'Vertebrata berdarah dingin yang hidup di dua alam: air dan darat.',
    fieldBaru: ['hidupDuaAlam'],
  }

  readonly hidupDuaAlam = true

  constructor(nama: string, jumlahKaki: number) {
    super(nama, jumlahKaki, 'berdarah dingin')
  }

  bergerak(): string {
    return `${this.nama} melompat di darat dan berenang di air.`
  }
}

export class Katak extends Amfibi {
  static readonly meta: ClassMeta = {
    nama: 'Katak',
    deskripsi: 'Amfibi yang pandai melompat.',
  }

  constructor() {
    super('Katak', 4)
  }

  bersuara(): string {
    return 'Kwak kwak!'
  }
}
