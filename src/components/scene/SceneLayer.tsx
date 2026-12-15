import { lazy, Suspense, type RefObject } from 'react'

// Dimuat terpisah agar three.js tidak memperlambat pemuatan halaman pertama.
const HewanScene = lazy(() => import('./hewan/HewanScene'))

interface SceneLayerProps {
  hewanPanel: RefObject<HTMLDivElement | null>
  hewanHovered: boolean
  hewanFocused: boolean
}

/**
 * Lapisan transparan di atas ketiga panel. Kanvas 3D ditaruh di sini (bukan di dalam panel)
 * supaya isinya bisa keluar melewati batas panel. `pointer-events-none` membuat klik & hover
 * tetap sampai ke panel di bawahnya.
 */
export function SceneLayer({ hewanPanel, hewanHovered, hewanFocused }: SceneLayerProps) {
  return (
    <div className="pointer-events-none absolute inset-0 z-20">
      <Suspense fallback={null}>
        <HewanScene panel={hewanPanel} hovered={hewanHovered} focused={hewanFocused} />
      </Suspense>
    </div>
  )
}
