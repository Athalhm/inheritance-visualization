import type { ClassMeta } from '../types'
import { Kendaraan } from './Kendaraan'

export abstract class KendaraanUdara extends Kendaraan {
  static readonly meta: ClassMeta = {
    nama: 'Kendaraan Udara',
    abstrak: true,
    deskripsi:
      'Kendaraan yang terbang. Menambahkan method abstract baru, lepasLandas(), yang wajib diisi oleh turunannya.',
    fieldBaru: ['ketinggianMaks'],
    methodAbstrak: ['lepasLandas'],
  }

  /** Dalam meter. */
  readonly ketinggianMaks: number

  constructor(nama: string, kecepatanMaks: number, kapasitas: number, ketinggianMaks: number) {
    super(nama, kecepatanMaks, kapasitas)
    this.ketinggianMaks = ketinggianMaks
  }

  abstract lepasLandas(): string

  bergerak(): string {
    return `${this.nama} terbang hingga ketinggian ${this.ketinggianMaks.toLocaleString('id-ID')} m.`
  }
}

export class Pesawat extends KendaraanUdara {
  static readonly meta: ClassMeta = {
    nama: 'Pesawat',
    deskripsi: 'Kendaraan udara bersayap tetap.',
    fieldBaru: ['jumlahMesin'],
  }

  readonly jumlahMesin = 2

  constructor() {
    super('Pesawat', 900, 180, 12000)
  }

  lepasLandas(): string {
    return `${this.nama} berlari kencang di landasan pacu lalu naik ke udara.`
  }
}

export class Helikopter extends KendaraanUdara {
  static readonly meta: ClassMeta = {
    nama: 'Helikopter',
    deskripsi: 'Kendaraan udara berbaling-baling yang bisa naik tegak lurus.',
  }

  constructor() {
    super('Helikopter', 260, 6, 3000)
  }

  lepasLandas(): string {
    return `${this.nama} naik vertikal dengan baling-baling di atasnya.`
  }

  override klakson(): string {
    return 'Wop wop wop! (suara baling-baling)'
  }
}

export class KapalUdara extends KendaraanUdara {
  static readonly meta: ClassMeta = {
    nama: 'Kapal Udara',
    deskripsi: 'Kendaraan udara berbalon besar berisi gas yang lebih ringan dari udara.',
  }

  constructor() {
    super('Kapal Udara', 130, 20, 2000)
  }

  lepasLandas(): string {
    return `${this.nama} melayang naik perlahan karena balon gasnya lebih ringan dari udara.`
  }
}
