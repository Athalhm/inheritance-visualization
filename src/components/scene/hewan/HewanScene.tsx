import { useGLTF } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'

import { Animal } from './Animal'
import { Frame } from './Frame'
import { CAMERA_Z } from './frameRect'
import { HEWAN_VISUAL } from './layout'

for (const h of HEWAN_VISUAL) useGLTF.preload(h.url)

interface HewanSceneProps {
  hovered: boolean
  focused: boolean
}

export default function HewanScene({ hovered, focused }: HewanSceneProps) {
  const lompat = hovered || focused
  return (
    <Canvas camera={{ position: [0, 0, CAMERA_Z], fov: 35 }} dpr={[1, 2]} gl={{ alpha: true, antialias: true }}>
      <hemisphereLight args={['#ffffff', '#334155', 1.6]} />
      <directionalLight position={[4, 8, 6]} intensity={2} />
      <Frame focused={focused} />
      <Suspense fallback={null}>
        {HEWAN_VISUAL.map((v) => (
          <Animal key={v.kelas} visual={v} lompat={lompat} focused={focused} />
        ))}
      </Suspense>
    </Canvas>
  )
}
