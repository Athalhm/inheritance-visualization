import type { ClassMeta } from '../types'
import { Bangunan } from './Bangunan'

export abstract class Komersial extends Bangunan {
  static readonly meta: ClassMeta = {
    nama: 'Komersial',
    abstrak: true,
    deskripsi: 'Bangunan untuk kegiatan usaha. Jam operasionalnya tidak 24 jam, jadi di-override.',
    fieldBaru: ['jenisUsaha'],
  }

  readonly jenisUsaha: string

  constructor(nama: string, jumlahLantai: number, luas: number, jenisUsaha: string) {
    super(nama, jumlahLantai, luas)
    this.jenisUsaha = jenisUsaha
  }

  fungsi(): string {
    return `Tempat usaha di bidang ${this.jenisUsaha}.`
  }

  override jamOperasional(): string {
    return 'Setiap hari 08.00–21.00'
  }
}

/* ───────────────────────── Perdagangan ───────────────────────── */

export abstract class Perdagangan extends Komersial {
  static readonly meta: ClassMeta = {
    nama: 'Perdagangan',
    abstrak: true,
    deskripsi: 'Bangunan komersial untuk jual beli barang. Menambahkan method baru berjualan().',
    fieldBaru: ['jumlahPenjual'],
  }

  readonly jumlahPenjual: number

  constructor(nama: string, jumlahLantai: number, luas: number, jenisUsaha: string, jumlahPenjual: number) {
    super(nama, jumlahLantai, luas, jenisUsaha)
    this.jumlahPenjual = jumlahPenjual
  }

  berjualan(): string {
    return `${this.jumlahPenjual} penjual menawarkan barang di ${this.nama}.`
  }
}

export class Toko extends Perdagangan {
  static readonly meta: ClassMeta = {
    nama: 'Toko',
    deskripsi: 'Bangunan perdagangan kecil. Semua method diwarisi.',
  }

  constructor() {
    super('Toko', 1, 60, 'perdagangan eceran', 1)
  }
}

export class Mal extends Perdagangan {
  static readonly meta: ClassMeta = {
    nama: 'Mal',
    deskripsi: 'Pusat perbelanjaan besar dengan banyak toko di dalamnya. Jam operasional di-override.',
    fieldBaru: ['punyaBioskop'],
  }

  readonly punyaBioskop = true

  constructor() {
    super('Mal', 5, 60000, 'pusat perbelanjaan', 250)
  }

  override jamOperasional(): string {
    return 'Setiap hari 10.00–22.00'
  }
}

export class Pasar extends Perdagangan {
  static readonly meta: ClassMeta = {
    nama: 'Pasar',
    deskripsi: 'Tempat jual beli tradisional yang buka sejak subuh. Jam operasional dan berjualan() di-override.',
  }

  constructor() {
    super('Pasar', 1, 5000, 'perdagangan tradisional', 300)
  }

  override jamOperasional(): string {
    return 'Setiap hari 04.00–12.00'
  }

  override berjualan(): string {
    return `${super.berjualan()} Pembeli bisa menawar harga.`
  }
}

/* ───────────────────────── Jasa ───────────────────────── */

export abstract class Jasa extends Komersial {
  static readonly meta: ClassMeta = {
    nama: 'Jasa',
    abstrak: true,
    deskripsi: 'Bangunan komersial yang menjual layanan, bukan barang. Menambahkan method abstract melayani().',
    methodAbstrak: ['melayani'],
  }

  abstract melayani(): string
}

export class Kantor extends Jasa {
  static readonly meta: ClassMeta = {
    nama: 'Kantor',
    deskripsi: 'Bangunan jasa untuk bekerja dengan jam kerja sendiri.',
    fieldBaru: ['jumlahRuangRapat'],
  }

  readonly jumlahRuangRapat = 8

  constructor() {
    super('Kantor', 10, 3000, 'perkantoran')
  }

  melayani(): string {
    return `Karyawan ${this.nama} melayani klien di ${this.jumlahRuangRapat} ruang rapat.`
  }

  override jamOperasional(): string {
    return 'Senin–Jumat 08.00–17.00'
  }
}

export class Hotel extends Jasa {
  static readonly meta: ClassMeta = {
    nama: 'Hotel',
    deskripsi: 'Bangunan jasa penginapan. Buka 24 jam, jadi jamOperasional() di-override kembali.',
    fieldBaru: ['jumlahKamar'],
  }

  readonly jumlahKamar = 120

  constructor() {
    super('Hotel', 12, 9000, 'penginapan')
  }

  melayani(): string {
    return `${this.nama} menyediakan ${this.jumlahKamar} kamar untuk tamu.`
  }

  override jamOperasional(): string {
    return 'Buka 24 jam'
  }
}

export class Bank extends Jasa {
  static readonly meta: ClassMeta = {
    nama: 'Bank',
    deskripsi: 'Bangunan jasa keuangan dengan jam layanan terbatas.',
    fieldBaru: ['punyaBrankas'],
  }

  readonly punyaBrankas = true

  constructor() {
    super('Bank', 3, 1200, 'keuangan')
  }

  melayani(): string {
    return `Teller ${this.nama} melayani setoran dan penarikan uang.`
  }

  override jamOperasional(): string {
    return 'Senin–Jumat 08.00–15.00'
  }
}
