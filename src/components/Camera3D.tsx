import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer } from '@react-three/drei'
import { useRef } from 'react'
import * as THREE from 'three'

const metal = { color: '#15161a', metalness: 0.9, roughness: 0.32 }

function Rig({ onOpen }: { onOpen: () => void }) {
  const g = useRef<THREE.Group>(null!), blades = useRef<THREE.Group>(null!), ring = useRef<THREE.Group>(null!)
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  useFrame(({ pointer, clock }) => {
    const t = still ? 0 : clock.elapsedTime
    g.current.rotation.y = THREE.MathUtils.lerp(g.current.rotation.y, -0.55 + Math.sin(t * 0.3) * 0.4 + pointer.x * 0.6, 0.05)
    g.current.rotation.x = THREE.MathUtils.lerp(g.current.rotation.x, 0.08 - pointer.y * 0.25, 0.05)
    blades.current.scale.setScalar(0.62 + Math.sin(t * 0.9) * 0.22) // aperture
    ring.current.rotation.z = Math.sin(t * 0.5) * 1.3 // focus pull
    g.current.position.z = Math.sin(t * 0.45) * 0.25 // slow zoom
  })
  return (
    <group ref={g} onClick={onOpen} onPointerOver={() => (document.body.style.cursor = 'pointer')} onPointerOut={() => (document.body.style.cursor = '')}>
      <mesh><boxGeometry args={[1.7, 1.2, 2.3]} /><meshStandardMaterial {...metal} /></mesh>
      <mesh position={[0, 0.82, -0.2]}><boxGeometry args={[0.35, 0.45, 1.3]} /><meshStandardMaterial {...metal} /></mesh>
      <mesh position={[-1, 0.1, -0.3]}><boxGeometry args={[0.12, 0.8, 1]} /><meshStandardMaterial color="#050505" roughness={0.1} metalness={0.4} /></mesh>
      <mesh position={[0.6, 0.62, 0.8]}><sphereGeometry args={[0.07]} /><meshStandardMaterial color="#e11d2e" emissive="#e11d2e" emissiveIntensity={2} /></mesh>
      <mesh position={[0, 0, 1.5]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.7, 0.7, 0.8, 48]} /><meshStandardMaterial {...metal} /></mesh>
      <group ref={ring} position={[0, 0, 1.55]}>
        <mesh rotation-x={Math.PI / 2}><cylinderGeometry args={[0.78, 0.78, 0.4, 48]} /><meshStandardMaterial color="#0a0a0c" metalness={0.7} roughness={0.55} /></mesh>
        {Array.from({ length: 24 }).map((_, i) => (
          <mesh key={i} rotation-z={(i * Math.PI) / 12} position={[Math.cos((i * Math.PI) / 12) * 0.79, Math.sin((i * Math.PI) / 12) * 0.79, 0]}>
            <boxGeometry args={[0.04, 0.04, 0.38]} /><meshStandardMaterial color="#2a2a2e" metalness={0.9} roughness={0.3} />
          </mesh>
        ))}
      </group>
      <mesh position={[0, 0, 1.95]} rotation-x={Math.PI / 2}><torusGeometry args={[0.66, 0.035, 16, 64]} /><meshStandardMaterial color="#e11d2e" emissive="#e11d2e" emissiveIntensity={0.6} /></mesh>
      <mesh position={[0, 0, 2.0]}><circleGeometry args={[0.62, 48]} /><meshPhysicalMaterial color="#06121c" metalness={1} roughness={0.04} clearcoat={1} /></mesh>
      <group ref={blades} position={[0, 0, 2.02]}>
        {Array.from({ length: 8 }).map((_, i) => (
          <group key={i} rotation-z={(i * Math.PI) / 4}><mesh position={[0.3, 0, 0]} rotation-z={0.5}><boxGeometry args={[0.5, 0.1, 0.01]} /><meshStandardMaterial color="#000" metalness={0.6} roughness={0.4} /></mesh></group>
        ))}
      </group>
    </group>
  )
}

export default function Camera3D({ onOpen }: { onOpen: () => void }) {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0.4, 6.2], fov: 38 }} gl={{ antialias: true, powerPreference: 'high-performance' }}>
      <ambientLight intensity={0.15} />
      <spotLight position={[4, 5, 4]} angle={0.4} penumbra={1} intensity={90} color="#ffe9d6" />
      <pointLight position={[-4, 1, -2]} intensity={30} color="#e11d2e" />
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={4} position={[0, 4, 3]} scale={[8, 2, 1]} />
        <Lightformer form="rect" intensity={2} color="#e11d2e" position={[-5, 0, 2]} scale={[1, 5, 1]} />
      </Environment>
      <Rig onOpen={onOpen} />
      <ContactShadows position={[0, -1.4, 0]} opacity={0.7} blur={2.6} scale={10} far={3} />
    </Canvas>
  )
}
