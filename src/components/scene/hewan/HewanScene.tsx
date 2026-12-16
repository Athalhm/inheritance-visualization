import { useGLTF } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { lazy, Suspense, useRef, type RefObject } from 'react'
import type { AmbientLight, DirectionalLight, HemisphereLight } from 'three'

import { Animal } from './Animal'
import { DURASI_LOMPAT } from './layout'
import { pengaturan } from './pengaturan'
import { adegan, CAMERA_Z, kotakPanel, menuju } from './ruang'

for (const h of pengaturan.hewan) useGLTF.preload(h.url)

// Panel slider hanya dimuat jika URL berisi ?setel
const MODE_SETEL = new URLSearchParams(window.location.search).has('setel')
const Tuner = lazy(() => import('./Tuner'))

interface HewanSceneProps {
  /** Elemen panel hijau Hewan; posisi hewan dihitung dari kotak panel ini. */
  panel: RefObject<HTMLDivElement | null>
  hovered: boolean
  focused: boolean
}

/**
 * Kanvas transparan selebar section (di atas ketiga panel), supaya hewan bisa
 * melompat keluar dari panel hijau dan masuk ke panel Kendaraan.
 */
export default function HewanScene({ panel, hovered, focused }: HewanSceneProps) {
  return (
    <>
      <Canvas
        flat
        camera={{ position: [0, 0, CAMERA_Z], fov: 35 }}
        dpr={[1, 2]}
        gl={{ alpha: true, antialias: true }}
        style={{ pointerEvents: 'none' }}
      >
        {/* Saat panel dibuka penuh, hewan tidak melompat: kembali ke posisi diam. */}
        <Pengendali panel={panel} lompat={hovered && !focused} focused={focused} />
        <Cahaya />
        <Suspense fallback={null}>
          {pengaturan.hewan.map((v) => (
            <Animal key={v.kelas} visual={v} />
          ))}
        </Suspense>
      </Canvas>
      {MODE_SETEL && (
        <Suspense fallback={null}>
          <Tuner />
        </Suspense>
      )}
    </>
  )
}

interface PengendaliProps {
  panel: RefObject<HTMLDivElement | null>
  lompat: boolean
  focused: boolean
}

/** Memperbarui progres, posisi panel, dan area gambar (scissor) sebelum hewan digambar. */
function Pengendali({ panel, lompat, focused }: PengendaliProps) {
  // Pelacak "panel sudah selesai melebar": lebar terakhir, lama hover, dan jumlah frame lebar tetap.
  const lacak = useRef({ lebar: 0, lama: 0, stabil: 0 })

  useFrame((state, delta) => {
    const a = adegan
    const target = pengaturan.paksaLompat ?? lompat
    a.progres = menuju(a.progres, target ? 1 : 0, delta, DURASI_LOMPAT)
    a.fokus = menuju(a.fokus, focused ? 1 : 0, delta, 0.7)
    a.kotak = panel.current ? kotakPanel(panel.current, state.gl.domElement, state.viewport.width) : null
    // Catat rasio panel saat benar-benar diam, untuk menjaga jarak antarhewan saat panel dibuka penuh.
    if (a.kotak && !target && !focused && a.fokus === 0 && a.progres === 0) a.rasioDiam = a.kotak.w / a.kotak.h

    // Panel dianggap selesai melebar jika lebarnya tidak berubah selama beberapa frame
    // (transisi CSS flex-grow sudah berhenti). Jeda awal memberi waktu transisi untuk mulai.
    const l = lacak.current
    const lebar = a.kotak?.px.w ?? 0
    if (!target) {
      l.lama = 0
      l.stabil = 0
      a.beku = false
    } else if (!a.beku) {
      l.lama += delta
      l.stabil = Math.abs(lebar - l.lebar) < 0.5 ? l.stabil + 1 : 0
      if (l.lama > 0.15 && l.stabil >= 3) a.beku = true
    }
    l.lebar = lebar
    a.lompat = target

    // Saat diam, gambar hanya di dalam panel hijau (agar tidak bocor ke panel lain).
    // Saat melompat, seluruh kanvas dipakai supaya hewan bisa masuk ke panel Kendaraan.
    const { gl } = state
    gl.setScissorTest(false)
    gl.clear()
    if (a.progres === 0 && a.kotak) {
      const { x, y, w, h } = a.kotak.px
      gl.setScissorTest(true)
      gl.setScissor(x, y, w, h)
    }
  }, -1)
  return null
}

function Cahaya() {
  const ambient = useRef<AmbientLight>(null)
  const depan = useRef<DirectionalLight>(null)
  const langit = useRef<HemisphereLight>(null)
  useFrame(() => {
    const c = pengaturan.cahaya
    if (ambient.current) ambient.current.intensity = c.ambient
    if (depan.current) depan.current.intensity = c.depan
    if (langit.current) langit.current.intensity = c.langit
  })
  return (
    <>
      <ambientLight ref={ambient} />
      {/* Dari arah kamera (depan-atas) supaya wajah hewan terang. */}
      <directionalLight ref={depan} position={[2, 4, CAMERA_Z]} />
      <hemisphereLight ref={langit} args={['#ffffff', '#cbd5e1']} />
    </>
  )
}
