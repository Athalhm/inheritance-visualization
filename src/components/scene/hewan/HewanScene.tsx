import { useGLTF } from '@react-three/drei'
import type { RefObject } from 'react'

import { Panggung } from '../bersama/Panggung'
import { buatAdegan } from '../bersama/ruang'
import { pengaturan } from '../pengaturan'
import { SKALA_DIAM } from './layout'

for (const h of pengaturan.hewan) useGLTF.preload(h.url)

const adegan = buatAdegan(SKALA_DIAM)

interface HewanSceneProps {
  /** Elemen panel hijau Hewan; posisi hewan dihitung dari kotak panel ini. */
  panel: RefObject<HTMLDivElement | null>
  hovered: boolean
  focused: boolean
  /** `true` saat tidak ada panel yang di-hover/dibuka. */
  netral: boolean
  /** `true`: model langsung dipotong ke panel ini walau animasinya belum selesai kembali. */
  potong: boolean
}

/** Hewan 3D yang melompat keluar dari panel hijau (sampai masuk ke panel Kendaraan) saat di-hover. */
export default function HewanScene({ panel, hovered, focused, netral, potong }: HewanSceneProps) {
  // Saat panel dibuka penuh, hewan tidak melompat: kembali ke posisi diam.
  return (
    <Panggung panel={panel} adegan={adegan} daftar={pengaturan.hewan} lompat={hovered && !focused} focused={focused} netral={netral}
      potong={potong} />
  )
}
