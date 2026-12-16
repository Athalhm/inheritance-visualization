import { useGLTF } from '@react-three/drei'
import type { RefObject } from 'react'

import { Panggung } from '../bersama/Panggung'
import { buatAdegan } from '../bersama/ruang'
import { pengaturan } from '../pengaturan'
import { SKALA_DIAM } from './layout'

for (const k of pengaturan.kendaraan) useGLTF.preload(k.url)

const adegan = buatAdegan(SKALA_DIAM, 'maju')

interface KendaraanSceneProps {
  /** Elemen panel Kendaraan; posisi kendaraan dihitung dari kotak panel ini. */
  panel: RefObject<HTMLDivElement | null>
  hovered: boolean
  focused: boolean
  /** `true` saat tidak ada panel yang di-hover/dibuka. */
  netral: boolean
  /** `true`: model langsung dipotong ke panel ini walau animasinya belum selesai kembali. */
  potong: boolean
}

/** Kendaraan 3D yang melaju ke arah depannya masing-masing saat panel Kendaraan di-hover. */
export default function KendaraanScene({ panel, hovered, focused, netral, potong }: KendaraanSceneProps) {
  // Saat panel dibuka penuh, kendaraan tidak melaju: kembali ke posisi diam.
  return (
    <Panggung panel={panel} adegan={adegan} daftar={pengaturan.kendaraan} lompat={hovered && !focused} focused={focused} netral={netral}
      potong={potong} />
  )
}
