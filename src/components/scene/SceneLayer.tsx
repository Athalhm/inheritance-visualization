import { lazy, Suspense, type RefObject } from 'react'

// Dimuat terpisah agar three.js tidak memperlambat pemuatan halaman pertama.
const KendaraanScene = lazy(() => import('./kendaraan/KendaraanScene'))
const HewanScene = lazy(() => import('./hewan/HewanScene'))

// Panel slider hanya dimuat jika URL berisi ?setel
const MODE_SETEL = new URLSearchParams(window.location.search).has('setel')
const Tuner = lazy(() => import('./Tuner'))

interface SceneLayerProps {
  hewanPanel: RefObject<HTMLDivElement | null>
  hewanHovered: boolean
  hewanFocused: boolean
  kendaraanPanel: RefObject<HTMLDivElement | null>
  kendaraanFocused: boolean
}

/**
 * Lapisan transparan di atas ketiga panel. Kanvas 3D ditaruh di sini (bukan di dalam panel)
 * supaya isinya bisa keluar melewati batas panel. `pointer-events-none` membuat klik & hover
 * tetap sampai ke panel di bawahnya.
 */
export function SceneLayer({ hewanPanel, hewanHovered, hewanFocused, kendaraanPanel, kendaraanFocused }: SceneLayerProps) {
  return (
    <div className="pointer-events-none absolute inset-0 z-20">
      <Suspense fallback={null}>
        <KendaraanScene panel={kendaraanPanel} focused={kendaraanFocused} />
      </Suspense>
      {/* Hewan digambar setelah kendaraan supaya hewan yang melompat tampil di atasnya. */}
      <Suspense fallback={null}>
        <HewanScene panel={hewanPanel} hovered={hewanHovered} focused={hewanFocused} />
      </Suspense>
      {MODE_SETEL && (
        <Suspense fallback={null}>
          <Tuner />
        </Suspense>
      )}
    </div>
  )
}
