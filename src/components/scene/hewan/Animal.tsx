import { useAnimations, useGLTF } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import { Box3, Vector3, type Group } from 'three'
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js'

import { DURASI_LOMPAT, SKALA_DIAM, Z_LOMPAT, type HewanVisual } from './layout'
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

  /** Waktu klip saat ini (`t`) dan waktu terjauh yang dicapai dalam hover ini (`maks`). */
  const waktu = useRef({ t: 0, maks: 0 })

  useFrame((_, delta) => {
    const { progres: p, fokus: f, kotak } = adegan
    if (!kotak || !posisi.current || !putar.current) return

    const [u0, v0] = visual.slot
    // Saat panel dibuka penuh, area diam memakai lebar panel sebelum dibuka (agar hewan tetap
    // berkumpul) dan diletakkan di tengah panel.
    const wDiam = lerp(kotak.w, Math.min(kotak.w, kotak.h * adegan.rasioDiam), f)
    // Posisi semula (sebelum panel dibuka) = area yang sama tetapi menempel di tepi kiri panel.
    const tengahSemula = kotak.cx - kotak.w / 2 + wDiam / 2

    // Fase: 0..0.2 ancang-ancang di tempat, 0.2..1 melayang ke posisi tujuan.
    const k = Math.max(0, (p - 0.2) / 0.8)
    const jalan = easeOutCubic(k)
    const ancang = p < 0.2 ? Math.sin((p / 0.2) * Math.PI) : 0

    // Posisi diam dibatasi agar seluruh badan model muat di dalam panel hijau
    // (panel bisa sempit saat tidak di-hover; bagian di luar panel akan terpotong scissor).
    const setengah = (visual.ukuran * kotak.h) / 2 // setengah sisi terpanjang model
    const batasU = Math.max(0, 1 - setengah / (wDiam / 2) - 0.04)
    const batasV = Math.max(0, 1 - setengah / (kotak.h / 2) - 0.04)
    const xDiam = (clamp(u0 * SKALA_DIAM, -batasU, batasU) * wDiam) / 2
    const vDiam = clamp(v0 * SKALA_DIAM, -batasV, batasV)

    // Dari posisi diam menuju slot (posisi lompat).
    const x = lerp(kotak.cx + xDiam, kotak.cx + (u0 * kotak.w) / 2, jalan)

    // Koreksi sudut pandang: kamera ada di tengah layar, jadi hewan yang digeser ke tengah terlihat
    // dari sudut lain. Putar sebesar selisih sudut pandang antara posisi semula dan posisi sekarang
    // agar arah hadapnya tampak sama seperti sebelum panel dibuka (0 saat panel belum dibuka).
    const sudutPandang = (xDunia: number) => Math.atan2(xDunia, CAMERA_Z)
    const koreksiArah = sudutPandang(tengahSemula + xDiam) - sudutPandang(kotak.cx + xDiam)
    const v = lerp(vDiam, v0, jalan)
    const z = (visual.maju ?? 0) + Z_LOMPAT * jalan
    // Koreksi perspektif: objek yang lebih dekat ke kamera digeser agar tetap tepat di titik slot.
    const koreksi = (CAMERA_Z - z) / CAMERA_Z
    const busur = Math.sin(k * Math.PI) * 0.08 * kotak.h // sedikit naik di tengah lompatan
    posisi.current.position.set(
      x * koreksi,
      (kotak.cy + ((v * kotak.h) / 2) + busur) * koreksi,
      z,
    )
    // Kemiringan di bidang layar dipasang di grup terluar agar tidak bergantung pada putaran Y.
    posisi.current.rotation.z = visual.rotasiZ ?? 0

    const ukuran = visual.ukuran * kotak.h
    const squash = visual.klip ? 0 : ancang * 0.18
    putar.current.scale.set(ukuran * (1 + squash * 0.5), ukuran * (1 - squash), ukuran * (1 + squash * 0.5))
    putar.current.rotation.set((visual.rotasiX ?? 0) - Math.sin(k * Math.PI) * 0.35, visual.rotasiY + koreksiArah, 0)

    if (visual.klip) {
      const action = actions[visual.klip.nama]
      if (action) {
        const w = waktu.current
        const durasi = action.getClip().duration
        if (visual.klip.puncak !== undefined) {
          // Klip mengikuti progres lompat dengan kecepatan asli (bukan slow-motion),
          // sehingga lompatan langsung terlihat saat hover, lalu berhenti di detik `puncak`.
          w.t = Math.min(p * DURASI_LOMPAT, visual.klip.puncak)
        } else if (adegan.lompat) {
          // Hover: klip berjalan dengan kecepatan asli sampai panel selesai melebar, lalu beku di pose itu.
          if (!adegan.beku) w.t = Math.min(w.t + delta, durasi)
          w.maks = Math.max(w.maks, w.t)
        } else {
          // Hover dilepas: putar mundur seiring hewan kembali ke tempat diam.
          w.t = Math.min(w.t, p * w.maks)
          if (p === 0) w.maks = 0
        }
        // oxlint-disable-next-line react/immutability
        action.time = clamp(w.t, 0, durasi)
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
