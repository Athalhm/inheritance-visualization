import type { DomainId } from '@/models'

export interface DomainSceneProps {
  /** Domain yang ditampilkan di panel ini. */
  domain: DomainId
  /** `true` saat panel ini sedang dibuka penuh layar. */
  focused: boolean
  /** Nama class yang sedang dipilih di pohon inheritance (hanya saat `focused`), misalnya "Kucing". */
  selectedClass: string | null
}

/**
 * SLOT THREE.JS — ganti isi komponen ini dengan visual three.js milikmu.
 *
 * Catatan:
 * - Komponen ini mengisi penuh panelnya (`absolute inset-0`), jadi kanvas cukup dibuat 100% lebar & tinggi.
 * - Lebar panel berubah dengan animasi saat dibuka/ditutup (±700 ms), jadi pakai `ResizeObserver`
 *   untuk memanggil `renderer.setSize()` dan memperbarui `camera.aspect`.
 * - Ada 3 panel sekaligus di tampilan awal, jadi 3 kanvas WebGL aktif bersamaan.
 *   Panel yang tersembunyi bisa menghentikan render loop-nya (cek prop `focused` dari App).
 * - Install dulu: `pnpm add three` dan `pnpm add -D @types/three`.
 */
export function DomainScene({ domain, focused, selectedClass }: DomainSceneProps) {
  return (
    <div className="absolute inset-0 grid place-items-center" data-domain={domain} data-focused={focused}>
      <span className="rounded-md border border-dashed border-white/20 px-3 py-1.5 font-mono text-xs text-white/40">
        three.js · {domain}
        {selectedClass && ` · ${selectedClass}`}
      </span>
    </div>
  )
}
