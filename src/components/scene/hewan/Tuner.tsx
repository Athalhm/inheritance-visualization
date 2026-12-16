import { button, useControls } from 'leva'

import { pengaturan, pengaturanKeTeks } from './pengaturan'

/** Panel slider (leva) untuk menyetel pengaturan hewan langsung di browser. Buka dengan ?setel */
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
      {pengaturan.hewan.map((v, i) => (
        <TunerHewan key={v.kelas} indeks={i} />
      ))}
    </>
  )
}

function TunerHewan({ indeks }: { indeks: number }) {
  const v = pengaturan.hewan[indeks]
  useControls(
    v.kelas,
    {
      rotasiY: { value: v.rotasiY, min: -Math.PI * 2, max: Math.PI * 2, step: 0.05, onChange: (x: number) => void (pengaturan.hewan[indeks].rotasiY = x) },
      rotasiX: { value: v.rotasiX ?? 0, min: -Math.PI, max: Math.PI, step: 0.05, onChange: (x: number) => void (pengaturan.hewan[indeks].rotasiX = x) },
      rotasiZ: { value: v.rotasiZ ?? 0, min: -Math.PI, max: Math.PI, step: 0.05, onChange: (x: number) => void (pengaturan.hewan[indeks].rotasiZ = x) },
      maju: { value: v.maju ?? 0, min: 0, max: 5, step: 0.1, onChange: (x: number) => void (pengaturan.hewan[indeks].maju = x) },
      ukuran: { value: v.ukuran, min: 0.03, max: 0.7, step: 0.01, onChange: (x: number) => void (pengaturan.hewan[indeks].ukuran = x) },
      'slot x': { value: v.slot[0], min: -1, max: 2, step: 0.01, onChange: (x: number) => void (pengaturan.hewan[indeks].slot[0] = x) },
      'slot y': { value: v.slot[1], min: -1, max: 1, step: 0.01, onChange: (x: number) => void (pengaturan.hewan[indeks].slot[1] = x) },
      ...(v.klip?.puncak !== undefined && {
        puncak: { value: v.klip.puncak, min: 0, max: 3, step: 0.01, onChange: (x: number) => void (pengaturan.hewan[indeks].klip && (pengaturan.hewan[indeks].klip.puncak = x)) },
      }),
    },
    { collapsed: true },
  )
  return null
}
