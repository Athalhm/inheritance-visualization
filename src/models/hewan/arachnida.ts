import type { ClassMeta } from '../types'
import { Invertebrata } from './invertebrata'

/**
 * Cabang ini sengaja tanpa tingkat perantara: kedalaman pohon tidak harus sama di setiap cabang.
 */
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

export class Kalajengking extends Arachnida {
  static readonly meta: ClassMeta = {
    nama: 'Kalajengking',
    deskripsi: 'Arachnida bercapit dengan ekor beracun. Tidak membuat jaring.',
    fieldBaru: ['ekorBeracun'],
  }

  readonly ekorBeracun = true

  constructor() {
    super('Kalajengking', false)
  }

  bersuara(): string {
    return '(kalajengking menggesekkan capitnya: krsk krsk)'
  }
}
