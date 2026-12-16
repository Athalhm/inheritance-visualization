import type { ClassMeta } from '../types'
import { Bangunan } from './Bangunan'

/**
 * Cabang ini sengaja tanpa tingkat perantara: kedalaman pohon tidak harus sama di setiap cabang.
 */
export abstract class Industri extends Bangunan {
  static readonly meta: ClassMeta = {
    nama: 'Industri',
    abstrak: true,
    deskripsi: 'Bangunan untuk produksi dan penyimpanan barang. Jam operasionalnya di-override menjadi 3 shift.',
    fieldBaru: ['jumlahPekerja'],
  }

  readonly jumlahPekerja: number

  constructor(nama: string, jumlahLantai: number, luas: number, jumlahPekerja: number) {
    super(nama, jumlahLantai, luas)
    this.jumlahPekerja = jumlahPekerja
  }

  override jamOperasional(): string {
    return 'Beroperasi 24 jam dalam 3 shift'
  }
}

export class Pabrik extends Industri {
  static readonly meta: ClassMeta = {
    nama: 'Pabrik',
    deskripsi: 'Bangunan industri tempat mesin mengolah bahan menjadi barang jadi.',
    fieldBaru: ['produk'],
  }

  readonly produk = 'sepatu'

  constructor() {
    super('Pabrik', 2, 15000, 500)
  }

  fungsi(): string {
    return `${this.jumlahPekerja} pekerja memproduksi ${this.produk}.`
  }
}

export class Gudang extends Industri {
  static readonly meta: ClassMeta = {
    nama: 'Gudang',
    deskripsi: 'Bangunan industri untuk menyimpan barang. Jam operasional di-override lagi.',
    fieldBaru: ['kapasitasTon'],
  }

  /** Dalam ton. */
  readonly kapasitasTon = 2000

  constructor() {
    super('Gudang', 1, 8000, 30)
  }

  fungsi(): string {
    return `Tempat menyimpan hingga ${this.kapasitasTon.toLocaleString('id-ID')} ton barang.`
  }

  override jamOperasional(): string {
    return 'Senin–Sabtu 06.00–18.00'
  }
}
