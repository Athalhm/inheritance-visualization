# Inheritance Visualization

Aplikasi web untuk mempelajari **inheritance (pewarisan) dalam OOP** secara visual, memakai tiga contoh domain: **Hewan**, **Kendaraan**, dan **Bangunan**.

- **Halaman awal**: tiga panel, satu per domain, masing-masing berisi scene 3D. Saat panel di-hover, modelnya bergerak: hewan melompat keluar panel, kendaraan melaju ke arah hadapnya, dan deret bangunan membesar.
- **Pohon inheritance**: klik sebuah panel lalu scroll ke bawah untuk melihat pohon class domain itu. Class `abstract` ditandai garis putus-putus.
- **Detail class**: pilih sebuah class untuk melihat field dan method-nya, dari class mana masing-masing berasal, serta statusnya (`abstract`, `implementasi`, `override`, `baru`, atau `warisan`). Method pada class konkret bisa langsung dijalankan.

Pohon dibaca langsung dari kode `extends` yang sebenarnya (lewat prototype chain), jadi tampilan selalu sesuai dengan kode di `src/models`.

## Menjalankan

Butuh Node.js dan [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev       # server pengembangan di http://localhost:5173
pnpm build     # cek tipe (tsc) lalu build produksi ke dist/
pnpm lint      # oxlint
pnpm preview   # jalankan hasil build
```

## Struktur folder

```
src/
├── models/                  # hierarki class per domain
│   ├── hewan/               # Hewan → Vertebrata/Invertebrata → Mamalia, Burung, ... → Kucing, ...
│   ├── kendaraan/           # Kendaraan → Darat/Air/Udara → Bermotor, Rel, ... → Mobil, ...
│   ├── bangunan/            # Bangunan → Hunian/Komersial/Publik/Industri → ... → Rumah, ...
│   ├── types.ts             # ClassMeta, Domain
│   └── index.ts             # daftar domain (DOMAINS)
├── lib/inheritance.ts       # membaca parent, rantai pewarisan, field, dan status method
└── components/
    ├── landing/             # panel domain di halaman awal
    ├── tree/                # pohon inheritance & detail class
    └── scene/               # scene 3D (react-three-fiber)
        ├── bersama/         # kanvas, kamera, dan model yang dipakai ketiga scene
        ├── hewan/ kendaraan/ bangunan/   # scene & tata letak tiap domain
        └── Tuner.tsx        # panel penyetel (lihat di bawah)
public/models/               # model 3D (.glb) + credit.md
```

## Menambah class baru

1. Tulis class yang `extends` class lain di folder domainnya, misalnya `src/models/hewan/mamalia.ts`.
2. Beri metadata `static readonly meta` berisi `nama` dan `deskripsi`. Isi juga `abstrak`, `fieldBaru`, dan `methodAbstrak` bila ada. Metadata ini diperlukan karena nama class dan kata kunci `abstract` hilang setelah kode dikompilasi.
3. Class konkret harus bisa dibuat dengan `new NamaClass()` tanpa argumen.
4. Pastikan file-nya di-export dari `index.ts` domain tersebut. Class otomatis muncul di pohon.

```ts
export class Harimau extends Karnivora {
  static readonly meta: ClassMeta = {
    nama: 'Harimau',
    deskripsi: 'Karnivora besar bergaris.',
  }

  constructor() {
    super('Harimau', 4)
  }

  bersuara(): string {
    return 'Roaaar!'
  }

  berburu(): string {
    return `${this.nama} mengejar rusa.`
  }
}
```

## Menyetel scene 3D

Buka aplikasi dengan `?setel` di URL (misalnya `http://localhost:5173/?setel`) untuk menampilkan panel slider. Di panel itu Anda bisa mengatur posisi, ukuran, dan putaran tiap model, serta pencahayaan. Tombol **Salin pengaturan** menyalin hasilnya sebagai kode yang bisa ditempel ke file `layout.ts` tiap domain di `src/components/scene/`.

## Teknologi

React 19, TypeScript, Vite, Tailwind CSS, shadcn/ui, three.js dengan @react-three/fiber dan drei, leva, oxlint.

## Kredit

Model 3D berasal dari [Poly Pizza](https://poly.pizza). Daftar pembuat dan lisensinya ada di [public/models/credit.md](public/models/credit.md).
