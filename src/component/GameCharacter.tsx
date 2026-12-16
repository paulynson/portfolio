import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, useAnimations, useGLTF } from "@react-three/drei";
import { Suspense, useEffect, useRef, useState } from "react";
import type { Group } from "three";

function CharacterModel({ boost }: { boost: number }) {
  const group = useRef<Group>(null);
  const boostUntil = useRef(0);
  const { scene, animations } = useGLTF("/images/game_character.optimized.glb", true);
  const { actions } = useAnimations(animations, group);
  useEffect(() => { Object.values(actions).forEach((action) => action?.reset().fadeIn(.2).play()); return () => Object.values(actions).forEach((action) => action?.fadeOut(.2)); }, [actions, boost]);
  useEffect(() => { if (boost) boostUntil.current = performance.now() + 650; }, [boost]);
  useFrame((state) => {
    if (!group.current) return;
    if (performance.now() < boostUntil.current) {
      group.current.rotation.y += .24;
      group.current.position.y = Math.sin(performance.now() / 45) * .22;
      group.current.scale.setScalar(1.12);
      return;
    }
    group.current.rotation.y += .008;
    group.current.rotation.z = Math.sin(state.clock.elapsedTime * 1.4) * .045;
    group.current.position.y = Math.sin(state.clock.elapsedTime * 1.8) * .055;
    group.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 2.2) * .025);
  });
  return <Float speed={1.6} rotationIntensity={0.12} floatIntensity={0.35}><group ref={group}><primitive object={scene} scale={1.15} position={[0, -1.05, 0]} /></group></Float>;
}

export default function GameCharacter() {
  const [boost, setBoost] = useState(0);
  const activate = () => setBoost((value) => value + 1);
  return <div className="game-character" role="button" tabIndex={0} aria-label="Activate operator guide" onClick={activate} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); activate(); } }}>
    <Canvas camera={{ position: [0, 0, 4.2], fov: 35 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }}>
      <ambientLight intensity={1.8} /><directionalLight position={[2, 3, 4]} intensity={2.4} color="#e6fffb" /><pointLight position={[-2, 1, 2]} intensity={8} color="#14b8a6" />
      <Suspense fallback={null}><CharacterModel boost={boost} /></Suspense><OrbitControls enablePan={false} enableZoom={false} autoRotate autoRotateSpeed={1.2} /></Canvas>
  </div>;
}

useGLTF.preload("/images/game_character.optimized.glb", true);
