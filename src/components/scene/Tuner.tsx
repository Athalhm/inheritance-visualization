import { button, useControls } from 'leva'

import { JARAK_MAJU, type VisualModel } from './bersama/ruang'
import { pengaturan, pengaturanKeTeks } from './pengaturan'

/** Panel slider (leva) untuk menyetel pengaturan hewan & kendaraan langsung di browser. Buka dengan ?setel */
export default function Tuner() {
  useControls('Umum', {
    'paksa lompat': {
      value: false,
      onChange: (v: boolean) => {
        pengaturan.paksaLompat = v ? true : null
      },
    },
    'cahaya ambient': { value: pengaturan.cahaya.ambient, min: 0, max: 6, step: 0.1, onChange: (v: number) => void (pengaturan.cahaya.ambient = v) },
    'cahaya depan': { value: pengaturan.cahaya.depan, min: 0, max: 6, step: 0.1, onChange: (v: number) => void (pengaturan.cahaya.depan = v) },
    'cahaya langit': { value: pengaturan.cahaya.langit, min: 0, max: 6, step: 0.1, onChange: (v: number) => void (pengaturan.cahaya.langit = v) },
    'Salin pengaturan': button(() => {
      const teks = pengaturanKeTeks()
      void navigator.clipboard.writeText(teks)
      console.log(teks)
    }),
  })
  return (
    <>
      {pengaturan.hewan.map((v) => (
        <TunerModel key={v.kelas} grup="Hewan" v={v} />
      ))}
      {pengaturan.kendaraan.map((v) => (
        <TunerModel key={v.kelas} grup="Kendaraan" v={v} />
      ))}
      {pengaturan.bangunan.map((v) => (
        <TunerBangunan key={v.kelas} v={v} />
      ))}
    </>
  )
}

/** Slider bangunan: posisi & ukuran dihitung otomatis oleh TataDeret, jadi hanya tinggi & putaran. */
function TunerBangunan({ v }: { v: VisualModel }) {
  /* oxlint-disable react/immutability -- objek pengaturan memang diubah langsung, bukan state React */
  useControls(
    `Bangunan – ${v.kelas}`,
    {
      tinggi: { value: v.tinggi ?? 0.5, min: 0.1, max: 1, step: 0.01, onChange: (x: number) => void (v.tinggi = x) },
      rotasiY: { value: v.rotasiY, min: -Math.PI * 2, max: Math.PI * 2, step: 0.05, onChange: (x: number) => void (v.rotasiY = x) },
      rotasiX: { value: v.rotasiX ?? 0, min: -Math.PI, max: Math.PI, step: 0.05, onChange: (x: number) => void (v.rotasiX = x) },
    },
    { collapsed: true },
  )
  /* oxlint-enable react/immutability */
  return null
}

/** Slider untuk satu model. `v` adalah objek di `pengaturan`, jadi diubah langsung (dibaca scene tiap frame). */
function TunerModel({ grup, v }: { grup: string; v: VisualModel }) {
  /* oxlint-disable react/immutability -- objek pengaturan memang diubah langsung, bukan state React */
  useControls(
    `${grup} – ${v.kelas}`,
    {
      rotasiY: { value: v.rotasiY, min: -Math.PI * 2, max: Math.PI * 2, step: 0.05, onChange: (x: number) => void (v.rotasiY = x) },
      rotasiX: { value: v.rotasiX ?? 0, min: -Math.PI, max: Math.PI, step: 0.05, onChange: (x: number) => void (v.rotasiX = x) },
      rotasiZ: { value: v.rotasiZ ?? 0, min: -Math.PI, max: Math.PI, step: 0.05, onChange: (x: number) => void (v.rotasiZ = x) },
      maju: { value: v.maju ?? 0, min: -15, max: 5, step: 0.1, onChange: (x: number) => void (v.maju = x) },
      ukuran: { value: v.ukuran, min: 0.03, max: 1.5, step: 0.01, onChange: (x: number) => void (v.ukuran = x) },
      'slot x': { value: v.slot[0], min: -1, max: 2, step: 0.01, onChange: (x: number) => void (v.slot[0] = x) },
      'slot y': { value: v.slot[1], min: -1, max: 1, step: 0.01, onChange: (x: number) => void (v.slot[1] = x) },
      ...(grup === 'Kendaraan' && {
        // arahDepan kosong (bawaan otomatis) ditampilkan sebagai -10 (= "otomatis").
        arahDepan: { value: v.arahDepan ?? -10, min: -10, max: Math.PI * 2, step: 0.05, onChange: (x: number) => void (v.arahDepan = x <= -9.9 ? undefined : x) },
        jarakMaju: { value: v.jarakMaju ?? JARAK_MAJU, min: 0, max: 2, step: 0.01, onChange: (x: number) => void (v.jarakMaju = x) },
      }),
      ...(v.klip?.puncak !== undefined && {
        puncak: { value: v.klip.puncak, min: 0, max: 3, step: 0.01, onChange: (x: number) => void (v.klip && (v.klip.puncak = x)) },
      }),
    },
    { collapsed: true },
  )
  /* oxlint-enable react/immutability */
  return null
}
