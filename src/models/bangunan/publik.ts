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

/* ───────────────────────── Pendidikan ───────────────────────── */

export abstract class Pendidikan extends Publik {
  static readonly meta: ClassMeta = {
    nama: 'Pendidikan',
    abstrak: true,
    deskripsi: 'Bangunan publik untuk belajar. Jam operasionalnya di-override menjadi jam sekolah.',
    fieldBaru: ['jenjang'],
  }

  readonly jenjang: string

  constructor(nama: string, jumlahLantai: number, luas: number, jenjang: string) {
    super(nama, jumlahLantai, luas)
    this.jenjang = jenjang
  }

  override jamOperasional(): string {
    return 'Senin–Sabtu 07.00–15.00'
  }
}

export class Sekolah extends Pendidikan {
  static readonly meta: ClassMeta = {
    nama: 'Sekolah',
    deskripsi: 'Bangunan pendidikan dasar sampai menengah. Jam operasionalnya diwarisi dari Pendidikan.',
    fieldBaru: ['jumlahKelas'],
  }

  readonly jumlahKelas = 18

  constructor() {
    super('Sekolah', 3, 2500, 'SD–SMA')
  }

  fungsi(): string {
    return `Tempat belajar ${this.jenjang} dengan ${this.jumlahKelas} ruang kelas.`
  }
}

export class Universitas extends Pendidikan {
  static readonly meta: ClassMeta = {
    nama: 'Universitas',
    deskripsi: 'Bangunan pendidikan tinggi. Jam operasional di-override karena ada kelas malam.',
    fieldBaru: ['jumlahFakultas'],
  }

  readonly jumlahFakultas = 12

  constructor() {
    super('Universitas', 8, 50000, 'perguruan tinggi')
  }

  fungsi(): string {
    return `Tempat kuliah ${this.jenjang} dengan ${this.jumlahFakultas} fakultas.`
  }

  override jamOperasional(): string {
    return 'Senin–Sabtu 07.00–21.00'
  }
}

export class Perpustakaan extends Pendidikan {
  static readonly meta: ClassMeta = {
    nama: 'Perpustakaan',
    deskripsi: 'Bangunan pendidikan untuk membaca dan meminjam buku.',
    fieldBaru: ['jumlahBuku'],
  }

  readonly jumlahBuku = 50000

  constructor() {
    super('Perpustakaan', 2, 1500, 'umum')
  }

  fungsi(): string {
    return `Tempat membaca dan meminjam ${this.jumlahBuku.toLocaleString('id-ID')} buku.`
  }
}

/* ───────────────────────── Kesehatan ───────────────────────── */

export abstract class Kesehatan extends Publik {
  static readonly meta: ClassMeta = {
    nama: 'Kesehatan',
    abstrak: true,
    deskripsi: 'Bangunan publik untuk merawat orang sakit. Menambahkan method baru periksaPasien().',
    fieldBaru: ['jumlahDokter'],
  }

  readonly jumlahDokter: number

  constructor(nama: string, jumlahLantai: number, luas: number, jumlahDokter: number) {
    super(nama, jumlahLantai, luas)
    this.jumlahDokter = jumlahDokter
  }

  periksaPasien(): string {
    return `${this.jumlahDokter} dokter di ${this.nama} memeriksa pasien bergantian.`
  }
}

export class RumahSakit extends Kesehatan {
  static readonly meta: ClassMeta = {
    nama: 'Rumah Sakit',
    deskripsi: 'Bangunan kesehatan yang melayani pasien. Jam operasional 24 jam diwarisi dari Bangunan.',
    fieldBaru: ['jumlahKamar'],
  }

  readonly jumlahKamar = 150

  constructor() {
    super('Rumah Sakit', 6, 12000, 80)
  }

  fungsi(): string {
    return `Tempat merawat pasien dengan ${this.jumlahKamar} kamar rawat inap.`
  }
}

export class Puskesmas extends Kesehatan {
  static readonly meta: ClassMeta = {
    nama: 'Puskesmas',
    deskripsi: 'Bangunan kesehatan tingkat kecamatan dengan jam layanan terbatas.',
  }

  constructor() {
    super('Puskesmas', 2, 800, 5)
  }

  fungsi(): string {
    return 'Tempat pemeriksaan kesehatan dasar dan imunisasi warga.'
  }

  override jamOperasional(): string {
    return 'Senin–Sabtu 07.30–14.00'
  }
}

/* ───────────────────────── Transportasi ───────────────────────── */

export abstract class Transportasi extends Publik {
  static readonly meta: ClassMeta = {
    nama: 'Transportasi',
    abstrak: true,
    deskripsi: 'Bangunan publik tempat naik-turun penumpang. fungsi() sudah diisi memakai field moda.',
    fieldBaru: ['moda'],
  }

  readonly moda: string

  constructor(nama: string, jumlahLantai: number, luas: number, moda: string) {
    super(nama, jumlahLantai, luas)
    this.moda = moda
  }

  fungsi(): string {
    return `Tempat penumpang naik dan turun ${this.moda}.`
  }
}

export class Stasiun extends Transportasi {
  static readonly meta: ClassMeta = {
    nama: 'Stasiun',
    deskripsi: 'Bangunan transportasi untuk kereta. Semua method diwarisi.',
  }

  constructor() {
    super('Stasiun', 2, 6000, 'kereta')
  }
}

export class Bandara extends Transportasi {
  static readonly meta: ClassMeta = {
    nama: 'Bandara',
    deskripsi: 'Bangunan transportasi untuk pesawat. fungsi() di-override dengan memanggil super.fungsi().',
    fieldBaru: ['jumlahLandasan'],
  }

  readonly jumlahLandasan = 2

  constructor() {
    super('Bandara', 3, 200000, 'pesawat')
  }

  override fungsi(): string {
    return `${super.fungsi()} Memiliki ${this.jumlahLandasan} landasan pacu.`
  }
}
