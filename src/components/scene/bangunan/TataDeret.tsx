import { useGLTF } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useMemo } from 'react'
import { Box3, Vector3 } from 'three'

import { CAMERA_Z, lerp, type Adegan, type VisualModel } from '../bersama/ruang'
import { JARAK_ATAS, JARAK_BELAKANG, JARAK_DASAR, LEBAR_MAKS, SKALA_DERET } from './layout'

interface TataDeretProps {
  adegan: Adegan
  /** Bangunan urut kiri → kanan; `slot` & `ukuran` tiap objek diisi ulang setiap frame. */
  daftar: readonly VisualModel[]
}

/**
 * Menyusun bangunan berdempetan dalam satu deret (rata bawah, di tengah panel).
 * Berjalan setiap frame setelah Pengendali dan sebelum model digambar, sehingga deret
 * selalu pas dengan lebar panel saat ini.
 */
export function TataDeret({ adegan, daftar }: TataDeretProps) {
  const gltf = useGLTF(daftar.map((v) => v.url))

  // Ukuran tiap model setelah dinormalisasi (sisi terpanjang = 1), sama seperti di ModelPanel.
  const dimensi = useMemo(
    () =>
      gltf.map(({ scene }) => {
        scene.updateMatrixWorld(true)
        const size = new Box3().setFromObject(scene).getSize(new Vector3())
        return size.multiplyScalar(1 / Math.max(size.x, size.y, size.z))
      }),
    [gltf],
  )

  /* oxlint-disable react/immutability -- objek pengaturan memang diubah langsung tiap frame */
  useFrame(() => {
    const { kotak, fokus } = adegan
    // Panel tersembunyi (lebar 0 saat panel lain dibuka): pertahankan tata letak terakhir.
    // Tanpa ini slot menjadi 0/0 = NaN dan bangunan tidak pernah tergambar lagi.
    if (!kotak || kotak.w <= 0 || kotak.h <= 0) return
    const h = kotak.h
    // Lebar acuan = lebar yang dipakai ModelPanel untuk posisi diam (lihat wDiam di ModelPanel).
    const lebarAcuan = lerp(kotak.w, Math.min(kotak.w, h * adegan.rasioDiam), fokus)
    // Ukuran deret mengikuti lebar panel saat diam, jadi tidak ikut membesar saat panel melebar
    // ketika di-hover (pembesaran hover diatur terpisah oleh PERBESAR).
    const lebarUkur = lerp(lebarAcuan, Math.min(kotak.w, h * adegan.rasioDiam), adegan.progres)

    // Saat panel dibuka, ModelPanel memutar tiap bangunan agar tampak seperti dilihat dari posisi
    // semulanya (koreksiArah), sehingga sisi sampingnya ikut terlihat dan memakan tempat.
    // Sudut pandang itu (posisi semula dari frame sebelumnya) ikut dihitung dalam lebar tampak.
    const tengahSemula = lerp(kotak.cx, adegan.cxDiam, fokus)
    const sudutPandang = (v: VisualModel) => {
      const u = Number.isFinite(v.slot[0]) ? v.slot[0] : 0
      return fokus * Math.atan2(tengahSemula + (u * lebarAcuan) / 2, CAMERA_Z)
    }

    // Lebar & tinggi tampak tiap bangunan (satuan dunia) jika ukurannya mengikuti `tinggi`.
    const data = daftar.map((v, i) => {
      const d = dimensi[i]
      const ukuran = (v.tinggi ?? 0.5) / d.y
      const sudut = v.rotasiY + sudutPandang(v)
      const lebar = ukuran * h * (Math.abs(d.x * Math.cos(sudut)) + Math.abs(d.z * Math.sin(sudut)))
      return { ukuran, lebar, tinggi: ukuran * h * d.y }
    })

    // Bangunan dengan `belakang`/`diKiri` tidak ikut deret depan.
    const diDeret = (v: VisualModel) => !v.belakang && !v.diKiri

    // Skalakan seluruh deret bersama agar pas mengisi lebar panel (proporsi tetap),
    // tetapi jangan sampai bangunan tertinggi melewati batas atas.
    const totalLebar = data.reduce((s, b, i) => s + (diDeret(daftar[i]) ? b.lebar : 0), 0)
    const tertinggi = Math.max(...data.map((b) => b.tinggi))
    const skalaPas = Math.min((LEBAR_MAKS * lebarUkur) / totalLebar, ((1 - JARAK_DASAR - JARAK_ATAS) * h) / tertinggi)
    // Pengali tambahan untuk seluruh deret (bisa membuat deret lebih besar dari panel).
    const skala = skalaPas * SKALA_DERET

    const letakkan = (v: VisualModel, i: number, xTengah: number) => {
      const tinggi = data[i].tinggi * skala
      const yTengah = -h / 2 + JARAK_DASAR * h + tinggi / 2 // rata bawah di garis dasar
      v.ukuran = data[i].ukuran * skala
      v.slot[0] = xTengah / (lebarAcuan / 2)
      v.slot[1] = yTengah / (h / 2)
    }

    // 1) Deret depan, rapat kiri → kanan.
    const xTengahMap = new Map<string, number>()
    let x = (-totalLebar * skala) / 2
    daftar.forEach((v, i) => {
      if (!diDeret(v)) return
      const lebar = data[i].lebar * skala
      const xTengah = x + lebar / 2
      xTengahMap.set(v.kelas, xTengah)
      letakkan(v, i, xTengah)
      x += lebar
    })

    // 2) Bangunan di belakang: sejajar tengah bangunan di depannya, di garis dasar yang sama,
    //    dan mundur menjauhi kamera (posisinya di layar tetap; ukurannya tampak sedikit lebih kecil).
    daftar.forEach((v, i) => {
      if (!v.belakang) return
      v.maju ??= -JARAK_BELAKANG
      // Model yang lebih jauh tampak lebih kecil; lebarnya di layar dikali faktor perspektif ini.
      const perspektif = CAMERA_Z / (CAMERA_Z - v.maju)
      const geser = ((v.geserX ?? 0) * lebarUkur) / 2 + (v.geserLebar ?? 0) * data[i].lebar * skala * perspektif
      const xTengah = (xTengahMap.get(v.belakang) ?? 0) + geser
      xTengahMap.set(v.kelas, xTengah)
      letakkan(v, i, xTengah)
    })

    // 3) Bangunan `diKiri`: menempel di kiri bangunan lain, pada kedalaman yang sama.
    daftar.forEach((v, i) => {
      if (!v.diKiri) return
      const j = daftar.findIndex((t) => t.kelas === v.diKiri)
      const xTarget = xTengahMap.get(v.diKiri)
      if (j < 0 || xTarget === undefined) return
      v.maju = daftar[j].maju
      const perspektif = CAMERA_Z / (CAMERA_Z - (v.maju ?? 0))
      const jarak = (((data[j].lebar + data[i].lebar) * skala) / 2) * perspektif
      const xTengah = xTarget - jarak
      xTengahMap.set(v.kelas, xTengah)
      letakkan(v, i, xTengah)
    })
  }, -0.5)
  /* oxlint-enable react/immutability */

  return null
}
