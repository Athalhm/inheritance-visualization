import { lazy, Suspense, useState, type RefObject } from 'react'

import type { DomainId } from '@/models'

// Dimuat terpisah agar three.js tidak memperlambat pemuatan halaman pertama.
const KendaraanScene = lazy(() => import('./kendaraan/KendaraanScene'))
const BangunanScene = lazy(() => import('./bangunan/BangunanScene'))
const HewanScene = lazy(() => import('./hewan/HewanScene'))

// Panel slider hanya dimuat jika URL berisi ?setel
const MODE_SETEL = new URLSearchParams(window.location.search).has('setel')
const Tuner = lazy(() => import('./Tuner'))

interface SceneLayerProps {
  /** Elemen panel per domain; posisi model dihitung dari kotak panelnya. */
  panels: Record<DomainId, RefObject<HTMLDivElement | null>>
  hoveredId: DomainId | null
  focusedId: DomainId | null
}

/**
 * Lapisan transparan di atas ketiga panel. Kanvas 3D ditaruh di sini (bukan di dalam panel)
 * supaya isinya bisa keluar melewati batas panel. `pointer-events-none` membuat klik & hover
 * tetap sampai ke panel di bawahnya.
 */
export function SceneLayer({ panels, hoveredId, focusedId }: SceneLayerProps) {
  // Tidak ada panel yang di-hover/dibuka: semua panel selebar normal.
  const netral = !hoveredId && !focusedId
  const aktifSekarang = focusedId ?? hoveredId
  const props = (id: DomainId) => ({
    panel: panels[id],
    hovered: !focusedId && hoveredId === id,
    focused: focusedId === id,
    netral,
    // Hanya bangunan: begitu panel Kendaraan aktif, bangunan langsung tertutup panel Kendaraan.
    // Hewan & kendaraan tetap boleh tampil di atas panel lain selama animasi kembali.
    potong: id === 'bangunan' && aktifSekarang === 'kendaraan',
  })

  // Panel yang terakhir di-hover/dibuka. Tetap tercatat setelah hover selesai, supaya modelnya
  // tidak tiba-tiba tertutup panel tetangga selama animasi kembali ke posisi diam.
  const [terakhir, setTerakhir] = useState<DomainId | null>(aktifSekarang)
  if (aktifSekarang && aktifSekarang !== terakhir) setTerakhir(aktifSekarang)

  // Urutan bawaan tumpukan: kendaraan paling bawah, lalu bangunan, lalu hewan.
  // Kanvas panel yang terakhir aktif selalu ditaruh paling atas.
  const lapisan = (id: DomainId, urutan: number) => ({
    className: 'absolute inset-0',
    style: { zIndex: id === terakhir ? 10 : urutan },
  })

  return (
    <div className="pointer-events-none absolute inset-0 z-20">
      <div {...lapisan('kendaraan', 1)}>
        <Suspense fallback={null}>
          <KendaraanScene {...props('kendaraan')} />
        </Suspense>
      </div>
      <div {...lapisan('bangunan', 2)}>
        <Suspense fallback={null}>
          <BangunanScene {...props('bangunan')} />
        </Suspense>
      </div>
      <div {...lapisan('hewan', 3)}>
        <Suspense fallback={null}>
          <HewanScene {...props('hewan')} />
        </Suspense>
      </div>
      {MODE_SETEL && (
        <Suspense fallback={null}>
          <Tuner />
        </Suspense>
      )}
    </div>
  )
}
