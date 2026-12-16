import { useGLTF } from '@react-three/drei'
import type { RefObject } from 'react'

import { Panggung } from '../bersama/Panggung'
import { buatAdegan } from '../bersama/ruang'
import { pengaturan } from '../pengaturan'
import { SKALA_DIAM } from './layout'

for (const k of pengaturan.kendaraan) useGLTF.preload(k.url)

const adegan = buatAdegan(SKALA_DIAM)

interface KendaraanSceneProps {
  /** Elemen panel Kendaraan; posisi kendaraan dihitung dari kotak panel ini. */
  panel: RefObject<HTMLDivElement | null>
  focused: boolean
}

/** Kendaraan 3D di panel Kendaraan. Untuk saat ini statis (belum ada efek hover). */
export default function KendaraanScene({ panel, focused }: KendaraanSceneProps) {
  return (
    <Panggung panel={panel} adegan={adegan} daftar={pengaturan.kendaraan} lompat={false} focused={focused} statis />
  )
}
