import { useAnimations, useGLTF } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import { Box3, Vector3, type Group } from 'three'
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js'

import { BATAS_FOKUS, SKALA_DIAM, SKALA_FOKUS, Z_LOMPAT, type HewanVisual } from './layout'
import { adegan, CAMERA_Z, clamp, easeOutCubic, lerp } from './ruang'

interface AnimalProps {
  /** Objek pengaturan (bisa diubah langsung oleh panel ?setel). */
  visual: HewanVisual
}

export function Animal({ visual }: AnimalProps) {
  const { scene, animations } = useGLTF(visual.url)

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
  const namaKlip = visual.klip?.nama

  // Klip lompat tidak diputar otomatis; waktunya diatur manual (di-scrub) di useFrame.
  useEffect(() => {
    if (!namaKlip) return
    const action = actions[namaKlip]
    if (!action) {
      console.warn(`[${visual.kelas}] klip "${namaKlip}" tidak ditemukan.`, Object.keys(actions))
      return
    }
    action.play()
    // Objek animasi three.js memang diubah langsung (bukan state React).
    // oxlint-disable-next-line react/immutability
    action.paused = true
    mixer.update(0)
    return () => {
      action.stop()
    }
  }, [actions, mixer, namaKlip, visual.kelas])

  useFrame(() => {
    const { progres: p, fokus: f, kotak } = adegan
    if (!kotak || !posisi.current || !putar.current) return

    // Posisi tujuan: slot asli; saat panel dibuka, dikecilkan & dibatasi agar tetap di dalam layar.
    const [u0, v0] = visual.slot
    const uTuju = lerp(u0, clamp(u0 * SKALA_FOKUS, -BATAS_FOKUS, BATAS_FOKUS), f)
    const vTuju = lerp(v0, clamp(v0 * SKALA_FOKUS, -BATAS_FOKUS, BATAS_FOKUS), f)

    // Fase: 0..0.2 ancang-ancang di tempat, 0.2..1 melayang ke posisi tujuan.
    const k = Math.max(0, (p - 0.2) / 0.8)
    const jalan = easeOutCubic(k)
    const ancang = p < 0.2 ? Math.sin((p / 0.2) * Math.PI) : 0

    const u = lerp(u0 * SKALA_DIAM, uTuju, jalan)
    const v = lerp(v0 * SKALA_DIAM, vTuju, jalan)
    const z = Z_LOMPAT * jalan
    // Koreksi perspektif: objek yang lebih dekat ke kamera digeser agar tetap tepat di titik slot.
    const koreksi = (CAMERA_Z - z) / CAMERA_Z
    const busur = Math.sin(k * Math.PI) * 0.08 * kotak.h // sedikit naik di tengah lompatan
    posisi.current.position.set(
      (kotak.cx + ((u * kotak.w) / 2)) * koreksi,
      (kotak.cy + ((v * kotak.h) / 2) + busur) * koreksi,
      z,
    )

    const ukuran = visual.ukuran * kotak.h
    const squash = visual.klip ? 0 : ancang * 0.18
    putar.current.scale.set(ukuran * (1 + squash * 0.5), ukuran * (1 - squash), ukuran * (1 + squash * 0.5))
    putar.current.rotation.set((visual.rotasiX ?? 0) - Math.sin(k * Math.PI) * 0.35, visual.rotasiY, 0)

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
