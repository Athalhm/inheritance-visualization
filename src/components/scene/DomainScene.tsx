import { lazy, Suspense } from 'react'

import type { DomainId } from '@/models'

// Dimuat terpisah agar three.js tidak memperlambat pemuatan halaman pertama.
const HewanScene = lazy(() => import('./hewan/HewanScene'))

export interface DomainSceneProps {
  /** Domain yang ditampilkan di panel ini. */
  domain: DomainId
  /** `true` saat panel ini sedang dibuka penuh layar. */
  focused: boolean
  /** `true` saat kursor berada di atas panel (hanya di tampilan awal). */
  hovered: boolean
  /** Nama class yang sedang dipilih di pohon inheritance (hanya saat `focused`), misalnya "Kucing". */
  selectedClass: string | null
}

/**
 * Visual 3D untuk tiap domain. Hewan sudah memakai three.js (lihat folder `hewan/`);
 * Kendaraan & Bangunan masih placeholder.
 *
 * Catatan untuk scene baru:
 * - Komponen ini mengisi penuh panelnya (`absolute inset-0`); <Canvas> R3F otomatis menyesuaikan ukuran
 *   saat panel beranimasi melebar/menyempit.
 */
export function DomainScene({ domain, focused, hovered, selectedClass }: DomainSceneProps) {
  return (
    <div className="absolute inset-0" data-domain={domain} data-focused={focused}>
      {domain === 'hewan' ? (
        <Suspense fallback={null}>
          <HewanScene hovered={hovered} focused={focused} />
        </Suspense>
      ) : (
        <div className="grid h-full place-items-center">
          <span className="rounded-md border border-dashed border-white/20 px-3 py-1.5 font-mono text-xs text-white/40">
            three.js · {domain}
            {selectedClass && ` · ${selectedClass}`}
          </span>
        </div>
      )}
    </div>
  )
}
