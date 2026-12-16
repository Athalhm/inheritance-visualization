import { Canvas, useFrame } from '@react-three/fiber'
import { Suspense, useRef, type RefObject } from 'react'
import type { AmbientLight, DirectionalLight, HemisphereLight } from 'three'

import { pengaturan } from '../pengaturan'
import { ModelPanel } from './ModelPanel'
import { CAMERA_Z, DURASI_LOMPAT, kotakPanel, menuju, type Adegan, type VisualModel } from './ruang'

interface PanggungProps {
  /** Elemen panel; posisi model dihitung dari kotak panel ini. */
  panel: RefObject<HTMLDivElement | null>
  adegan: Adegan
  daftar: readonly VisualModel[]
  /** `true` saat model harus melompat (biasanya: panel di-hover). */
  lompat: boolean
  /** `true` saat panel dibuka penuh layar. */
  focused: boolean
  /** `true` = model tidak pernah melompat (juga mengabaikan "paksa lompat" di ?setel). */
  statis?: boolean
}

/**
 * Kanvas 3D transparan selebar section (di atas semua panel). Model diposisikan relatif terhadap
 * kotak panelnya, sehingga saat melompat bisa keluar melewati batas panel.
 */
export function Panggung({ panel, adegan, daftar, lompat, focused, statis }: PanggungProps) {
  return (
    <Canvas
      flat
      camera={{ position: [0, 0, CAMERA_Z], fov: 35 }}
      dpr={[1, 2]}
      gl={{ alpha: true, antialias: true }}
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
    >
      <Pengendali panel={panel} adegan={adegan} lompat={lompat} focused={focused} statis={statis} />
      <Cahaya />
      <Suspense fallback={null}>
        {daftar.map((v) => (
          <ModelPanel key={v.kelas} visual={v} adegan={adegan} />
        ))}
      </Suspense>
    </Canvas>
  )
}

interface PengendaliProps {
  panel: RefObject<HTMLDivElement | null>
  adegan: Adegan
  lompat: boolean
  focused: boolean
  statis?: boolean
}

/** Memperbarui progres, posisi panel, dan area gambar (scissor) sebelum model digambar. */
function Pengendali({ panel, adegan: a, lompat, focused, statis }: PengendaliProps) {
  // Pelacak "panel sudah selesai melebar": lebar terakhir, lama hover, dan jumlah frame lebar tetap.
  const lacak = useRef({ lebar: 0, lama: 0, stabil: 0 })

  // `adegan` adalah objek biasa milik scene (bukan state React) yang memang diubah tiap frame.
  /* oxlint-disable react/immutability */
  useFrame((state, delta) => {
    const target = statis ? false : (pengaturan.paksaLompat ?? lompat)
    a.progres = menuju(a.progres, target ? 1 : 0, delta, DURASI_LOMPAT)
    a.fokus = menuju(a.fokus, focused ? 1 : 0, delta, 0.7)
    a.kotak = panel.current ? kotakPanel(panel.current, state.gl.domElement, state.viewport.width) : null
    // Catat kotak panel saat benar-benar diam, untuk menjaga jarak & arah hadap saat panel dibuka penuh.
    if (a.kotak && !target && !focused && a.fokus === 0 && a.progres === 0) {
      a.rasioDiam = a.kotak.w / a.kotak.h
      a.cxDiam = a.kotak.cx
    }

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

    // Saat diam, gambar hanya di dalam panel (agar tidak bocor ke panel lain).
    // Saat melompat, seluruh kanvas dipakai supaya model bisa keluar dari panelnya.
    const { gl } = state
    gl.setScissorTest(false)
    gl.clear()
    if (a.progres === 0 && a.kotak) {
      const { x, y, w, h } = a.kotak.px
      gl.setScissorTest(true)
      gl.setScissor(x, y, w, h)
    }
  }, -1)
  /* oxlint-enable react/immutability */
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
      {/* Dari arah kamera (depan-atas) supaya sisi depan model terang. */}
      <directionalLight ref={depan} position={[2, 4, CAMERA_Z]} />
      <hemisphereLight ref={langit} args={['#ffffff', '#cbd5e1']} />
    </>
  )
}
