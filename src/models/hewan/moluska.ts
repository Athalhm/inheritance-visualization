import type { ClassMeta } from '../types'
import { Invertebrata } from './invertebrata'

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

/* ───────────────────────── Gastropoda ───────────────────────── */

export abstract class Gastropoda extends Moluska {
  static readonly meta: ClassMeta = {
    nama: 'Gastropoda',
    abstrak: true,
    deskripsi: 'Moluska yang berjalan dengan perutnya (bangsa siput). Mengisi bergerak() yang masih abstract.',
    fieldBaru: ['punyaCangkang'],
  }

  readonly punyaCangkang = true

  constructor(nama: string) {
    super(nama, 0)
  }

  bergerak(): string {
    return `${this.nama} merayap pelan di atas lendirnya.`
  }
}

export class Siput extends Gastropoda {
  static readonly meta: ClassMeta = {
    nama: 'Siput',
    deskripsi: 'Gastropoda yang hidup di air. Semua method diwarisi.',
  }

  constructor() {
    super('Siput')
  }
}

export class Bekicot extends Gastropoda {
  static readonly meta: ClassMeta = {
    nama: 'Bekicot',
    deskripsi: 'Gastropoda darat bercangkang besar. bergerak() di-override dengan memanggil super.bergerak().',
  }

  constructor() {
    super('Bekicot')
  }

  override bergerak(): string {
    return `${super.bergerak()} Lebih suka keluar saat udara lembap.`
  }
}

/* ───────────────────────── Cephalopoda ───────────────────────── */

export abstract class Cephalopoda extends Moluska {
  static readonly meta: ClassMeta = {
    nama: 'Cephalopoda',
    abstrak: true,
    deskripsi: 'Moluska laut berlengan banyak yang bisa menyemprotkan tinta. Menambahkan method baru menyemprotTinta().',
    fieldBaru: ['bisaMenyemprotTinta'],
  }

  readonly bisaMenyemprotTinta = true

  menyemprotTinta(): string {
    return `${this.nama} menyemprotkan tinta hitam untuk kabur dari pemangsa.`
  }

  bergerak(): string {
    return `${this.nama} melesat dengan menyemprotkan air.`
  }
}

export class Gurita extends Cephalopoda {
  static readonly meta: ClassMeta = {
    nama: 'Gurita',
    deskripsi: 'Cephalopoda dengan 8 lengan.',
  }

  constructor() {
    super('Gurita', 8)
  }
}

export class CumiCumi extends Cephalopoda {
  static readonly meta: ClassMeta = {
    nama: 'Cumi-cumi',
    deskripsi: 'Cephalopoda dengan 10 lengan dan tubuh memanjang.',
  }

  constructor() {
    super('Cumi-cumi', 10)
  }
}
