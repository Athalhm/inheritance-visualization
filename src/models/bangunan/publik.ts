import type { ClassMeta } from '../types'
import { Bangunan } from './Bangunan'

export abstract class Publik extends Bangunan {
  static readonly meta: ClassMeta = {
    nama: 'Publik',
    abstrak: true,
    deskripsi:
      'Bangunan untuk melayani masyarakat. fungsi() masih abstract karena tiap fasilitas umum berbeda.',
    fieldBaru: ['dikelolaPemerintah'],
  }

  readonly dikelolaPemerintah = true
}

export class Sekolah extends Publik {
  static readonly meta: ClassMeta = {
    nama: 'Sekolah',
    deskripsi: 'Bangunan publik untuk belajar dengan jam operasional sendiri.',
    fieldBaru: ['jumlahKelas'],
  }

  readonly jumlahKelas = 18

  constructor() {
    super('Sekolah', 3, 2500)
  }

  fungsi(): string {
    return `Tempat belajar dengan ${this.jumlahKelas} ruang kelas.`
  }

  override jamOperasional(): string {
    return 'Senin–Sabtu 07.00–15.00'
  }
}

export class RumahSakit extends Publik {
  static readonly meta: ClassMeta = {
    nama: 'Rumah Sakit',
    deskripsi: 'Bangunan publik yang melayani pasien. Jam operasional 24 jam diwarisi dari Bangunan.',
    fieldBaru: ['jumlahKamar'],
  }

  readonly jumlahKamar = 150

  constructor() {
    super('Rumah Sakit', 6, 12000)
  }

  fungsi(): string {
    return `Tempat merawat pasien dengan ${this.jumlahKamar} kamar rawat inap.`
  }
}
