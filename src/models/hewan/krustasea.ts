import type { ClassMeta } from '../types'
import { Invertebrata } from './invertebrata'

export abstract class Krustasea extends Invertebrata {
  static readonly meta: ClassMeta = {
    nama: 'Krustasea',
    abstrak: true,
    deskripsi: 'Invertebrata air bercangkang keras (kepiting, udang). Semuanya berkaki 10.',
    fieldBaru: ['bercangkangKeras'],
  }

  readonly bercangkangKeras = true

  constructor(nama: string) {
    super(nama, 10)
  }

  bersuara(): string {
    return `(${this.nama} tidak bersuara)`
  }

  bergerak(): string {
    return `${this.nama} berjalan di dasar air dengan ${this.jumlahKaki} kaki.`
  }
}

export class Kepiting extends Krustasea {
  static readonly meta: ClassMeta = {
    nama: 'Kepiting',
    deskripsi: 'Krustasea yang berjalan menyamping, jadi bergerak() di-override.',
  }

  constructor() {
    super('Kepiting')
  }

  override bergerak(): string {
    return `${this.nama} berjalan menyamping dengan capit terangkat.`
  }
}

export class Udang extends Krustasea {
  static readonly meta: ClassMeta = {
    nama: 'Udang',
    deskripsi: 'Krustasea kecil yang bisa melesat mundur. bergerak() di-override dengan super.',
  }

  constructor() {
    super('Udang')
  }

  override bergerak(): string {
    return `${super.bergerak()} Saat terancam, melesat mundur dengan ekornya.`
  }
}
