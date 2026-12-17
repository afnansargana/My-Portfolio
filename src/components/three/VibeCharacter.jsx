import { useRef, useState, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
/**
 * VibeCharacter — a low-poly character animated entirely in code.
 *
 * Sequence: walks in from the right, stops at center, turns to face
 * the camera, then waves and settles into a gentle idle bob.
 *
 * TO USE YOUR OWN CUSTOM AVATAR LATER:
 * Export a rigged GLB (e.g. from Mixamo or Ready Player Me) with walk,
 * idle and wave clips, then replace <VibeCharacter /> in HeroScene with:
 *
 *   import { useGLTF, useAnimations } from '@react-three/drei';
 *   const { scene, animations } = useGLTF('/models/afnan-avatar.glb');
 *   const { actions, names } = useAnimations(animations, scene);
 *   // play names.find(n => /walk/i.test(n)) while moving, etc.
 */
export default function VibeCharacter({ onArrived }) {
  const root = useRef(null);
  const joints = useRef({});
  const [phase, setPhase] = useState('walking');
  const clock = useMemo(() => new THREE.Clock(), []);
  const arrivedAt = useRef(0);
  const notified = useRef(false);
  const setJoint = (name) => (el) => {
    joints.current[name] = el;
  };
  useFrame(() => {
    const t = clock.getElapsedTime();
    const g = root.current;
    if (!g) return;
    if (phase === 'walking') {
      const speed = 1.05;
      const startZ = 7.5;
      const stopZ = 0.9;
      const z = Math.max(stopZ, startZ - t * speed * 2.6);
      g.position.z = z;
      g.position.y = Math.abs(Math.sin(t * 9)) * 0.055;
      g.rotation.y = Math.PI; // walking toward the camera side-on, facing left
      const swing = Math.sin(t * 9);
      if (joints.current.leftLeg)
        joints.current.leftLeg.rotation.x = swing * 0.75;
      if (joints.current.rightLeg)
        joints.current.rightLeg.rotation.x = -swing * 0.75;
      if (joints.current.leftArm)
        joints.current.leftArm.rotation.x = -swing * 0.65;
      if (joints.current.rightArm)
        joints.current.rightArm.rotation.x = swing * 0.65;
      if (joints.current.body)
        joints.current.body.rotation.z = Math.sin(t * 9) * 0.03;
      if (z <= stopZ) {
        setPhase('arrived');
        arrivedAt.current = t;
      }
      return;
    }
    // Arrived: face the camera, wave, then idle
    if (!notified.current) {
      notified.current = true;
      onArrived?.();
    }
    const since = t - arrivedAt.current;
    // Smoothly rotate to face camera
    const targetRot = 0; // 0 = looking straight at camera (+z)
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, targetRot, 0.08);
    g.position.y = THREE.MathUtils.lerp(g.position.y, 0, 0.1);
    const waveActive = since > 0.5 && since < 3.2;
    const idleBob = Math.sin(t * 2.2) * 0.03;
    if (joints.current.body) {
      joints.current.body.rotation.z = THREE.MathUtils.lerp(
        joints.current.body.rotation.z,
        0,
        0.1,
      );
      joints.current.body.position.y = idleBob;
    }
    if (joints.current.leftLeg)
      joints.current.leftLeg.rotation.x = THREE.MathUtils.lerp(
        joints.current.leftLeg.rotation.x,
        0,
        0.12,
      );
    if (joints.current.rightLeg)
      joints.current.rightLeg.rotation.x = THREE.MathUtils.lerp(
        joints.current.rightLeg.rotation.x,
        0,
        0.12,
      );
    if (joints.current.leftArm)
      joints.current.leftArm.rotation.x = THREE.MathUtils.lerp(
        joints.current.leftArm.rotation.x,
        0,
        0.12,
      );
    if (joints.current.rightArm) {
      if (waveActive) {
        joints.current.rightArm.rotation.x = THREE.MathUtils.lerp(
          joints.current.rightArm.rotation.x,
          -2.4,
          0.15,
        );
        joints.current.rightArm.rotation.z = Math.sin(t * 10) * 0.45;
      } else {
        joints.current.rightArm.rotation.x = THREE.MathUtils.lerp(
          joints.current.rightArm.rotation.x,
          0,
          0.1,
        );
        joints.current.rightArm.rotation.z = THREE.MathUtils.lerp(
          joints.current.rightArm.rotation.z,
          0,
          0.1,
        );
      }
    }
    if (joints.current.head) {
      joints.current.head.rotation.y = waveActive
        ? Math.sin(t * 3) * 0.06
        : Math.sin(t * 1.4) * 0.04;
    }
  });
  const materials = useMemo(() => {
    return {
      skin: new THREE.MeshStandardMaterial({
        color: '#c68d5e',
        roughness: 0.7,
      }),
      hoodie: new THREE.MeshStandardMaterial({
        color: '#0e7490',
        roughness: 0.85,
      }),
      hoodieDark: new THREE.MeshStandardMaterial({
        color: '#155e75',
        roughness: 0.85,
      }),
      pants: new THREE.MeshStandardMaterial({
        color: '#1e293b',
        roughness: 0.9,
      }),
      shoes: new THREE.MeshStandardMaterial({
        color: '#e2e8f0',
        roughness: 0.5,
      }),
      hair: new THREE.MeshStandardMaterial({
        color: '#171310',
        roughness: 0.95,
      }),
    };
  }, []);
  return (
    <group ref={root} position={[0.9, 0, 7.5]}>
      {/* body group holds idle bob; limbs pivot from shoulders/hips */}
      <group ref={setJoint('body')} position={[0, 0.05, 0]}>
        {/* torso */}
        <mesh position={[0, 1.05, 0]} material={materials.hoodie} castShadow>
          <capsuleGeometry args={[0.26, 0.55, 6, 12]} />
        </mesh>
        {/* head */}
        <group ref={setJoint('head')} position={[0, 1.62, 0]}>
          <mesh material={materials.skin} castShadow>
            <sphereGeometry args={[0.21, 24, 24]} />
          </mesh>
          {/* hair cap */}
          <mesh position={[0, 0.09, -0.02]} material={materials.hair}>
            <sphereGeometry
              args={[0.215, 24, 16, 0, Math.PI * 2, 0, Math.PI / 1.9]}
            />
          </mesh>
          {/* eyes */}
          <mesh position={[-0.07, 0.02, 0.185]} material={materials.hair}>
            <sphereGeometry args={[0.028, 12, 12]} />
          </mesh>
          <mesh position={[0.07, 0.02, 0.185]} material={materials.hair}>
            <sphereGeometry args={[0.028, 12, 12]} />
          </mesh>
        </group>

        {/* arms — pivot at shoulder */}
        <group ref={setJoint('leftArm')} position={[-0.32, 1.28, 0]}>
          <mesh
            position={[0, -0.26, 0]}
            material={materials.hoodieDark}
            castShadow
          >
            <capsuleGeometry args={[0.075, 0.42, 6, 10]} />
          </mesh>
          <mesh position={[0, -0.52, 0]} material={materials.skin}>
            <sphereGeometry args={[0.075, 14, 14]} />
          </mesh>
        </group>
        <group ref={setJoint('rightArm')} position={[0.32, 1.28, 0]}>
          <mesh
            position={[0, -0.26, 0]}
            material={materials.hoodieDark}
            castShadow
          >
            <capsuleGeometry args={[0.075, 0.42, 6, 10]} />
          </mesh>
          <mesh position={[0, -0.52, 0]} material={materials.skin}>
            <sphereGeometry args={[0.075, 14, 14]} />
          </mesh>
        </group>

        {/* legs — pivot at hip */}
        <group ref={setJoint('leftLeg')} position={[-0.13, 0.72, 0]}>
          <mesh position={[0, -0.34, 0]} material={materials.pants} castShadow>
            <capsuleGeometry args={[0.09, 0.5, 6, 10]} />
          </mesh>
          <mesh position={[0, -0.72, 0.04]} material={materials.shoes}>
            <boxGeometry args={[0.16, 0.1, 0.26]} />
          </mesh>
        </group>
        <group ref={setJoint('rightLeg')} position={[0.13, 0.72, 0]}>
          <mesh position={[0, -0.34, 0]} material={materials.pants} castShadow>
            <capsuleGeometry args={[0.09, 0.5, 6, 10]} />
          </mesh>
          <mesh position={[0, -0.72, 0.04]} material={materials.shoes}>
            <boxGeometry args={[0.16, 0.1, 0.26]} />
          </mesh>
        </group>
      </group>
    </group>
  );
}
