import { useAnimations, useGLTF } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import { Box3, Vector3, type Group } from 'three'
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js'

import { CAMERA_Z, easeOutCubic, frameRect, menuju } from './frameRect'
import { DURASI_LOMPAT, SKALA_DIAM, SKALA_FOKUS, Z_DIAM, Z_LOMPAT, type HewanVisual } from './layout'

interface AnimalProps {
  visual: HewanVisual
  /** `true` = melompat keluar (hover atau panel dibuka). */
  lompat: boolean
  focused: boolean
}

export function Animal({ visual, lompat, focused }: AnimalProps) {
  const { scene, animations } = useGLTF(visual.url)
  const viewport = useThree((s) => s.viewport)

  // Salin model (termasuk tulangnya) agar data cache useGLTF tidak ikut berubah.
  const model = useMemo(() => clone(scene), [scene])

  // Normalisasi: ukur model, lalu hitung skala & titik tengahnya.
  const { skalaNormal, tengah } = useMemo(() => {
    model.updateMatrixWorld(true)
    const box = new Box3().setFromObject(model)
    const size = box.getSize(new Vector3())
    return { skalaNormal: 1 / Math.max(size.x, size.y, size.z), tengah: box.getCenter(new Vector3()) }
  }, [model])

  const posisi = useRef<Group>(null)
  const putar = useRef<Group>(null)
  const animRoot = useRef<Group>(null)
  const { actions, mixer } = useAnimations(animations, animRoot)

  // Klip lompat tidak diputar otomatis; waktunya diatur manual (di-scrub) di useFrame.
  useEffect(() => {
    if (!visual.klip) return
    const action = actions[visual.klip.nama]
    if (!action) {
      console.warn(`[${visual.kelas}] klip "${visual.klip.nama}" tidak ditemukan.`, Object.keys(actions))
      return
    }
    action.play()
    // Objek animasi three.js memang diubah langsung (bukan state React).
    // oxlint-disable-next-line react/immutability
    action.paused = true
    action.time = 0
    mixer.update(0)
    return () => {
      action.stop()
    }
  }, [actions, mixer, visual])

  const t = useRef(lompat ? 1 : 0) // progres lompat 0..1
  const fokus = useRef(focused ? 1 : 0)

  useFrame((_, delta) => {
    if (!posisi.current || !putar.current) return
    t.current = menuju(t.current, lompat ? 1 : 0, delta, DURASI_LOMPAT)
    fokus.current = menuju(fokus.current, focused ? 1 : 0, delta, 0.7)
    const p = t.current
    const f = easeOutCubic(fokus.current)

    const frame = frameRect(viewport, f)
    const [u, v] = visual.slot
    const skalaKeluar = 1 + (SKALA_FOKUS - 1) * f

    // Fase: 0..0.2 ancang-ancang (diam di tempat, badan memendek), 0.2..1 melayang ke posisi keluar.
    const k = Math.max(0, (p - 0.2) / 0.8)
    const jalan = easeOutCubic(k)
    const ancang = p < 0.2 ? Math.sin((p / 0.2) * Math.PI) : 0

    const skalaSlot = SKALA_DIAM + (skalaKeluar - SKALA_DIAM) * jalan
    const z = Z_DIAM + (Z_LOMPAT - Z_DIAM) * jalan
    // Koreksi perspektif: objek yang lebih dekat ke kamera digeser agar tetap tepat di titik slot.
    const koreksi = (CAMERA_Z - z) / CAMERA_Z
    const busur = Math.sin(k * Math.PI) * 0.12 * frame.h // sedikit naik di tengah lompatan
    posisi.current.position.set(
      (frame.cx + (u * frame.w) / 2 * skalaSlot) * koreksi,
      (frame.cy + (v * frame.h) / 2 * skalaSlot + busur) * koreksi,
      z,
    )

    const ukuran = visual.ukuran * frame.h
    const squash = visual.klip ? 0 : ancang * 0.18
    putar.current.scale.set(ukuran * (1 + squash * 0.5), ukuran * (1 - squash), ukuran * (1 + squash * 0.5))
    putar.current.rotation.set(-Math.sin(k * Math.PI) * 0.35, visual.rotasiY, 0)

    if (visual.klip) {
      const action = actions[visual.klip.nama]
      if (action) {
        // oxlint-disable-next-line react/immutability
        action.time = p * visual.klip.puncak
        mixer.update(0)
      }
    }
  })

  return (
    <group ref={posisi}>
      <group ref={putar}>
        <group scale={skalaNormal}>
          <group ref={animRoot} position={[-tengah.x, -tengah.y, -tengah.z]}>
            <primitive object={model} />
          </group>
        </group>
      </group>
    </group>
  )
}
