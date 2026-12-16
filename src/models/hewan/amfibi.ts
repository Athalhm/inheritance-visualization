import type { ClassMeta } from '../types'
import { Vertebrata } from './vertebrata'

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

/* ───────────────────────── Amfibi Tak Berekor ───────────────────────── */

export abstract class Anura extends Amfibi {
  static readonly meta: ClassMeta = {
    nama: 'Amfibi Tak Berekor',
    abstrak: true,
    deskripsi: 'Amfibi (ordo Anura) yang ekornya hilang saat dewasa. Semuanya berkaki 4.',
    fieldBaru: ['berekor'],
  }

  readonly berekor = false

  constructor(nama: string) {
    super(nama, 4)
  }
}

export class Katak extends Anura {
  static readonly meta: ClassMeta = {
    nama: 'Katak',
    deskripsi: 'Amfibi yang pandai melompat.',
  }

  constructor() {
    super('Katak')
  }

  bersuara(): string {
    return 'Kwak kwak!'
  }
}

/* ───────────────────────── Amfibi Berekor ───────────────────────── */

export abstract class Caudata extends Amfibi {
  static readonly meta: ClassMeta = {
    nama: 'Amfibi Berekor',
    abstrak: true,
    deskripsi: 'Amfibi (ordo Caudata) yang tetap berekor saat dewasa. Tidak melompat, jadi bergerak() di-override.',
    fieldBaru: ['berekor'],
  }

  readonly berekor = true

  override bergerak(): string {
    return `${this.nama} merayap di darat dan berenang dengan mengibaskan ekornya.`
  }
}

export class Salamander extends Caudata {
  static readonly meta: ClassMeta = {
    nama: 'Salamander',
    deskripsi: 'Amfibi berekor yang mirip kadal tetapi berkulit licin.',
  }

  constructor() {
    super('Salamander', 4)
  }

  bersuara(): string {
    return '(salamander tidak bersuara)'
  }
}
