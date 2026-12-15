import { useFrame, useThree } from '@react-three/fiber'
import { useRef } from 'react'
import type { Group } from 'three'

import { easeOutCubic, frameRect, menuju } from './frameRect'

const SISI = ['atas', 'bawah', 'kiri', 'kanan'] as const

/** Bingkai persegi panjang dari 4 balok tipis di z = 0. */
export function Frame({ focused }: { focused: boolean }) {
  const group = useRef<Group>(null)
  const fokus = useRef(focused ? 1 : 0)
  const viewport = useThree((s) => s.viewport)

  useFrame((_, delta) => {
    const g = group.current
    if (!g) return
    fokus.current = menuju(fokus.current, focused ? 1 : 0, delta, 0.7)
    const { cx, cy, w, h } = frameRect(viewport, easeOutCubic(fokus.current))
    const t = Math.min(w, h) * 0.012 // ketebalan garis
    g.position.set(cx, cy, 0)
    const [atas, bawah, kiri, kanan] = g.children
    atas.position.set(0, h / 2, 0)
    atas.scale.set(w + t, t, t)
    bawah.position.set(0, -h / 2, 0)
    bawah.scale.set(w + t, t, t)
    kiri.position.set(-w / 2, 0, 0)
    kiri.scale.set(t, h + t, t)
    kanan.position.set(w / 2, 0, 0)
    kanan.scale.set(t, h + t, t)
  })

  return (
    <group ref={group}>
      {SISI.map((sisi) => (
        <mesh key={sisi}>
          <boxGeometry />
          <meshBasicMaterial color="white" transparent opacity={0.85} />
        </mesh>
      ))}
    </group>
  )
}
