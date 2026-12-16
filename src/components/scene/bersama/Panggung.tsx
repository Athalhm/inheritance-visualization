import { Canvas, useFrame } from '@react-three/fiber'
import { Suspense, useRef, type ReactNode, type RefObject } from 'react'
import type { AmbientLight, DirectionalLight, HemisphereLight } from 'three'

import { pengaturan } from '../pengaturan'
import { ModelPanel } from './ModelPanel'
import { CAMERA_Z, DURASI_LOMPAT, kotakPanel, menuju, type Adegan, type VisualModel } from './ruang'

interface PanggungProps {
  /** Elemen panel; posisi model dihitung dari kotak panel ini. */
  panel: RefObject<HTMLDivElement | null>
  adegan: Adegan
  daftar: readonly VisualModel[]
  /** `true` saat model harus bergerak (melompat/melaju/membesar; biasanya: panel di-hover). */
  lompat: boolean
  /** `true` saat panel dibuka penuh layar. */
  focused: boolean
  /** `true` saat tidak ada panel mana pun yang di-hover atau dibuka (semua panel selebar normal). */
  netral: boolean
  /** `true`: model langsung dipotong ke panel ini walau animasinya belum selesai kembali. */
  potong: boolean
  /** Komponen tambahan di dalam kanvas (misalnya pengatur tata letak). */
  children?: ReactNode
}

/**
 * Kanvas 3D transparan selebar section (di atas semua panel). Model diposisikan relatif terhadap
 * kotak panelnya, sehingga saat bergerak bisa keluar melewati batas panel.
 */
export function Panggung({ panel, adegan, daftar, lompat, focused, netral, potong, children }: PanggungProps) {
  return (
    <Canvas
      flat
      camera={{ position: [0, 0, CAMERA_Z], fov: 35 }}
      dpr={[1, 2]}
      gl={{ alpha: true, antialias: true }}
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
    >
      <Pengendali panel={panel} adegan={adegan} lompat={lompat} focused={focused} netral={netral} potong={potong} />
      <Cahaya />
      <Suspense fallback={null}>
        {children}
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
  netral: boolean
  /** `true`: model langsung dipotong ke panel ini walau animasinya belum selesai kembali. */
  potong: boolean
}

/** Memperbarui progres, posisi panel, dan area gambar (scissor) sebelum model digambar. */
function Pengendali({ panel, adegan: a, lompat, focused, netral, potong }: PengendaliProps) {
  // Pelacak lebar panel: lebar terakhir, lama hover, jumlah frame lebar tetap selama hover (`stabil`)
  // dan jumlah frame lebar tetap kapan pun (`tenang`).
  const lacak = useRef({ lebar: 0, lama: 0, stabil: 0, tenang: 0 })

  // `adegan` adalah objek biasa milik scene (bukan state React) yang memang diubah tiap frame.
  /* oxlint-disable react/immutability */
  useFrame((state, delta) => {
    const target = pengaturan.paksaLompat ?? lompat
    a.progres = menuju(a.progres, target ? 1 : 0, delta, DURASI_LOMPAT)
    a.fokus = menuju(a.fokus, focused ? 1 : 0, delta, 0.7)
    a.kotak = panel.current ? kotakPanel(panel.current, state.gl.domElement, state.viewport.width) : null

    const l = lacak.current
    const lebar = a.kotak?.px.w ?? 0
    const lebarTetap = Math.abs(lebar - l.lebar) < 0.5
    l.tenang = lebarTetap ? l.tenang + 1 : 0

    // Catat kotak panel saat tata letak benar-benar netral (tidak ada panel yang di-hover/dibuka
    // dan transisi lebar sudah selesai). Dipakai untuk menjaga jarak & arah hadap saat panel
    // dibuka penuh. Panel tetangga yang di-hover ikut menggeser panel ini, jadi harus dikecualikan.
    if (a.kotak && netral && !target && !focused && a.fokus === 0 && a.progres === 0 && l.tenang >= 5) {
      a.rasioDiam = a.kotak.w / a.kotak.h
      a.cxDiam = a.kotak.cx
    }

    // Panel dianggap selesai melebar jika lebarnya tidak berubah selama beberapa frame
    // (transisi CSS flex-grow sudah berhenti). Jeda awal memberi waktu transisi untuk mulai.
    if (!target) {
      l.lama = 0
      l.stabil = 0
      a.beku = false
    } else if (!a.beku) {
      l.lama += delta
      l.stabil = lebarTetap ? l.stabil + 1 : 0
      if (l.lama > 0.15 && l.stabil >= 3) a.beku = true
    }
    l.lebar = lebar
    a.lompat = target

    // Saat diam atau saat diminta (`potong`), gambar hanya di dalam panel (agar tidak bocor ke panel lain).
    // Saat bergerak, seluruh kanvas dipakai supaya model bisa keluar dari panelnya.
    const { gl } = state
    gl.setScissorTest(false)
    gl.clear()
    if ((a.progres === 0 || potong) && a.kotak) {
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
