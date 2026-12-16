import type { ClassMeta } from '../types'
import { Hewan } from './Hewan'

/** Hewan tanpa tulang belakang. Turunannya ada di serangga.ts, moluska.ts, arachnida.ts, krustasea.ts. */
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
