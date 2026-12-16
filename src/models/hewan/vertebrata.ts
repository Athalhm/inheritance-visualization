import type { ClassMeta } from '../types'
import { Hewan, type SuhuTubuh } from './Hewan'

/** Hewan bertulang belakang. Turunannya ada di mamalia.ts, burung.ts, reptil.ts, ikan.ts, amfibi.ts. */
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
