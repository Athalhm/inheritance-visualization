import { useGLTF } from '@react-three/drei'
import type { RefObject } from 'react'

import { Panggung } from '../bersama/Panggung'
import { buatAdegan } from '../bersama/ruang'
import { pengaturan } from '../pengaturan'
import { TataDeret } from './TataDeret'

for (const b of pengaturan.bangunan) useGLTF.preload(b.url)

const adegan = buatAdegan(1, 'membesar')

interface BangunanSceneProps {
  /** Elemen panel Bangunan; posisi bangunan dihitung dari kotak panel ini. */
  panel: RefObject<HTMLDivElement | null>
  hovered: boolean
  focused: boolean
  netral: boolean
  /** `true`: model langsung dipotong ke panel ini walau animasinya belum selesai kembali. */
  potong: boolean
}

/**
 * Deret bangunan 3D yang berdempetan. Saat diam terpotong di tepi panel Bangunan; saat di-hover
 * seluruh deret membesar sehingga keluar dari panel (sampai ke panel Kendaraan).
 */
export default function BangunanScene({ panel, hovered, focused, netral, potong }: BangunanSceneProps) {
  return (
    <Panggung
      panel={panel}
      adegan={adegan}
      daftar={pengaturan.bangunan}
      lompat={hovered && !focused}
      focused={focused}
      netral={netral}
      potong={potong}
    >
      <TataDeret adegan={adegan} daftar={pengaturan.bangunan} />
    </Panggung>
  )
}
