import type { ClassMeta } from '../types'
import { Vertebrata } from './vertebrata'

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

/* ───────────────────────── Karnivora ───────────────────────── */

export abstract class Karnivora extends Mamalia {
  static readonly meta: ClassMeta = {
    nama: 'Karnivora',
    abstrak: true,
    deskripsi: 'Mamalia pemakan daging. Menambahkan method abstract baru, berburu(), yang wajib diisi turunannya.',
    fieldBaru: ['makanan'],
    methodAbstrak: ['berburu'],
  }

  readonly makanan = 'daging'

  abstract berburu(): string
}

export class Kucing extends Karnivora {
  static readonly meta: ClassMeta = {
    nama: 'Kucing',
    deskripsi: 'Karnivora darat. Cara bergeraknya diwarisi apa adanya dari Mamalia.',
  }

  constructor() {
    super('Kucing', 4)
  }

  bersuara(): string {
    return 'Meong!'
  }

  berburu(): string {
    return `${this.nama} mengendap-endap lalu menerkam tikus.`
  }
}

export class Anjing extends Karnivora {
  static readonly meta: ClassMeta = {
    nama: 'Anjing',
    deskripsi: 'Karnivora yang setia. Cara bergeraknya diwarisi dari Mamalia, sama seperti Kucing.',
  }

  constructor() {
    super('Anjing', 4)
  }

  bersuara(): string {
    return 'Guk guk!'
  }

  berburu(): string {
    return `${this.nama} mengendus jejak mangsa dengan hidungnya yang tajam.`
  }
}

export class Harimau extends Karnivora {
  static readonly meta: ClassMeta = {
    nama: 'Harimau',
    deskripsi: 'Karnivora besar bergaris. bergerak() milik Mamalia di-override.',
  }

  constructor() {
    super('Harimau', 4)
  }

  bersuara(): string {
    return 'Roaaar!'
  }

  berburu(): string {
    return `${this.nama} bersembunyi di semak lalu mengejar rusa.`
  }

  override bergerak(): string {
    return `${this.nama} berjalan tanpa suara lalu berlari cepat saat menerkam.`
  }
}

/* ───────────────────────── Herbivora ───────────────────────── */

export abstract class Herbivora extends Mamalia {
  static readonly meta: ClassMeta = {
    nama: 'Herbivora',
    abstrak: true,
    deskripsi: 'Mamalia pemakan tumbuhan. Menambahkan method baru makan() yang langsung punya isi.',
    fieldBaru: ['makanan'],
  }

  readonly makanan: string = 'rumput'

  /** Method baru (bukan abstract): turunan boleh memakai apa adanya atau meng-override. */
  makan(): string {
    return `${this.nama} mengunyah ${this.makanan}.`
  }
}

export class Kuda extends Herbivora {
  static readonly meta: ClassMeta = {
    nama: 'Kuda',
    deskripsi: 'Herbivora yang kuat berlari. bergerak() milik Mamalia di-override.',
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

export class Sapi extends Herbivora {
  static readonly meta: ClassMeta = {
    nama: 'Sapi',
    deskripsi: 'Herbivora ternak. Semua method selain bersuara() diwarisi.',
  }

  constructor() {
    super('Sapi', 4)
  }

  bersuara(): string {
    return 'Mooo!'
  }
}

export class Kelinci extends Herbivora {
  static readonly meta: ClassMeta = {
    nama: 'Kelinci',
    deskripsi: 'Herbivora kecil yang melompat. Field makanan diganti dan bergerak() di-override.',
  }

  override readonly makanan = 'wortel'

  constructor() {
    super('Kelinci', 4)
  }

  bersuara(): string {
    return '(kelinci hampir tidak bersuara)'
  }

  override bergerak(): string {
    return `${this.nama} melompat-lompat dengan kaki belakangnya.`
  }
}

/* ───────────────────────── Mamalia Laut ───────────────────────── */

export abstract class MamaliaLaut extends Mamalia {
  static readonly meta: ClassMeta = {
    nama: 'Mamalia Laut',
    abstrak: true,
    deskripsi: 'Mamalia yang hidup di laut. Tidak berjalan, jadi bergerak() milik Mamalia di-override di sini.',
    fieldBaru: ['bernapasDiPermukaan'],
  }

  readonly bernapasDiPermukaan = true

  constructor(nama: string) {
    super(nama, 0)
  }

  override bergerak(): string {
    return `${this.nama} berenang dengan mengibaskan ekornya dan naik ke permukaan untuk bernapas.`
  }
}

export class Paus extends MamaliaLaut {
  static readonly meta: ClassMeta = {
    nama: 'Paus',
    deskripsi: 'Mamalia laut terbesar. Cara bergeraknya diwarisi dari Mamalia Laut.',
  }

  constructor() {
    super('Paus')
  }

  bersuara(): string {
    return 'Uuuuuunggg~ (nyanyian paus)'
  }
}

export class LumbaLumba extends MamaliaLaut {
  static readonly meta: ClassMeta = {
    nama: 'Lumba-lumba',
    deskripsi: 'Mamalia laut yang cerdas dan suka melompat.',
  }

  constructor() {
    super('Lumba-lumba')
  }

  bersuara(): string {
    return 'Ngik ngik! (siulan lumba-lumba)'
  }

  override bergerak(): string {
    return `${super.bergerak()} Sesekali melompat tinggi keluar dari air.`
  }
}
